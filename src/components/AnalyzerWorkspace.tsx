import { useState, useEffect, useMemo, useRef } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Loader2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  PLATFORM_SPECTRUM,
  STEPPS_MATRIX,
  type Language,
  type PlatformId,
} from '../data/steppsData';
import {
  DEMO_PRESETS,
  WORKSPACE_COPY,
  type AnalyzeResult,
  type SteppsVectorId,
} from '../data/workspaceData';
import type { SaveHistoryInput } from '../data/history';
import { PlatformBrandIcon } from './PlatformBrandIcon';
import { WorkspaceEmptyState } from './WorkspaceEmptyState';
import { apiUrl } from '../api';

interface AnalyzerWorkspaceProps {
  language: Language;
  apiConnected: boolean;
  apiModeAvailable: boolean;
  onToggleApiMode: (next: boolean) => void;
  sharedDraft: string;
  onDraftChange: (text: string) => void;
  onSendToTransmuter: (text: string) => void;
  onSaveHistory?: (input: SaveHistoryInput) => Promise<void>;
}

const VECTOR_ORDER: SteppsVectorId[] = [
  'social-currency',
  'triggers',
  'emotion',
  'public',
  'practical-value',
  'stories',
];

const VECTOR_HUES: Record<SteppsVectorId, number> = {
  'social-currency': 348,
  triggers: 36,
  emotion: 158,
  public: 198,
  'practical-value': 252,
  stories: 18,
};

function getScoreBarColors(vecId: SteppsVectorId, score: number) {
  const hue = VECTOR_HUES[vecId];
  const clamped = Math.max(0, Math.min(100, score));
  const t = Math.max(0, Math.min(1, (clamped - 40) / 60));

  const startL = Math.round(84 - t * 10);
  const midL = Math.round(75 - t * 15);
  const endL = Math.round(67 - t * 22);

  return {
    start: `hsl(${hue} 90% ${startL}%)`,
    mid: `hsl(${hue} 92% ${midL}%)`,
    end: `hsl(${hue} 94% ${endL}%)`,
    dot: `hsl(${hue} 90% ${Math.round(60 - t * 16)}%)`,
    text: '#141413',
    glow: `hsla(${hue}, 92%, ${Math.round(58 - t * 14)}%, ${(0.2 + t * 0.18).toFixed(2)})`,
  };
}

function AnimatedScoreNumber({
  value,
  active,
  delay = 0,
}: {
  value: number;
  active: boolean;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);
  const prevValueRef = useRef(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
      prevValueRef.current = value;
      return;
    }
    if (!active) {
      setDisplay(0);
      prevValueRef.current = 0;
      return;
    }

    const from = prevValueRef.current;
    const controls = animate(from, value, {
      duration: 0.9,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
      onComplete: () => {
        prevValueRef.current = value;
      },
    });
    return () => controls.stop();
  }, [value, active, delay, shouldReduceMotion]);

  return <>{display}</>;
}

function SteppsHexRadar({
  scores,
  language,
  active,
}: {
  scores: { id: SteppsVectorId; score: number }[];
  language: Language;
  active: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(shouldReduceMotion ? 1 : 0);
  const size = 248;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 72;

  const ordered = useMemo(
    () =>
      VECTOR_ORDER.map((id) => {
        const found = scores.find((s) => s.id === id);
        return {
          id,
          score: Math.max(0, Math.min(100, found?.score ?? 50)),
          label: STEPPS_MATRIX.find((m) => m.id === id)?.title[language] ?? id,
        };
      }),
    [scores, language]
  );

  const scoresSignature = ordered.map((item) => item.score).join('-');

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(1);
      return;
    }
    if (!active) {
      setProgress(0);
      return;
    }
    setProgress(0);
    const controls = animate(0, 1, {
      duration: 1.05,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setProgress(v),
    });
    return () => controls.stop();
  }, [active, scoresSignature, shouldReduceMotion]);

  function polarToCartesian(index: number, ratio: number) {
    const angle = -Math.PI / 2 + (index * (2 * Math.PI)) / 6;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  }

  const rings = [0.33, 0.66, 1];
  const polygonPoints = ordered
    .map((item, i) => {
      const pt = polarToCartesian(i, (item.score / 100) * progress);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-auto w-full max-w-[224px] overflow-visible sm:max-w-[240px]"
        role="img"
        aria-label="STEPPS 6-axis radar chart"
      >
        <defs>
          <linearGradient id="stepps-radar-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB7185" stopOpacity="0.24" />
            <stop offset="35%" stopColor="#FBBF24" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#34D399" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="stepps-radar-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E11D48" />
            <stop offset="35%" stopColor="#D97706" />
            <stop offset="70%" stopColor="#059669" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        {rings.map((r) => {
          const pts = VECTOR_ORDER.map((_, i) => {
            const p = polarToCartesian(i, r);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={r}
              points={pts}
              fill="none"
              stroke="rgba(20,20,19,0.09)"
              strokeWidth="1"
            />
          );
        })}

        {VECTOR_ORDER.map((_, i) => {
          const outer = polarToCartesian(i, 1);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="rgba(20,20,19,0.09)"
              strokeWidth="1"
            />
          );
        })}

        <polygon
          points={polygonPoints}
          fill="url(#stepps-radar-fill)"
          stroke="url(#stepps-radar-stroke)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {ordered.map((item, i) => {
          const pt = polarToCartesian(i, (item.score / 100) * progress);
          const lblPt = polarToCartesian(i, 1.3);
          const letter = STEPPS_MATRIX.find((m) => m.id === item.id)?.letter ?? '';
          const barColors = getScoreBarColors(item.id, item.score);
          const displayedScore = Math.round(item.score * progress);
          return (
            <g key={item.id}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="5.5"
                fill={barColors.dot}
                opacity={0.18 * progress}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r="3.2"
                fill={barColors.dot}
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              <text
                x={lblPt.x}
                y={lblPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={barColors.text}
                fontSize="11"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {letter}·{displayedScore}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function AnalyzerWorkspace({
  language,
  apiConnected,
  apiModeAvailable,
  onToggleApiMode,
  sharedDraft,
  onDraftChange,
  onSendToTransmuter,
  onSaveHistory,
}: AnalyzerWorkspaceProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    DEMO_PRESETS[0].id
  );
  const [targetPlatform, setTargetPlatform] = useState<PlatformId | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [historySaveMessage, setHistorySaveMessage] = useState<string | null>(null);
  const [liveResult, setLiveResult] = useState<{
    result: AnalyzeResult;
    text: string;
    language: Language;
    targetPlatform: PlatformId | 'all';
  } | null>(null);
  const [activeHighlightIdx, setActiveHighlightIdx] = useState<number>(0);
  const [copiedHook, setCopiedHook] = useState(false);
  const radarCardRef = useRef<HTMLDivElement | null>(null);
  const isRadarInView = useInView(radarCardRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const copy = WORKSPACE_COPY.analyzer;
  const matchedPreset = useMemo(() => DEMO_PRESETS.find((preset) =>
    Object.values(preset.draft).some((text) => text.trim() === sharedDraft.trim())
  ), [sharedDraft]);
  const activePreset = matchedPreset ??
    DEMO_PRESETS.find((p) => p.id === selectedPresetId) ?? DEMO_PRESETS[0];
  const isViewingExactPreset = Boolean(matchedPreset);

  useEffect(() => {
    if (matchedPreset) {
      onDraftChange(matchedPreset.draft[language]);
    }
  }, [language]);

  const currentResult = apiConnected
    ? liveResult?.text === sharedDraft.trim() &&
      liveResult.language === language &&
      liveResult.targetPlatform === targetPlatform
      ? liveResult.result
      : null
    : matchedPreset?.analyze[language] ?? null;

  const bestPlatformInfo =
    PLATFORM_SPECTRUM.find((p) => p.id === currentResult?.bestFitPlatform) ??
    PLATFORM_SPECTRUM[0];

  function handleSelectPreset(presetId: string) {
    const found = DEMO_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPresetId(presetId);
    onDraftChange(found.draft[language]);
    setLiveResult(null);
    setErrorMsg(null);
    setHistorySaveMessage(null);
    setActiveHighlightIdx(0);
  }

  async function handleSaveDraft() {
    if (!onSaveHistory) return;
    const trimmed = sharedDraft.trim();
    setErrorMsg(null);
    setHistorySaveMessage(null);
    if (trimmed.length < 3) {
      setErrorMsg(
        language === 'en'
          ? 'Please enter at least 3 characters before saving a draft.'
          : '请至少输入 3 个字符后再保存草稿。'
      );
      return;
    }

    setSavingDraft(true);
    try {
      await onSaveHistory({ kind: 'draft', sourceText: trimmed, language });
      setHistorySaveMessage(
        language === 'en'
          ? 'Draft saved to your account history.'
          : language === 'zh-TW'
            ? '草稿已儲存至個人歷史。'
            : '草稿已保存到个人历史。'
      );
    } catch (error) {
      setHistorySaveMessage(
        language === 'en'
          ? `Draft could not be saved: ${error instanceof Error ? error.message : 'Unknown error'}`
          : language === 'zh-TW'
            ? `草稿無法儲存：${error instanceof Error ? error.message : '未知錯誤'}`
            : `草稿无法保存：${error instanceof Error ? error.message : '未知错误'}`
      );
    } finally {
      setSavingDraft(false);
    }
  }

  async function handleAnalyze() {
    setErrorMsg(null);
    setHistorySaveMessage(null);
    const trimmed = sharedDraft.trim();

    if (!apiConnected) {
      const matched = DEMO_PRESETS.find((p) =>
        Object.values(p.draft).some((d) => d.trim() === trimmed)
      );
      if (matched) {
        setSelectedPresetId(matched.id);
        setLiveResult(null);
        setActiveHighlightIdx(0);
      } else {
        setErrorMsg(
          apiModeAvailable
            ? language === 'en'
              ? 'Demo Mode only displays preset sample results. Click "Use API Connected" below to analyze custom text.'
              : language === 'zh-TW'
                ? '目前處於演示模式，僅展示精選示例結果；請點擊下方「切換至即時 API」或頂部切換至 API 已連接以解析自訂文案。'
                : '当前处于演示模式，仅展示精选示例结果；请点击下方“切换至实时 API”或顶部开关以实时解析自定义文案。'
            : copy.apiUnavailableMessage[language]
        );
      }
      return;
    }

    if (trimmed.length < 3) {
      setErrorMsg(
        language === 'en'
          ? 'Please enter at least 3 characters to analyze.'
          : '请至少输入 3 个字符后再进行分析。'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/analyze'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          targetPlatform,
          language,
        }),
      });
      const rawText = await res.text();
      let data: Record<string, unknown> | null = null;
      try {
        data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : null;
      } catch {
        data = null;
      }

      if (!res.ok) {
        const msg =
          typeof data?.error === 'string' && data.error
            ? data.error
            : `Analysis failed (HTTP ${res.status}).`;
        setErrorMsg(msg);
      } else if (data) {
        const result = data as unknown as AnalyzeResult;
        setLiveResult({
          result,
          text: trimmed,
          language,
          targetPlatform,
        });
        setActiveHighlightIdx(0);
        if (onSaveHistory) {
          try {
            await onSaveHistory({
              kind: 'analysis',
              sourceText: trimmed,
              language,
              result,
              targetPlatform,
            });
            setHistorySaveMessage(
              language === 'en'
                ? 'Saved to your account history.'
                : language === 'zh-TW'
                  ? '已儲存至個人歷史。'
                  : '已保存到个人历史。'
            );
          } catch (error) {
            setHistorySaveMessage(
              language === 'en'
                ? `Analysis succeeded, but history could not be saved: ${error instanceof Error ? error.message : 'Unknown error'}`
                : language === 'zh-TW'
                  ? `分析完成，但無法儲存歷史：${error instanceof Error ? error.message : '未知錯誤'}`
                  : `分析已完成，但无法保存历史：${error instanceof Error ? error.message : '未知错误'}`
            );
          }
        } else {
          setHistorySaveMessage(null);
        }
      } else {
        setErrorMsg('Empty response from /api/analyze.');
      }
    } catch {
      setErrorMsg(
        language === 'en'
          ? 'Network error reaching /api/analyze.'
          : '无法连接至 /api/analyze，请稍后重试。'
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyHook() {
    if (!currentResult) return;
    try {
      await navigator.clipboard.writeText(currentResult.rewrittenHook);
      setCopiedHook(true);
      setTimeout(() => setCopiedHook(false), 1800);
    } catch {
      setErrorMsg(language === 'en' ? 'Copy failed. Please copy the text manually.' : language === 'zh-TW' ? '複製失敗，請手動複製文字。' : '复制失败，请手动复制文字。');
    }
  }

  const annotatedNodes = useMemo(() => {
    const source = sharedDraft;
    const highlights = currentResult?.highlights ?? [];
    if (!source || highlights.length === 0) return source;

    interface Span {
      start: number;
      end: number;
      idx: number;
      type: 'strength' | 'friction';
    }

    const spans: Span[] = [];
    highlights.forEach((h, idx) => {
      if (!h.excerpt) return;
      const pos = source.indexOf(h.excerpt);
      if (pos !== -1) {
        const overlaps = spans.some(
          (s) => pos < s.end && pos + h.excerpt.length > s.start
        );
        if (!overlaps) {
          spans.push({
            start: pos,
            end: pos + h.excerpt.length,
            idx,
            type: h.type,
          });
        }
      }
    });

    spans.sort((a, b) => a.start - b.start);
    if (spans.length === 0) return source;

    const parts: React.ReactNode[] = [];
    let cursor = 0;

    spans.forEach((span) => {
      if (span.start > cursor) {
        parts.push(
          <span key={`t-${cursor}`}>{source.slice(cursor, span.start)}</span>
        );
      }
      const isFocused = activeHighlightIdx === span.idx;
      parts.push(
        <button
          key={`h-${span.idx}`}
          type="button"
          onClick={() => setActiveHighlightIdx(span.idx)}
          className={`inline rounded-md px-1.5 py-0.5 text-left transition-colors ${
            span.type === 'strength'
              ? isFocused
                ? 'bg-emerald-500/20 text-[#141413] underline decoration-emerald-600 decoration-2 underline-offset-4'
                : 'bg-emerald-500/10 text-[#141413] hover:bg-emerald-500/18'
              : isFocused
                ? 'bg-amber-500/22 text-[#141413] underline decoration-amber-600 decoration-2 underline-offset-4'
                : 'bg-amber-500/10 text-[#141413] hover:bg-amber-500/18'
          }`}
        >
          {source.slice(span.start, span.end)}
        </button>
      );
      cursor = span.end;
    });

    if (cursor < source.length) {
      parts.push(<span key={`t-end`}>{source.slice(cursor)}</span>);
    }

    return parts;
  }, [sharedDraft, currentResult, activeHighlightIdx]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 14, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.995 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#F7F6F2] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#141413]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6D68]">
              {copy.kicker[language]}
            </div>
            <h1 className="mt-2 font-serif text-[34px] leading-[1.08] font-medium tracking-[-0.02em] text-[#141413] sm:text-[42px]">
              {copy.title[language]}
            </h1>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#5C5B57]">
            {copy.subtitle[language]}
          </p>
        </div>

        {/* Two-Column Diagnostic Split */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Input & Controls Card (5 cols) */}
          <div className="glass-tier-card rounded-3xl p-6 lg:sticky lg:top-24 lg:col-span-5">
            {/* Sample Draft Selector */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                {copy.presetsLabel[language]}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {DEMO_PRESETS.map((preset) => {
                  const isActive =
                    preset.id === activePreset.id && isViewingExactPreset;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-1.5 text-[12.5px] font-medium transition-all duration-150 ${
                        isActive
                          ? 'border-[#141413] bg-[#141413] text-[#F7F6F2] shadow-xs'
                          : 'border-[#141413]/12 bg-white text-[#5C5B57] hover:border-[#141413]/30 hover:text-[#141413]'
                      }`}
                    >
                      <span>{preset.label[language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Platform Calibration (Light Pastel Brand Tints on Selection) */}
            <div className="mt-5 border-t border-[#141413]/8 pt-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                {copy.targetLabel[language]}
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTargetPlatform('all')}
                  aria-pressed={targetPlatform === 'all'}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-150 ${
                    targetPlatform === 'all'
                      ? 'border-[#141413]/35 bg-[#EAE6DC] text-[#141413] shadow-xs'
                      : 'border-[#141413]/10 bg-white text-[#5C5B57] hover:border-[#141413]/25 hover:text-[#141413]'
                  }`}
                >
                  <span>{copy.allFeeds[language]}</span>
                </button>

                {PLATFORM_SPECTRUM.map((p) => {
                  const isSelected = targetPlatform === p.id;
                  const activeTint: Record<
                    PlatformId,
                    { bg: string; border: string; text: string; shadow: string }
                  > = {
                    xhs: {
                      bg: '#FFF0F2',
                      border: '#FF8596',
                      text: '#9F1239',
                      shadow: '0 4px 12px -2px rgba(255, 36, 66, 0.18)',
                    },
                    douyin: {
                      bg: '#ECFEFF',
                      border: '#5EEAD4',
                      text: '#0F766E',
                      shadow: '0 4px 12px -2px rgba(20, 184, 166, 0.18)',
                    },
                    x: {
                      bg: '#F1F5F9',
                      border: '#94A3B8',
                      text: '#1E293B',
                      shadow: '0 4px 12px -2px rgba(100, 116, 139, 0.18)',
                    },
                    instagram: {
                      bg: '#FDF2F8',
                      border: '#F472B6',
                      text: '#9D174D',
                      shadow: '0 4px 12px -2px rgba(221, 42, 123, 0.18)',
                    },
                    facebook: {
                      bg: '#EFF6FF',
                      border: '#93C5FD',
                      text: '#1D4ED8',
                      shadow: '0 4px 12px -2px rgba(24, 119, 242, 0.18)',
                    },
                  };
                  const s = activeTint[p.id];

                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setTargetPlatform(p.id)}
                      aria-pressed={isSelected}
                      style={
                        isSelected
                          ? {
                              backgroundColor: s.bg,
                              borderColor: s.border,
                              color: s.text,
                              boxShadow: s.shadow,
                            }
                          : undefined
                      }
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-all duration-150 ${
                        isSelected
                          ? 'scale-[1.02]'
                          : 'border-[#141413]/10 bg-white text-[#5C5B57] hover:border-[#141413]/25 hover:text-[#141413]'
                      }`}
                    >
                      <PlatformBrandIcon
                        platformId={p.id}
                        size="sm"
                        elevated={isSelected}
                      />
                      <span>{p.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Textarea */}
            <div className="mt-5">
              <textarea
                value={sharedDraft}
                onChange={(e) => {
                  setHistorySaveMessage(null);
                  onDraftChange(e.target.value);
                }}
                rows={7}
                maxLength={5000}
                aria-label={copy.inputPlaceholder[language]}
                placeholder={copy.inputPlaceholder[language]}
                className="w-full resize-none rounded-2xl border border-[#141413]/12 bg-[#F7F6F2]/70 p-4 text-[14px] leading-relaxed text-[#141413] placeholder:text-[#6E6D68] focus:border-[#141413]/35 focus:bg-white focus:outline-none"
              />
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#6E6D68] tabular-nums">
                <span>{language === 'en' ? 'Draft' : language === 'zh-TW' ? '文案草稿' : '文案草稿'}</span>
                <span>{sharedDraft.length} / 5000</span>
              </div>
            </div>

            {/* Submit Pill CTA */}
            <button
              type="button"
              disabled={loading || savingDraft}
              onClick={handleAnalyze}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#141413] px-6 py-3 text-[14px] font-semibold text-[#F7F6F2] shadow-[0_8px_20px_-6px_rgba(20,20,19,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-6px_rgba(20,20,19,0.48)] disabled:translate-y-0 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>{copy.analyzingBtn[language]}</span>
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  <span>{copy.analyzeBtn[language]}</span>
                </>
              )}
            </button>
            {onSaveHistory && (
              <button
                type="button"
                disabled={loading || savingDraft}
                onClick={() => void handleSaveDraft()}
                className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#141413]/15 bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#4E4D47] transition-colors hover:border-[#141413]/35 hover:text-[#141413] disabled:cursor-wait disabled:opacity-50"
              >
                {savingDraft ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Bookmark size={14} />
                )}
                {language === 'en'
                  ? 'Save draft'
                  : language === 'zh-TW'
                    ? '儲存草稿'
                    : '保存草稿'}
              </button>
            )}

            {/* Error or Mode Notice */}
            {errorMsg ? (
              <div
                role="alert"
                className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-50/90 p-3.5 text-[13px] text-[#141413]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    size={15}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />
                  <div className="flex-1">
                    <p className="leading-relaxed text-[#52514C]">{errorMsg}</p>
                    {apiConnected ? (
                      <button
                        type="button"
                        onClick={() => {
                          onToggleApiMode(false);
                          setErrorMsg(null);
                        }}
                        className="mt-2.5 inline-flex items-center rounded-full border border-[#141413]/15 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#141413] transition-colors hover:border-[#141413]/35"
                      >
                        {copy.switchDemoBtn[language]}
                      </button>
                    ) : apiModeAvailable ? (
                      <button
                        type="button"
                        onClick={() => {
                          onToggleApiMode(true);
                          setErrorMsg(null);
                        }}
                        className="mt-2.5 inline-flex items-center rounded-full border border-[#141413]/15 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#141413] transition-colors hover:border-[#141413]/35"
                      >
                        {copy.switchLiveBtn[language]}
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : !apiConnected ? (
              <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-3.5 text-[12.5px] text-[#52514C] sm:flex-row sm:items-center sm:justify-between">
                <span className="leading-relaxed">
                  {apiModeAvailable
                    ? copy.demoBanner[language]
                    : copy.pagesDemoBanner[language]}
                </span>
                {apiModeAvailable && (
                  <button
                    type="button"
                    onClick={() => onToggleApiMode(true)}
                    className="w-fit shrink-0 rounded-full border border-[#141413]/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#141413] shadow-2xs transition-colors hover:border-[#141413]/35"
                  >
                    {copy.switchLiveBtn[language]}
                  </button>
                )}
              </div>
            ) : null}
            {historySaveMessage && (
              <p
                role="status"
                className="mt-3 rounded-xl border border-[#141413]/8 bg-white/75 px-3.5 py-2.5 text-[12px] leading-relaxed text-[#5C5B57]"
              >
                {historySaveMessage}
              </p>
            )}
          </div>

          {/* Right Diagnostics Output Cards (7 cols) */}
          {!currentResult ? (
            <div className="lg:col-span-7"><WorkspaceEmptyState language={language} /></div>
          ) : (
          <div className="space-y-6 lg:col-span-7">
            {!apiConnected && (
              <p className="rounded-2xl border border-[#d9e7dc] bg-[#edf5ef] px-4 py-3 text-sm text-[#365a43]">
                {language === 'en' ? 'Sample result · Platform selection applies in live mode only.' : language === 'zh-TW' ? '範例結果 · 平台設定僅在即時模式生效。' : '示例结果 · 平台设置仅在实时模式生效。'}
              </p>
            )}
            {/* 1. Overall Score & Hook Card */}
            <div className="glass-tier-card rounded-3xl bg-white/92 p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#141413]/8 pb-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                    {copy.overallScore[language]}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-serif text-[52px] leading-none font-medium text-[#141413] tabular-nums">
                      {currentResult.overallScore}
                    </span>
                    <span className="font-mono text-[12px] text-[#6E6D68]">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                    {copy.peakFit[language]}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-2.5 rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-3.5 py-1.5 text-[13.5px] font-semibold text-[#141413]">
                    <PlatformBrandIcon
                      platformId={bestPlatformInfo.id}
                      size="sm"
                    />
                    <span>{bestPlatformInfo.displayName[language]}</span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-[14.5px] leading-relaxed text-[#5C5B57]">
                {currentResult.verdict}
              </p>

              {/* Upgraded Hook Box */}
              <div className="mt-6 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666560]">
                    {copy.upgradedHook[language]}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyHook}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/12 bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#52514C] transition-colors hover:border-[#141413]/30 hover:text-[#141413]"
                    >
                      {copiedHook ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                      <span>
                        {copiedHook
                          ? copy.copiedText[language]
                          : copy.copyText[language]}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSendToTransmuter(sharedDraft)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#F7F6F2] transition-opacity hover:opacity-90"
                    >
                      <span>{copy.sendToTransmuter[language]}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
                <p className="mt-3 font-serif text-[17.5px] leading-relaxed italic text-[#141413]">
                  “{currentResult.rewrittenHook}”
                </p>
              </div>
            </div>

            {/* 2. 6-Axis STEPPS Radar & Vivid Score-Depth Gradient Bars */}
            <div
              ref={radarCardRef}
              className="glass-tier-card rounded-3xl bg-white/92 p-6 sm:p-7"
            >
              <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                {copy.sixAxisTitle[language]}
              </div>

              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <SteppsHexRadar
                    scores={currentResult.scores}
                    language={language}
                    active={isRadarInView}
                  />
                </div>

                <div className="space-y-4 md:col-span-7">
                  {VECTOR_ORDER.map((vecId, idx) => {
                    const meta = STEPPS_MATRIX.find((m) => m.id === vecId)!;
                    const item = currentResult.scores.find(
                      (s) => s.id === vecId
                    ) ?? { id: vecId, score: 50, diagnosis: '' };
                    const barColors = getScoreBarColors(vecId, item.score);
                    return (
                      <div key={vecId} className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141413]">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: barColors.dot }}
                            />
                            <span>
                              {meta.index}. {meta.title[language]}
                            </span>
                          </span>
                          <span
                            className="font-mono text-[13px] font-semibold tabular-nums"
                            style={{ color: barColors.text }}
                          >
                            <AnimatedScoreNumber
                              value={item.score}
                              active={isRadarInView}
                              delay={idx * 0.06}
                            />
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#141413]/8">
                          <motion.div
                            initial={{
                              scaleX: shouldReduceMotion ? item.score / 100 : 0,
                            }}
                            animate={{
                              scaleX: isRadarInView ? item.score / 100 : 0,
                            }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.9,
                              delay: shouldReduceMotion ? 0 : idx * 0.07,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{
                              transformOrigin: 'left',
                              background: `linear-gradient(90deg, ${barColors.start} 0%, ${barColors.mid} 55%, ${barColors.end} 100%)`,
                              boxShadow: `0 1px 6px ${barColors.glow}`,
                            }}
                            className="h-full w-full rounded-full"
                          />
                        </div>
                        <p className="text-[12px] leading-relaxed text-[#5C5B57]">
                          {item.diagnosis}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Line-by-Line Friction & Strength Audit */}
            <div className="glass-tier-card rounded-3xl bg-white/92 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                  {copy.highlightsTitle[language]}
                </span>
                <div className="flex items-center gap-4 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700">
                    <TrendingUp size={12} />
                    {copy.strengthTag[language]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-amber-700">
                    <AlertCircle size={12} />
                    {copy.frictionTag[language]}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-4 sm:p-5">
                <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E6D68]">
                  {copy.annotatedDraft[language]}
                </div>
                <div className="text-[14px] leading-relaxed text-[#141413]">
                  {annotatedNodes}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {currentResult.highlights.map((item, idx) => {
                  const isFocused = activeHighlightIdx === idx;
                  const isStrength = item.type === 'strength';
                  return (
                    <button
                      key={`${item.excerpt}-${idx}`}
                      type="button"
                      onClick={() => setActiveHighlightIdx(idx)}
                      aria-pressed={isFocused}
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-150 ${
                        isFocused
                          ? 'border-[#141413]/25 bg-[#F7F6F2] shadow-xs'
                          : 'border-[#141413]/8 bg-white hover:border-[#141413]/20'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${
                            isStrength
                              ? 'bg-emerald-500/10 text-emerald-800'
                              : 'bg-amber-500/12 text-amber-800'
                          }`}
                        >
                          {isStrength ? (
                            <TrendingUp size={11} />
                          ) : (
                            <AlertCircle size={11} />
                          )}
                          <span>
                            {isStrength
                              ? copy.strengthTag[language]
                              : copy.frictionTag[language]}
                          </span>
                          <span>· {item.vector}</span>
                        </span>
                      </div>

                      <p className="mt-2.5 font-serif text-[15px] italic text-[#141413]">
                        “{item.excerpt}”
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C5B57]">
                        {item.note}
                      </p>
                      <div className="mt-2 text-[12.5px] text-[#5C5B57]">
                        <span className="mr-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#141413]">
                          {copy.rewriteTip[language]}:
                        </span>
                        {item.suggestion}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
