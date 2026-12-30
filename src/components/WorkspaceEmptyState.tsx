import { Sparkles } from 'lucide-react';
import type { Language } from '../data/steppsData';

export function WorkspaceEmptyState({ language }: { language: Language }) {
  const text = {
    en: {
      title: 'Your results will appear here',
      description: 'Choose a sample in demo mode, or submit your draft in live mode. Submit again after changing the input or settings.',
    },
    'zh-CN': {
      title: '结果将显示在这里',
      description: '演示模式可选择示例，实时模式可提交文案。修改文案或设置后，请重新生成结果。',
    },
    'zh-TW': {
      title: '結果將顯示在這裡',
      description: '演示模式可選擇範例，即時模式可提交文案。修改文案或設定後，請重新產生結果。',
    },
  }[language];

  return (
    <div role="status" className="glass-tier-card flex min-h-64 flex-col items-center justify-center rounded-3xl px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f0ea] text-[#466d5b]">
        <Sparkles size={21} />
      </span>
      <h2 className="mt-5 text-lg font-semibold text-[#141413]">{text.title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5C5B57]">{text.description}</p>
    </div>
  );
}
