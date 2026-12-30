import { useCallback, useEffect, useState } from 'react';
import { ArrowDownToLine, Loader2, Trash2 } from 'lucide-react';
import type { Language, RouteId } from '../data/steppsData';
import type { HistoryRecord } from '../data/history';
import { deleteHistoryRecord, listHistoryRecords } from '../lib/historyRepository';
import type { User } from '@supabase/supabase-js';

interface HistoryWorkspaceProps {
  language: Language;
  user: User;
  onNavigate: (route: RouteId) => void;
  onOpenDraft: (record: HistoryRecord) => void;
}

const COPY = {
  en: {
    title: 'Your history',
    subtitle: 'Your latest 100 drafts, analyses, and platform adaptations.',
    loading: 'Loading your private history…',
    empty: 'No saved drafts or results yet. Save a draft manually, or run a live analysis/adaptation to store its result.',
    analysis: 'Analysis',
    transmute: 'Platform adaptation',
    draft: 'Draft',
    open: 'Open draft',
    result: 'View saved result',
    draftOnly: 'Draft saved without an analysis result.',
    remove: 'Delete',
    confirm: 'Delete this saved result?',
    privacy: 'Only your invited account can access these records.',
    failure: 'Could not load history.',
  },
  'zh-CN': {
    title: '个人历史',
    subtitle: '显示最近 100 条草稿、实时分析与平台转译记录。',
    loading: '正在读取你的私有历史记录…',
    empty: '还没有已保存的草稿或结果。你可以独立保存草稿，实时分析与转译成功后也会自动保存。',
    analysis: '文案分析',
    transmute: '平台转译',
    draft: '草稿',
    open: '打开草稿',
    result: '查看已保存结果',
    draftOnly: '这是独立保存的草稿，尚无分析结果。',
    remove: '删除',
    confirm: '确定删除这条已保存结果吗？',
    privacy: '只有当前受邀账号可以访问这些记录。',
    failure: '无法读取历史记录。',
  },
  'zh-TW': {
    title: '個人歷史',
    subtitle: '顯示最近 100 筆草稿、即時分析與平台轉譯記錄。',
    loading: '正在讀取你的私人歷史記錄…',
    empty: '尚無已儲存的草稿或結果。你可以獨立儲存草稿，即時分析與轉譯成功後也會自動儲存。',
    analysis: '文案分析',
    transmute: '平台轉譯',
    draft: '草稿',
    open: '開啟草稿',
    result: '檢視已儲存結果',
    draftOnly: '這是獨立儲存的草稿，尚無分析結果。',
    remove: '刪除',
    confirm: '確定刪除這筆已儲存結果嗎？',
    privacy: '只有目前受邀帳號可以存取這些記錄。',
    failure: '無法讀取歷史記錄。',
  },
} as const;

export function HistoryWorkspace({
  language,
  user,
  onNavigate,
  onOpenDraft,
}: HistoryWorkspaceProps) {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const copy = COPY[language];

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      setRecords(await listHistoryRecords(user.id));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : copy.failure
      );
    } finally {
      setLoading(false);
    }
  }, [user.id, copy.failure]);

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  async function handleDelete(record: HistoryRecord) {
    if (!window.confirm(copy.confirm)) return;
    setDeletingId(record.id);
    setErrorMessage(null);
    try {
      await deleteHistoryRecord(record.id, user.id);
      setRecords((current) => current.filter((item) => item.id !== record.id));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Could not delete the record.'
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="bg-[#F7F6F2] py-12 sm:py-16">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <header className="mb-8 border-b border-[#141413]/10 pb-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77766F]">
            {user.email}
          </p>
          <h1 className="mt-2 font-serif text-[34px] font-medium tracking-[-0.02em] text-[#141413] sm:text-[42px]">
            {copy.title}
          </h1>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#5C5B57]">
            {copy.subtitle}
          </p>
        </header>

        <p className="mb-5 rounded-2xl border border-[#141413]/8 bg-white/70 px-4 py-3 text-[12.5px] text-[#5C5B57]">
          {copy.privacy}
        </p>

        {errorMessage && (
          <p role="alert" className="mb-5 rounded-2xl border border-red-500/25 bg-red-50 px-4 py-3 text-[13px] text-red-800">
            {errorMessage}
          </p>
        )}

        {loading ? (
          <div className="flex items-center gap-2 rounded-2xl border border-[#141413]/8 bg-white/75 px-4 py-6 text-[13px] text-[#5C5B57]">
            <Loader2 size={16} className="animate-spin" />
            {copy.loading}
          </div>
        ) : records.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#141413]/20 bg-white/55 px-6 py-12 text-center">
            <p className="mx-auto max-w-lg text-[14px] leading-relaxed text-[#5C5B57]">
              {copy.empty}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('analyzer')}
              className="mt-5 min-h-11 rounded-full bg-[#141413] px-5 py-2.5 text-[13px] font-semibold text-[#F7F6F2] hover:bg-[#343430]"
            >
              {language === 'en' ? 'Go to Analyzer' : language === 'zh-TW' ? '前往分析器' : '前往分析器'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {records.map((record) => (
              <article
                key={record.id}
                className="glass-tier-card rounded-3xl bg-white/85 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex rounded-full bg-[#141413]/[0.06] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#55544F]">
                      {record.kind === 'analysis'
                        ? copy.analysis
                        : record.kind === 'transmute'
                          ? copy.transmute
                          : copy.draft}
                    </span>
                    <time
                      dateTime={record.created_at}
                      className="ml-2 text-[11px] text-[#77766F]"
                    >
                      {new Intl.DateTimeFormat(language, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      }).format(new Date(record.created_at))}
                    </time>
                  </div>
                  <button
                    type="button"
                    disabled={deletingId === record.id}
                    onClick={() => void handleDelete(record)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[#77766F] transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                  >
                    {deletingId === record.id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Trash2 size={14} />
                    )}
                    {copy.remove}
                  </button>
                </div>

                <p className="mt-4 whitespace-pre-wrap break-words text-[14px] leading-relaxed text-[#292823]">
                  {record.source_text}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenDraft(record)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-[12.5px] font-semibold text-[#F7F6F2] hover:bg-[#343430]"
                  >
                    <ArrowDownToLine size={14} />
                    {copy.open}
                  </button>
                  {record.result ? (
                    <details className="group">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-full border border-[#141413]/15 bg-white px-4 py-2 text-[12.5px] font-medium text-[#4E4D47] hover:border-[#141413]/35">
                        {copy.result}
                      </summary>
                      <pre className="mt-3 max-h-[28rem] overflow-auto whitespace-pre-wrap break-words rounded-2xl bg-[#F2F0E9] p-4 font-mono text-[11px] leading-relaxed text-[#393832]">
                        {JSON.stringify(record.result, null, 2)}
                      </pre>
                    </details>
                  ) : (
                    <span className="inline-flex min-h-11 items-center px-1 text-[12px] text-[#77766F]">
                      {copy.draftOnly}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
