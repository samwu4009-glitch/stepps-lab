import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Bookmark,
  Check,
  Copy,
  Heart,
  Loader2,
  MessageCircle,
  Repeat2,
  Sparkles,
  ThumbsUp,
} from 'lucide-react';
import type { Language, PlatformId } from '../data/steppsData';
import {
  DEMO_PRESETS,
  WORKSPACE_COPY,
  type TransmuteResult,
} from '../data/workspaceData';
import type { SaveHistoryInput } from '../data/history';
import { PlatformBrandIcon } from './PlatformBrandIcon';
import { WorkspaceEmptyState } from './WorkspaceEmptyState';
import { apiUrl } from '../api';

interface TransmuterWorkspaceProps {
  language: Language;
  apiConnected: boolean;
  apiModeAvailable: boolean;
  onToggleApiMode: (next: boolean) => void;
  sharedDraft: string;
  onDraftChange: (text: string) => void;
  onSaveHistory?: (input: SaveHistoryInput) => Promise<void>;
}

export function TransmuterWorkspace({
  language,
  apiConnected,
  apiModeAvailable,
  onToggleApiMode,
  sharedDraft,
  onDraftChange,
  onSaveHistory,
}: TransmuterWorkspaceProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    DEMO_PRESETS[0].id
  );
  const [tone, setTone] = useState<'editorial' | 'punchy' | 'narrative'>(
    'editorial'
  );
  const [loading, setLoading] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [historySaveMessage, setHistorySaveMessage] = useState<string | null>(null);
  const [liveOutput, setLiveOutput] = useState<{
    result: TransmuteResult;
    text: string;
    language: Language;
    tone: 'editorial' | 'punchy' | 'narrative';
  } | null>(null);
  const [copiedId, setCopiedId] = useState<PlatformId | null>(null);

  const copy = WORKSPACE_COPY.transmuter;
  const analyzerCopy = WORKSPACE_COPY.analyzer;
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

  const output = apiConnected
    ? liveOutput?.text === sharedDraft.trim() &&
      liveOutput.language === language &&
      liveOutput.tone === tone
      ? liveOutput.result
      : null
    : matchedPreset?.transmute[language] ?? null;

  function handleSelectPreset(presetId: string) {
    const found = DEMO_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPresetId(presetId);
    onDraftChange(found.draft[language]);
    setLiveOutput(null);
    setErrorMsg(null);
    setHistorySaveMessage(null);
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

  async function handleTransmute() {
    setErrorMsg(null);
    setHistorySaveMessage(null);
    const trimmed = sharedDraft.trim();

    if (!apiConnected) {
      const matched = DEMO_PRESETS.find((p) =>
        Object.values(p.draft).some((d) => d.trim() === trimmed)
      );
      if (matched) {
        setSelectedPresetId(matched.id);
        setLiveOutput(null);
      } else {
        setErrorMsg(
          apiModeAvailable
            ? language === 'en'
              ? 'Demo Mode only displays preset sample outputs. Click "Use API Connected" below to transmute custom text.'
              : language === 'zh-TW'
                ? '目前處於演示模式，僅展示精選示例結果；請點擊下方「切換至即時 API」或頂部切換至 API 已連接以轉譯自訂文案。'
                : '当前处于演示模式，仅展示精选示例结果；请点击下方“切换至实时 API”或顶部开关以实时转译自定义文案。'
            : analyzerCopy.apiUnavailableMessage[language]
        );
      }
      return;
    }

    if (trimmed.length < 3) {
      setErrorMsg(
        language === 'en'
          ? 'Please enter at least 3 characters to transmute.'
          : '请至少输入 3 个字符后再进行跨平台转译。'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/transmute'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          tone,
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
            : `Transmutation failed (HTTP ${res.status}).`;
        setErrorMsg(msg);
      } else if (data) {
        const result = data as unknown as TransmuteResult;
        setLiveOutput({ result, text: trimmed, language, tone });
        if (onSaveHistory) {
          try {
            await onSaveHistory({
              kind: 'transmute',
              sourceText: trimmed,
              language,
              result,
              tone,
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
                ? `Adaptation succeeded, but history could not be saved: ${error instanceof Error ? error.message : 'Unknown error'}`
                : language === 'zh-TW'
                  ? `轉譯完成，但無法儲存歷史：${error instanceof Error ? error.message : '未知錯誤'}`
                  : `转译已完成，但无法保存历史：${error instanceof Error ? error.message : '未知错误'}`
            );
          }
        } else {
          setHistorySaveMessage(null);
        }
      } else {
        setErrorMsg('Empty response from /api/transmute.');
      }
    } catch {
      setErrorMsg(
        language === 'en'
          ? 'Network error reaching /api/transmute.'
          : '无法连接至 /api/transmute，请稍后重试。'
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyPlatform(id: PlatformId, textToCopy: string) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setErrorMsg(language === 'en' ? 'Copy failed. Please copy the text manually.' : language === 'zh-TW' ? '複製失敗，請手動複製文字。' : '复制失败，请手动复制文字。');
    }
  }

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

        {/* Top Control Card */}
        <div className="glass-tier-card mb-8 rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                {analyzerCopy.presetsLabel[language]}:
              </span>
              {DEMO_PRESETS.map((preset) => {
                const isActive =
                  preset.id === activePreset.id && isViewingExactPreset;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-[12.5px] font-medium transition-all duration-150 ${
                      isActive
                        ? 'border-[#141413] bg-[#141413] text-[#F7F6F2] shadow-xs'
                        : 'border-[#141413]/12 bg-white text-[#5C5B57] hover:border-[#141413]/30 hover:text-[#141413]'
                    }`}
                  >
                    {preset.label[language]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6D68]">
                {copy.toneLabel[language]}:
              </span>
              {copy.tones.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setTone(t.id as 'editorial' | 'punchy' | 'narrative')
                  }
                  aria-pressed={tone === t.id}
                  className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-150 ${
                    tone === t.id
                      ? 'border-[#141413] bg-[#141413] text-[#F7F6F2] shadow-xs'
                      : 'border-[#141413]/10 bg-white text-[#5C5B57] hover:border-[#141413]/25 hover:text-[#141413]'
                  }`}
                >
                  {t.label[language]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <textarea
              value={sharedDraft}
              onChange={(e) => {
                setHistorySaveMessage(null);
                onDraftChange(e.target.value);
              }}
              rows={4}
              maxLength={5000}
              aria-label={analyzerCopy.inputPlaceholder[language]}
              placeholder={analyzerCopy.inputPlaceholder[language]}
              className="w-full resize-none rounded-2xl border border-[#141413]/12 bg-[#F7F6F2]/70 p-4 text-[14.5px] leading-relaxed text-[#141413] placeholder:text-[#666560] focus:border-[#141413]/35 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-[#52514C]">
              <span className="rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-3 py-1 font-mono text-[11.5px] text-[#52514C] tabular-nums">
                {sharedDraft.length} / 5000
              </span>
              {!apiConnected && !errorMsg && (
                <span className="leading-snug">
                  {apiModeAvailable
                    ? copy.demoBanner[language]
                    : analyzerCopy.pagesDemoBanner[language]}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {apiModeAvailable && !apiConnected && !errorMsg && (
                <button
                  type="button"
                  onClick={() => onToggleApiMode(true)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#141413]/15 bg-white px-4 py-2.5 font-mono text-[11.5px] font-semibold text-[#141413] transition-colors hover:border-[#141413]/35"
                >
                  {analyzerCopy.switchLiveBtn[language]}
                </button>
              )}

              <button
                type="button"
                disabled={loading || savingDraft}
                onClick={handleTransmute}
                className="inline-flex min-h-[46px] max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full bg-[#141413] px-5 py-3 text-center text-[14px] leading-tight font-semibold text-[#F7F6F2] transition-colors duration-200 hover:bg-[#343430] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>{copy.transmutingBtn[language]}</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={15} />
                    <span>{copy.transmuteBtn[language]}</span>
                  </>
                )}
              </button>
              {onSaveHistory && (
                <button
                  type="button"
                  disabled={loading || savingDraft}
                  onClick={() => void handleSaveDraft()}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#141413]/15 bg-white px-4 py-2.5 text-[12px] font-semibold text-[#4E4D47] transition-colors hover:border-[#141413]/35 hover:text-[#141413] disabled:cursor-wait disabled:opacity-50"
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
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-50/90 px-4 py-3 text-[13px] text-[#141413]"
            >
              <span className="inline-flex items-center gap-2 text-[#52514C]">
                <AlertCircle size={14} className="shrink-0 text-amber-600" />
                <span>{errorMsg}</span>
              </span>
              {apiConnected ? (
                <button
                  type="button"
                  onClick={() => {
                    onToggleApiMode(false);
                    setErrorMsg(null);
                  }}
                  className="rounded-full border border-[#141413]/15 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-[#141413] transition-colors hover:border-[#141413]/35"
                >
                  {analyzerCopy.switchDemoBtn[language]}
                </button>
              ) : apiModeAvailable ? (
                <button
                  type="button"
                  onClick={() => {
                    onToggleApiMode(true);
                    setErrorMsg(null);
                  }}
                  className="rounded-full border border-[#141413]/15 bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-[#141413] transition-colors hover:border-[#141413]/35"
                >
                  {analyzerCopy.switchLiveBtn[language]}
                </button>
              ) : null}
            </div>
          )}
          {historySaveMessage && (
            <p
              role="status"
              className="mt-3 rounded-xl border border-[#141413]/8 bg-white/75 px-3.5 py-2.5 text-[12px] leading-relaxed text-[#5C5B57]"
            >
              {historySaveMessage}
            </p>
          )}
        </div>

        {/* Simultaneous 5-Feed Output Cards */}
        {!output ? <WorkspaceEmptyState language={language} /> : (
        <>
        {!apiConnected && (
          <p className="mb-5 rounded-2xl border border-[#d9e7dc] bg-[#edf5ef] px-4 py-3 text-sm text-[#365a43]">
            {language === 'en' ? 'Sample output · Tone selection applies in live mode only.' : language === 'zh-TW' ? '範例結果 · 語氣設定僅在即時模式生效。' : '示例结果 · 语气设置仅在实时模式生效。'}
          </p>
        )}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {/* 1. 小红书 */}
          <article className="glass-tier-card flex min-w-0 flex-col justify-between rounded-3xl p-5 lg:col-span-2">
            <div>
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-2 border-b border-[#141413]/8 pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <PlatformBrandIcon platformId="xhs" size="md" elevated />
                  <div>
                    <div className="font-serif text-[18px] leading-none font-medium text-[#141413]">
                      小红书
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#6E6D68]">
                      {output.xhs.steppsDriver}
                    </div>
                  </div>
                </div>
                <div className="flex max-w-full flex-wrap items-center gap-2.5 font-mono text-[11px]">
                  <span className="rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-2.5 py-0.5 font-semibold text-[#141413] tabular-nums">
                    {output.xhs.projectedScore}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlatform(
                        'xhs',
                        `${output.xhs.title}\n\n${output.xhs.body}\n\n${output.xhs.tags.join(' ')}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#141413]/10 bg-white px-2.5 py-1 text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413]"
                  >
                    {copiedId === 'xhs' ? (
                      <Check size={11} className="text-emerald-600" />
                    ) : (
                      <Copy size={11} />
                    )}
                    <span>
                      {copiedId === 'xhs'
                        ? analyzerCopy.copiedText[language]
                        : analyzerCopy.copyText[language]}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-4">
                <h2 className="font-serif text-[17px] leading-snug font-medium text-[#141413]">
                  {output.xhs.title}
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-[13px] leading-relaxed text-[#5C5B57]">
                  {output.xhs.body}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10.5px] text-[#B51D38]">
                  {output.xhs.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-[#141413]/8 pt-2.5 font-mono text-[10px] text-[#6E6D68]">
                  <span>@stepps.lab</span>
                  <span className="inline-flex items-center gap-3 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Heart size={10} className="text-[#FF2442]" /> 2.4k
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bookmark size={10} /> 5.1k
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#141413]/8 pt-3 text-[12px] leading-relaxed text-[#5C5B57]">
              <span className="mr-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#6E6D68]">
                {copy.anatomyLabel[language]}:
              </span>
              {output.xhs.hookNote}
            </div>
          </article>

          {/* 2. 抖音 */}
          <article className="glass-tier-card flex min-w-0 flex-col justify-between rounded-3xl p-5 lg:col-span-2">
            <div>
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-2 border-b border-[#141413]/8 pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <PlatformBrandIcon platformId="douyin" size="md" elevated />
                  <div>
                    <div className="font-serif text-[18px] leading-none font-medium text-[#141413]">
                      抖音
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#6E6D68]">
                      {output.douyin.steppsDriver}
                    </div>
                  </div>
                </div>
                <div className="flex max-w-full flex-wrap items-center gap-2.5 font-mono text-[11px]">
                  <span className="rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-2.5 py-0.5 font-semibold text-[#141413] tabular-nums">
                    {output.douyin.projectedScore}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlatform(
                        'douyin',
                        `[${copy.hookLabel[language]}] ${output.douyin.hook0_2s}\n\n${output.douyin.scriptBody}\n\nCTA: ${output.douyin.cta}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#141413]/10 bg-white px-2.5 py-1 text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413]"
                  >
                    {copiedId === 'douyin' ? (
                      <Check size={11} className="text-emerald-600" />
                    ) : (
                      <Copy size={11} />
                    )}
                    <span>
                      {copiedId === 'douyin'
                        ? analyzerCopy.copiedText[language]
                        : analyzerCopy.copyText[language]}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-[#141413] p-4 text-white shadow-sm">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#25F4EE]">
                  {copy.hookLabel[language]}
                </div>
                <p className="mt-2 font-serif text-[15.5px] leading-snug text-white">
                  “{output.douyin.hook0_2s}”
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-white/80">
                  {output.douyin.scriptBody}
                </p>
                <div className="mt-3.5 border-t border-white/12 pt-2.5 font-mono text-[11px] text-[#FE2C55]">
                  → {output.douyin.cta}
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#141413]/8 pt-3 text-[12px] leading-relaxed text-[#5C5B57]">
              <span className="mr-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#6E6D68]">
                {copy.anatomyLabel[language]}:
              </span>
              {output.douyin.hookNote}
            </div>
          </article>

          {/* 3. X (Twitter) */}
          <article className="glass-tier-card flex min-w-0 flex-col justify-between rounded-3xl p-5 lg:col-span-2">
            <div>
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-2 border-b border-[#141413]/8 pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <PlatformBrandIcon platformId="x" size="md" elevated />
                  <div>
                    <div className="font-serif text-[18px] leading-none font-medium text-[#141413]">
                      X (Twitter)
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#6E6D68]">
                      {output.x.steppsDriver}
                    </div>
                  </div>
                </div>
                <div className="flex max-w-full flex-wrap items-center gap-2.5 font-mono text-[11px]">
                  <span className="rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-2.5 py-0.5 font-semibold text-[#141413] tabular-nums">
                    {output.x.projectedScore}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlatform(
                        'x',
                        `${output.x.leadPost}\n\n${output.x.threadFollowUp}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#141413]/10 bg-white px-2.5 py-1 text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413]"
                  >
                    {copiedId === 'x' ? (
                      <Check size={11} className="text-emerald-600" />
                    ) : (
                      <Copy size={11} />
                    )}
                    <span>
                      {copiedId === 'x'
                        ? analyzerCopy.copiedText[language]
                        : analyzerCopy.copyText[language]}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#141413] font-mono text-[9px] font-semibold text-white">
                      SL
                    </div>
                    <div className="my-1.5 w-px flex-1 bg-[#141413]/12" />
                  </div>
                  <div className="min-w-0 flex-1 pb-2.5">
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#6E6D68]">
                      <span>@stepps_lab</span>
                      <span className="tabular-nums">
                        {output.x.leadPost.length} chars
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed font-medium text-[#141413]">
                      {output.x.leadPost}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-1">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#141413]/12 bg-white font-mono text-[9px] text-[#5C5B57]">
                    02
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] leading-relaxed text-[#5C5B57]">
                      {output.x.threadFollowUp}
                    </p>
                    <div className="mt-2.5 flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-[#6E6D68] tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle size={10} /> 84
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Repeat2 size={11} /> 412
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Heart size={10} /> 1.8k
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#141413]/8 pt-3 text-[12px] leading-relaxed text-[#5C5B57]">
              <span className="mr-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#6E6D68]">
                {copy.anatomyLabel[language]}:
              </span>
              {output.x.hookNote}
            </div>
          </article>

          {/* 4. Instagram */}
          <article className="glass-tier-card flex min-w-0 flex-col justify-between rounded-3xl p-5 lg:col-span-3">
            <div>
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-2 border-b border-[#141413]/8 pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <PlatformBrandIcon
                    platformId="instagram"
                    size="md"
                    elevated
                  />
                  <div>
                    <div className="font-serif text-[18px] leading-none font-medium text-[#141413]">
                      Instagram
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#6E6D68]">
                      {output.instagram.steppsDriver}
                    </div>
                  </div>
                </div>
                <div className="flex max-w-full flex-wrap items-center gap-2.5 font-mono text-[11px]">
                  <span className="rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-2.5 py-0.5 font-semibold text-[#141413] tabular-nums">
                    {output.instagram.projectedScore}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlatform(
                        'instagram',
                        `${output.instagram.slide1Cover}\n\n${output.instagram.caption}\n\n${output.instagram.hashtags.join(' ')}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#141413]/10 bg-white px-2.5 py-1 text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413]"
                  >
                    {copiedId === 'instagram' ? (
                      <Check size={11} className="text-emerald-600" />
                    ) : (
                      <Copy size={11} />
                    )}
                    <span>
                      {copiedId === 'instagram'
                        ? analyzerCopy.copiedText[language]
                        : analyzerCopy.copyText[language]}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-4 sm:grid-cols-12">
                <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#F3E9D8] via-[#E8DEC8] to-[#D8CEB8] p-4 sm:col-span-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6D68]">
                    {copy.coverLabel[language]}
                  </span>
                  <p className="my-3.5 font-serif text-[16.5px] leading-snug italic text-[#141413]">
                    “{output.instagram.slide1Cover}”
                  </p>
                  <span className="font-mono text-[10px] text-[#6E6D68] tabular-nums">
                    01 / 06
                  </span>
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="text-[11.5px] font-semibold text-[#141413]">
                      stepps.lab
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#5C5B57]">
                      {output.instagram.caption}
                    </p>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5 font-mono text-[10.5px] text-[#9F1D5A]">
                    {output.instagram.hashtags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#141413]/8 pt-3 text-[12px] leading-relaxed text-[#5C5B57]">
              <span className="mr-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#6E6D68]">
                {copy.anatomyLabel[language]}:
              </span>
              {output.instagram.hookNote}
            </div>
          </article>

          {/* 5. Facebook */}
          <article className="glass-tier-card flex min-w-0 flex-col justify-between rounded-3xl p-5 lg:col-span-3">
            <div>
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-2 border-b border-[#141413]/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <PlatformBrandIcon platformId="facebook" size="md" elevated />
                  <div>
                    <div className="font-serif text-[18px] leading-none font-medium text-[#141413]">
                      Facebook
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#6E6D68]">
                      {output.facebook.steppsDriver}
                    </div>
                  </div>
                </div>
                <div className="flex max-w-full flex-wrap items-center gap-2.5 font-mono text-[11px]">
                  <span className="rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-2.5 py-0.5 font-semibold text-[#141413] tabular-nums">
                    {output.facebook.projectedScore}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlatform(
                        'facebook',
                        `${output.facebook.headline}\n\n${output.facebook.storyBody}\n\n${output.facebook.discussionPrompt}`
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#141413]/10 bg-white px-2.5 py-1 text-[#5C5B57] transition-colors hover:border-[#141413]/30 hover:text-[#141413]"
                  >
                    {copiedId === 'facebook' ? (
                      <Check size={11} className="text-emerald-600" />
                    ) : (
                      <Copy size={11} />
                    )}
                    <span>
                      {copiedId === 'facebook'
                        ? analyzerCopy.copiedText[language]
                        : analyzerCopy.copyText[language]}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#141413]/8 bg-[#F7F6F2] p-4">
                <h2 className="font-serif text-[17px] leading-snug font-medium text-[#141413]">
                  {output.facebook.headline}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5C5B57]">
                  {output.facebook.storyBody}
                </p>

                <div className="mt-3.5 rounded-xl border border-[#1877F2]/15 bg-white px-3.5 py-2.5 text-[12.5px] text-[#141413]">
                  <span className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0B4A91]">
                    {copy.promptLabel[language]}:
                  </span>
                  {output.facebook.discussionPrompt}
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-[#141413]/8 pt-2.5 font-mono text-[10px] text-[#6E6D68] tabular-nums">
                  <span className="inline-flex items-center gap-1.5 text-[#0B4A91]">
                    <ThumbsUp size={10} />
                    <span>418</span>
                  </span>
                  <span>64 comments</span>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-[#141413]/8 pt-3 text-[12px] leading-relaxed text-[#5C5B57]">
              <span className="mr-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[#6E6D68]">
                {copy.anatomyLabel[language]}:
              </span>
              {output.facebook.hookNote}
            </div>
          </article>
        </div>
        </>
        )}
      </div>
    </motion.section>
  );
}
