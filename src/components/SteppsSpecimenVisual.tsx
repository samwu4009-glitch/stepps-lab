import {
  Bookmark,
  Check,
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import type { Language } from '../data/steppsData';
import { PlatformBrandIcon } from './PlatformBrandIcon';

interface SteppsSpecimenVisualProps {
  cardId: string;
  language: Language;
}

const SPECIMEN_COPY = {
  'social-currency': {
    tag: { en: 'Insider Pick', 'zh-CN': '小众私藏', 'zh-TW': '小眾私藏' },
    title: {
      en: '3 Quiet Taipei Cafes for Focused Work',
      'zh-CN': '本地设计师常去的 3 家安静咖啡馆',
      'zh-TW': '本地設計師常去的 3 家安靜咖啡館',
    },
    metricLabel: { en: 'Share Driver', 'zh-CN': '分享动因', 'zh-TW': '分享動因' },
    badge: { en: 'Saves +240%', 'zh-CN': '收藏 +240%', 'zh-TW': '收藏 +240%' },
  },
  triggers: {
    cue: { en: 'MON 09:00 SCENE', 'zh-CN': '周一 09:00 场景', 'zh-TW': '週一 09:00 場景' },
    hook: {
      en: 'Every Monday meeting invite should pass one 10-second check.',
      'zh-CN': '周一发会议邀请前，先花 10 秒检查这 1 个问题。',
      'zh-TW': '週一發會議邀請前，先花 10 秒檢查這 1 個問題。',
    },
    recall: { en: 'Habit Cue Match', 'zh-CN': '日常场景联想', 'zh-TW': '日常場景聯想' },
  },
  emotion: {
    peakLabel: { en: '0:01.8 Hook Peak', 'zh-CN': '0:01.8 情绪峰值', 'zh-TW': '0:01.8 情緒峰值' },
    caption: {
      en: 'Repairing a 1924 book in 40s',
      'zh-CN': '40秒修复百年前破损老书',
      'zh-TW': '40秒修復百年前破損老書',
    },
    arousal: { en: 'Engagement Curve', 'zh-CN': '情绪波动曲线', 'zh-TW': '情緒波動曲線' },
  },
  public: {
    templateName: {
      en: '4-Slide Checklist Format',
      'zh-CN': '4页清单图卡格式',
      'zh-TW': '4頁清單圖卡格式',
    },
    remixCount: {
      en: '1,400+ accounts reused',
      'zh-CN': '1,400+ 账号跟风复用',
      'zh-TW': '1,400+ 帳號跟風複用',
    },
  },
  'practical-value': {
    header: {
      en: '12㎡ Desk Light Specs',
      'zh-CN': '12㎡ 桌面布光实测参数',
      'zh-TW': '12㎡ 桌面布光實測參數',
    },
    rows: [
      { key: '2700K', label: { en: 'Warm Key Light', 'zh-CN': '暖光主灯色温', 'zh-TW': '暖光主燈色溫' } },
      { key: '45 cm', label: { en: 'Lamp Distance', 'zh-CN': '灯具距离', 'zh-TW': '燈具距離' } },
      { key: '95 %', label: { en: 'Save-to-Like', 'zh-CN': '收藏点赞比', 'zh-TW': '收藏按讚比' } },
    ],
  },
  stories: {
    group: {
      en: 'Small Business Notes',
      'zh-CN': '创业经营交流群',
      'zh-TW': '創業經營交流群',
    },
    excerpt: {
      en: 'How a neighborhood hardware shop survived 40 years with paper ledgers.',
      'zh-CN': '街角五金店坚持手写账本 40 年，反而比三家连锁店活得更久。',
      'zh-TW': '街角五金店堅持手寫帳本 40 年，反而比三家連鎖店活得更久。',
    },
    acts: [
      { en: 'Scene', 'zh-CN': '背景', 'zh-TW': '背景' },
      { en: 'Turn', 'zh-CN': '转折', 'zh-TW': '轉折' },
      { en: 'Takeaway', 'zh-CN': '结论', 'zh-TW': '結論' },
    ],
  },
};

export function SteppsSpecimenVisual({
  cardId,
  language,
}: SteppsSpecimenVisualProps) {
  switch (cardId) {
    case 'social-currency': {
      const c = SPECIMEN_COPY['social-currency'];
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4EFE8] to-[#E6DFD3] p-4 sm:p-5">
          <div className="w-full max-w-[300px] rounded-2xl border border-[#141413]/10 bg-white p-4 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.14)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <PlatformBrandIcon platformId="xhs" size="sm" />
                <span className="rounded-full bg-[#FF2442]/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#FF2442]">
                  {c.tag[language]}
                </span>
              </span>
              <span className="font-mono text-[11px] font-medium text-[#141413] tabular-nums">
                {c.badge[language]}
              </span>
            </div>

            <p className="mt-3 font-serif text-[15px] leading-snug font-medium text-[#141413]">
              {c.title[language]}
            </p>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#141413]/8 pt-2.5 font-mono text-[10.5px] text-[#666560] tabular-nums">
              <span>{c.metricLabel[language]}</span>
              <span className="inline-flex items-center gap-3 text-[#141413]">
                <span className="inline-flex items-center gap-1">
                  <Heart size={10} className="text-[#FF2442]" /> 2.4k
                </span>
                <span className="inline-flex items-center gap-1">
                  <Bookmark size={10} /> 5.9k
                </span>
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'triggers': {
      const c = SPECIMEN_COPY.triggers;
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#EAE6DC] p-4 sm:p-5">
          <div className="w-full max-w-[300px] rounded-2xl border border-[#141413]/10 bg-white p-4 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.14)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <PlatformBrandIcon platformId="x" size="sm" />
                <span className="font-mono text-[11px] text-[#666560]">@stepps_lab</span>
              </span>
              <span className="rounded-full border border-[#141413]/12 bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#141413]">
                {c.cue[language]}
              </span>
            </div>

            <p className="mt-3 text-[13px] leading-relaxed font-medium text-[#141413]">
              {c.hook[language]}
            </p>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#141413]/8 pt-2.5 font-mono text-[10.5px] text-[#666560] tabular-nums">
              <span>{c.recall[language]}</span>
              <span className="inline-flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Repeat2 size={11} /> 412
                </span>
                <span className="inline-flex items-center gap-1">
                  <Heart size={10} /> 1.8k
                </span>
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'emotion': {
      const c = SPECIMEN_COPY.emotion;
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#141413] p-4 sm:p-5 text-[#F7F6F2]">
          <div className="w-full max-w-[300px] rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between font-mono text-[10.5px]">
              <span className="inline-flex items-center gap-1.5 text-[#25F4EE]">
                <PlatformBrandIcon platformId="douyin" size="sm" />
                <span>{c.peakLabel[language]}</span>
              </span>
              <span className="inline-flex items-center gap-3 text-white/80 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Heart size={10} className="fill-[#FE2C55] text-[#FE2C55]" /> 48k
                </span>
                <span className="inline-flex items-center gap-1">
                  <Share2 size={10} /> 8.4k
                </span>
              </span>
            </div>

            <svg
              viewBox="0 0 180 42"
              className="mt-3 h-10 w-full overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="emotion-curve" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#25F4EE" />
                  <stop offset="55%" stopColor="#FE2C55" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
              </defs>
              <line x1="0" y1="36" x2="180" y2="36" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <path
                d="M2 36 C 28 36, 40 34, 58 24 C 74 14, 84 6, 98 10 C 114 15, 128 30, 176 26"
                stroke="url(#emotion-curve)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="91" cy="8.5" r="3.5" fill="#FE2C55" />
            </svg>

            <p className="mt-2 truncate text-[13px] font-medium text-white/95">
              {c.caption[language]}
            </p>
          </div>
        </div>
      );
    }

    case 'public': {
      const c = SPECIMEN_COPY.public;
      return (
        <div className="flex h-full w-full items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#EFECE5] to-[#E5E0D5] p-4 sm:p-5">
          <div className="hidden h-24 w-16 -rotate-6 rounded-xl border border-[#141413]/8 bg-white/60 p-2 sm:block" />
          <div className="w-full max-w-[240px] rounded-2xl border border-[#141413]/10 bg-white p-3.5 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.15)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2">
                <PlatformBrandIcon platformId="instagram" size="sm" />
                <span className="text-[11.5px] font-semibold text-[#141413]">@stepps.lab</span>
              </span>
              <span className="font-mono text-[10.5px] text-[#666560] tabular-nums">01 / 04</span>
            </div>

            <div className="mt-2.5 rounded-xl border border-[#141413]/8 bg-[#F7F6F2] px-3 py-2.5 text-center font-serif text-[13.5px] italic text-[#141413]">
              {c.templateName[language]}
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] text-[#666560]">
              <span>{c.remixCount[language]}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#DD2A7B]" />
            </div>
          </div>
          <div className="hidden h-24 w-16 rotate-6 rounded-xl border border-[#141413]/8 bg-white/60 p-2 sm:block" />
        </div>
      );
    }

    case 'practical-value': {
      const c = SPECIMEN_COPY['practical-value'];
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#EAE6DC] p-4 sm:p-5">
          <div className="w-full max-w-[300px] rounded-2xl border border-[#141413]/10 bg-white p-3.5 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.14)]">
            <div className="flex items-center justify-between border-b border-[#141413]/8 pb-2">
              <div className="flex items-center gap-2">
                <PlatformBrandIcon platformId="xhs" size="sm" />
                <span className="text-[12px] font-semibold text-[#141413]">
                  {c.header[language]}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#141413]/10 bg-[#F7F6F2] px-2.5 py-1 font-mono text-[10px] text-[#141413]">
                <Bookmark size={9} />
                <span>Save</span>
              </span>
            </div>

            <div className="mt-2 divide-y divide-[#141413]/8">
              {c.rows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between py-1.5 text-[11.5px]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[#52514C]">
                    <Check size={10} className="text-emerald-600" />
                    <span>{row.label[language]}</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#141413] tabular-nums">
                    {row.key}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    default: {
      const c = SPECIMEN_COPY.stories;
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFECE5] to-[#E3DFD6] p-4 sm:p-5">
          <div className="w-full max-w-[300px] rounded-2xl border border-[#141413]/10 bg-white p-4 shadow-[0_12px_28px_-10px_rgba(20,20,19,0.14)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-[#141413]">
                <PlatformBrandIcon platformId="facebook" size="sm" />
                <span className="truncate">{c.group[language]}</span>
              </span>
              <span className="shrink-0 font-mono text-[10px] text-[#666560]">
                {c.acts.map((act, idx) => `${idx + 1}.${act[language]}`).join(' · ')}
              </span>
            </div>

            <p className="mt-2.5 font-serif text-[13.5px] leading-relaxed italic text-[#141413]">
              “{c.excerpt[language]}”
            </p>

            <div className="mt-3 flex items-center justify-between border-t border-[#141413]/8 pt-2 font-mono text-[10.5px] text-[#666560] tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-[#52514C]">
                <ThumbsUp size={10} />
                <span>418</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle size={10} />
                <span>64</span>
              </span>
            </div>
          </div>
        </div>
      );
    }
  }
}
