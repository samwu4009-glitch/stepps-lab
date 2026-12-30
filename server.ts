import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIMARY_MODEL_ID = 'gemini-helium';
const FALLBACK_MODEL_ID = 'gemini-3.5-flash-lite';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);
const AI_RATE_LIMIT_WINDOW_MS = 60_000;
const AI_RATE_LIMIT_MAX_REQUESTS = 10;
const aiRequestWindows = new Map<string, { count: number; resetAt: number }>();

interface DeepSeekConfig {
  apiKey: string;
  model: string;
}

interface DeepSeekCompletionResponse {
  choices?: Array<{
    finish_reason?: string;
    message?: { content?: string | null };
  }>;
  error?: { message?: string };
}

function getDeepSeekConfig(): DeepSeekConfig | null {
  const apiKey = process.env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_DEEPSEEK_API_KEY') {
    return null;
  }
  return {
    apiKey,
    model: process.env.DEEPSEEK_MODEL?.trim() || 'deepseek-flash',
  };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getOutputLanguageLabel(lang: string): string {
  if (lang === 'zh-CN') return 'Simplified Chinese (简体中文)';
  if (lang === 'zh-TW') return 'Traditional Chinese (繁體中文)';
  return 'English';
}

function extractErrorStatusAndMessage(err: unknown): {
  status: number;
  message: string;
} {
  if (err && typeof err === 'object') {
    const anyErr = err as { status?: number; message?: string };
    const status = typeof anyErr.status === 'number' ? anyErr.status : 500;
    const message =
      typeof anyErr.message === 'string'
        ? anyErr.message
        : 'Upstream Gemini API request failed.';
    return { status, message };
  }
  return { status: 500, message: 'Unexpected server error.' };
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanJsonText(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1].trim() : trimmed;
}

function rateLimitAiRequests(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void {
  const now = Date.now();
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  let window = aiRequestWindows.get(clientIp);

  if (!window || window.resetAt <= now) {
    window = { count: 0, resetAt: now + AI_RATE_LIMIT_WINDOW_MS };
    aiRequestWindows.set(clientIp, window);
  }

  if (window.count >= AI_RATE_LIMIT_MAX_REQUESTS) {
    res.setHeader(
      'Retry-After',
      String(Math.ceil((window.resetAt - now) / 1000))
    );
    res.status(429).json({
      error: 'Too many AI requests. Please try again shortly.',
      code: 'RATE_LIMITED',
    });
    return;
  }

  window.count += 1;

  if (aiRequestWindows.size > 2000) {
    for (const [ip, requestWindow] of aiRequestWindows) {
      if (requestWindow.resetAt <= now) {
        aiRequestWindows.delete(ip);
      }
    }
  }

  next();
}

async function createDeepSeekJsonCompletion(
  config: DeepSeekConfig,
  params: {
    system_instruction: string;
    input: string;
    schema: Record<string, unknown>;
    maxOutputTokens: number;
  }
): Promise<string> {
  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        {
          role: 'system',
          content: `${params.system_instruction}\n\nReturn a valid JSON object matching this schema:\n${JSON.stringify(params.schema)}`,
        },
        { role: 'user', content: params.input },
      ],
      response_format: { type: 'json_object' },
      max_tokens: params.maxOutputTokens,
      stream: false,
    }),
    signal: AbortSignal.timeout(90_000),
  });

  const responseText = await response.text();
  let data: DeepSeekCompletionResponse | null = null;
  try {
    data = responseText
      ? (JSON.parse(responseText) as DeepSeekCompletionResponse)
      : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw Object.assign(
      new Error(
        data?.error?.message ||
          `DeepSeek API request failed (HTTP ${response.status}).`
      ),
      { status: response.status }
    );
  }

  const choice = data?.choices?.[0];
  if (choice?.finish_reason === 'length') {
    throw Object.assign(
      new Error('AI response exceeded the output limit. Try a shorter input.'),
      { status: 502 }
    );
  }

  const content = choice?.message?.content?.trim();
  if (!content) {
    throw Object.assign(
      new Error('Empty response received from DeepSeek API.'),
      { status: 502 }
    );
  }
  return cleanJsonText(content);
}

async function createJsonInteractionWithRetry(
  ai: GoogleGenAI,
  params: {
    system_instruction: string;
    input: string;
    schema: Record<string, unknown>;
    maxOutputTokens: number;
  }
): Promise<string> {
  const attempts: Array<{
    model: string;
    thinkingLevel: 'low' | 'minimal';
    delayBeforeMs: number;
  }> = [
    { model: PRIMARY_MODEL_ID, thinkingLevel: 'low', delayBeforeMs: 0 },
    { model: PRIMARY_MODEL_ID, thinkingLevel: 'minimal', delayBeforeMs: 650 },
    { model: FALLBACK_MODEL_ID, thinkingLevel: 'minimal', delayBeforeMs: 1200 },
  ];

  let lastErr: unknown;

  for (const attempt of attempts) {
    if (attempt.delayBeforeMs > 0) {
      await sleep(attempt.delayBeforeMs);
    }
    try {
      const interaction = await ai.interactions.create({
        model: attempt.model,
        store: false,
        system_instruction: params.system_instruction,
        input: params.input,
        generation_config: {
          thinking_level: attempt.thinkingLevel,
          max_output_tokens: params.maxOutputTokens,
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: params.schema,
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        throw Object.assign(new Error('Empty response received from Gemini API.'), {
          status: 502,
        });
      }
      return cleanJsonText(raw);
    } catch (err) {
      lastErr = err;
      const { status } = extractErrorStatusAndMessage(err);
      if (!isRetryableStatus(status)) {
        throw err;
      }
    }
  }

  throw lastErr;
}

async function createConfiguredJsonCompletion(params: {
  system_instruction: string;
  input: string;
  schema: Record<string, unknown>;
  maxOutputTokens: number;
}): Promise<string> {
  const deepSeek = getDeepSeekConfig();
  if (deepSeek) {
    return createDeepSeekJsonCompletion(deepSeek, params);
  }

  const gemini = getGeminiClient();
  if (!gemini) {
    throw Object.assign(new Error('No AI provider is configured.'), {
      status: 503,
    });
  }
  return createJsonInteractionWithRetry(gemini, params);
}

function parseCompletionJson(raw: string): unknown {
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw Object.assign(
      new Error('AI response was incomplete or invalid JSON. Please retry.'),
      { status: 502 }
    );
  }
}

async function createApp() {
  const app = express();
  if (process.env.TRUST_PROXY === 'true' || process.env.VERCEL === '1') {
    app.set('trust proxy', 1);
  }

  app.use('/api', (req, res, next) => {
    const origin = req.get('Origin');
    const originAllowed = Boolean(origin && ALLOWED_ORIGINS.has(origin));

    if (originAllowed && origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }

    if (req.method === 'OPTIONS') {
      return res.sendStatus(originAllowed ? 204 : 403);
    }

    return next();
  });
  app.use('/api/analyze', rateLimitAiRequests);
  app.use('/api/transmute', rateLimitAiRequests);
  app.use(express.json({ limit: '1mb' }));

  // Health / API availability check (never exposes key value)
  app.get('/api/health', (_req, res) => {
    const deepSeek = getDeepSeekConfig();
    const geminiConfigured = Boolean(getGeminiClient());
    res.json({
      ok: true,
      apiConfigured: Boolean(deepSeek || geminiConfigured),
      provider: deepSeek ? 'deepseek' : geminiConfigured ? 'gemini' : null,
      model: deepSeek?.model ?? (geminiConfigured ? PRIMARY_MODEL_ID : null),
      geminiConfigured,
    });
  });

  // Downloadable source + data archive
  app.get(
    ['/downloads/stepps-lab-source.zip', '/api/download-source'],
    (_req, res) => {
      const publicZip = path.resolve(
        __dirname,
        'public/downloads/stepps-lab-source.zip'
      );
      const distZip = path.resolve(
        __dirname,
        'dist/downloads/stepps-lab-source.zip'
      );
      const zipPath = fs.existsSync(publicZip) ? publicZip : distZip;
      if (!fs.existsSync(zipPath)) {
        return res.status(404).json({ error: 'Source archive not found.' });
      }
      return res.download(zipPath, 'stepps-lab-source.zip');
    }
  );

  // 6-Axis STEPPS Copy Analyzer
  app.post('/api/analyze', async (req, res) => {
    const { text, targetPlatform = 'all', language = 'en' } = req.body ?? {};

    if (typeof text !== 'string' || text.trim().length < 10) {
      return res.status(400).json({
        error: 'Please provide at least 10 characters of copy to analyze.',
        code: 'INVALID_INPUT',
      });
    }
    if (text.length > 5000) {
      return res.status(400).json({
        error: 'Draft copy must be under 5,000 characters.',
        code: 'INPUT_TOO_LONG',
      });
    }

    if (!getDeepSeekConfig() && !getGeminiClient()) {
      return res.status(503).json({
        error:
          'No API key is configured. Add DEEPSEEK_API_KEY or GEMINI_API_KEY to the server environment.',
        code: 'MISSING_API_KEY',
      });
    }

    const outLang = getOutputLanguageLabel(language);
    const platformHint =
      targetPlatform === 'all'
        ? 'all major social platforms (Xiaohongshu, Douyin, X, Instagram, Facebook)'
        : targetPlatform;

    try {
      const raw = await createConfiguredJsonCompletion({
        maxOutputTokens: 1800,
        system_instruction: `You are an editorial behavioral copy strategist specializing in Jonah Berger's STEPPS Contagion Theory (Social Currency, Triggers, Emotion, Public, Practical Value, Stories).
Analyze the user's draft copy for ${platformHint}.
Respond strictly in JSON matching the schema. All explanatory text (verdict, diagnoses, notes, suggestions, rewrittenHook) MUST be written in ${outLang}.
All integer scores (overallScore and each vector score) must be between 0 and 100, and scores MUST include all 6 vector IDs exactly once.
Keep the verdict and rewrittenHook under 120 characters each; keep each diagnosis under 80 characters. Return at most 3 highlights, with excerpts under 30 characters and each note and suggestion under 60 characters. Avoid repeating the same point.
For highlights, quote exact substrings from the user's input text in "excerpt" so the UI can highlight them inline.`,
        input: `Analyze this draft copy:\n\n"""\n${text.trim()}\n"""`,
        schema: {
          type: 'object',
          properties: {
            overallScore: { type: 'integer' },
            verdict: { type: 'string' },
            bestFitPlatform: {
              type: 'string',
              enum: ['xhs', 'douyin', 'x', 'instagram', 'facebook'],
            },
            rewrittenHook: { type: 'string' },
            scores: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: {
                    type: 'string',
                    enum: [
                      'social-currency',
                      'triggers',
                      'emotion',
                      'public',
                      'practical-value',
                      'stories',
                    ],
                  },
                  score: { type: 'integer' },
                  diagnosis: { type: 'string' },
                },
                required: ['id', 'score', 'diagnosis'],
              },
            },
            highlights: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  excerpt: { type: 'string' },
                  type: { type: 'string', enum: ['strength', 'friction'] },
                  vector: { type: 'string' },
                  note: { type: 'string' },
                  suggestion: { type: 'string' },
                },
                required: ['excerpt', 'type', 'vector', 'note', 'suggestion'],
              },
            },
          },
          required: [
            'overallScore',
            'verdict',
            'bestFitPlatform',
            'rewrittenHook',
            'scores',
            'highlights',
          ],
        },
      });

      const parsed = parseCompletionJson(raw);
      return res.json(parsed);
    } catch (err) {
      const { status, message } = extractErrorStatusAndMessage(err);
      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
        code: 'AI_API_ERROR',
      });
    }
  });

  // Simultaneous 5-Feed Cross-Platform Transmuter
  app.post('/api/transmute', async (req, res) => {
    const {
      text,
      tone = 'editorial',
      language = 'en',
    } = req.body ?? {};

    if (typeof text !== 'string' || text.trim().length < 10) {
      return res.status(400).json({
        error: 'Please provide at least 10 characters to transmute.',
        code: 'INVALID_INPUT',
      });
    }
    if (text.length > 5000) {
      return res.status(400).json({
        error: 'Source text must be under 5,000 characters.',
        code: 'INPUT_TOO_LONG',
      });
    }

    if (!getDeepSeekConfig() && !getGeminiClient()) {
      return res.status(503).json({
        error:
          'No API key is configured. Add DEEPSEEK_API_KEY or GEMINI_API_KEY to the server environment.',
        code: 'MISSING_API_KEY',
      });
    }

    const outLang = getOutputLanguageLabel(language);

    try {
      const raw = await createConfiguredJsonCompletion({
        maxOutputTokens: 8192,
        system_instruction: `You are an elite cross-platform editorial strategist grounded in Jonah Berger's STEPPS Contagion Theory.
Transmute a single core idea simultaneously into native copy for 5 platforms:
1. 小红书 (xhs): Save-worthy curated note with a punchy title, concise structured body, and 3 clean tags.
2. 抖音 (douyin): 9:16 vertical short-video script with an immediate 0-1.8s pattern-interrupt hook, crisp beat-driven spoken body, and closing CTA.
3. X (x): Compressed epistemic lead post (<= 240 chars) + 1 punchy thread follow-up post.
4. Instagram (instagram): Minimalist Slide 01 cover headline + airy caption + 3 tags.
5. Facebook (facebook): Warm community group post with conversational headline, relatable narrative body, and open discussion prompt.

Tone register: "${tone}".
Output language for all generated copy and notes: ${outLang} (while keeping native platform flavor where natural).
Avoid generic clickbait clichés. Keep the complete response under 500 words. Limit each platform body/script to 1-2 short sentences and 60 words. Keep notes and STEPPS drivers to one short sentence of at most 20 words. Keep xhs title <= 28 characters; douyin hook <= 40 and CTA <= 35; X lead <= 240 and follow-up <= 140; Instagram cover <= 50; Facebook headline <= 50 and discussion prompt <= 60. Use exactly 3 tags/hashtags. Return strict JSON matching the schema without extra commentary or reasoning.`,
        input: `Transmute this core thesis or draft across all 5 feeds:\n\n"""\n${text.trim()}\n"""`,
        schema: {
          type: 'object',
          properties: {
            xhs: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                body: { type: 'string' },
                tags: { type: 'array', items: { type: 'string' } },
                steppsDriver: { type: 'string' },
                projectedScore: { type: 'integer' },
                hookNote: { type: 'string' },
              },
              required: [
                'title',
                'body',
                'tags',
                'steppsDriver',
                'projectedScore',
                'hookNote',
              ],
            },
            douyin: {
              type: 'object',
              properties: {
                hook0_2s: { type: 'string' },
                scriptBody: { type: 'string' },
                cta: { type: 'string' },
                steppsDriver: { type: 'string' },
                projectedScore: { type: 'integer' },
                hookNote: { type: 'string' },
              },
              required: [
                'hook0_2s',
                'scriptBody',
                'cta',
                'steppsDriver',
                'projectedScore',
                'hookNote',
              ],
            },
            x: {
              type: 'object',
              properties: {
                leadPost: { type: 'string' },
                threadFollowUp: { type: 'string' },
                steppsDriver: { type: 'string' },
                projectedScore: { type: 'integer' },
                hookNote: { type: 'string' },
              },
              required: [
                'leadPost',
                'threadFollowUp',
                'steppsDriver',
                'projectedScore',
                'hookNote',
              ],
            },
            instagram: {
              type: 'object',
              properties: {
                slide1Cover: { type: 'string' },
                caption: { type: 'string' },
                hashtags: { type: 'array', items: { type: 'string' } },
                steppsDriver: { type: 'string' },
                projectedScore: { type: 'integer' },
                hookNote: { type: 'string' },
              },
              required: [
                'slide1Cover',
                'caption',
                'hashtags',
                'steppsDriver',
                'projectedScore',
                'hookNote',
              ],
            },
            facebook: {
              type: 'object',
              properties: {
                headline: { type: 'string' },
                storyBody: { type: 'string' },
                discussionPrompt: { type: 'string' },
                steppsDriver: { type: 'string' },
                projectedScore: { type: 'integer' },
                hookNote: { type: 'string' },
              },
              required: [
                'headline',
                'storyBody',
                'discussionPrompt',
                'steppsDriver',
                'projectedScore',
                'hookNote',
              ],
            },
          },
          required: ['xhs', 'douyin', 'x', 'instagram', 'facebook'],
        },
      });

      const parsed = parseCompletionJson(raw);
      return res.json(parsed);
    } catch (err) {
      const { status, message } = extractErrorStatusAndMessage(err);
      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
        code: 'AI_API_ERROR',
      });
    }
  });

  if (process.env.VERCEL !== '1') {
    if (process.env.NODE_ENV !== 'production') {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.resolve(__dirname, 'dist');
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  return app;
}

const app = await createApp();

export default app;

if (process.env.VERCEL !== '1') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`STEPPS / LAB server listening on http://0.0.0.0:${PORT}`);
  });
}
