import {
  Heart,
  MessageCircle,
  Repeat2,
  Send,
  Bookmark,
  Share2,
  Play,
  ThumbsUp,
  MoreHorizontal,
} from 'lucide-react';
import type { Language, PlatformId } from '../data/steppsData';

interface PlatformMiniMockupProps {
  platformId: PlatformId;
  language: Language;
}

const MOCKUP_COPY = {
  xhs: {
    card1Title: {
      en: '60 mornings testing 9 lamps',
      'zh-CN': '60个清晨实测9盏台灯',
      'zh-TW': '60個清晨實測9盞檯燈',
    },
    card2Title: {
      en: 'Quiet Taipei roasteries',
      'zh-CN': '台北三家设计师咖啡馆',
      'zh-TW': '台北三家設計師咖啡館',
    },
    author1: 'lin.studio',
    author2: 'arch.notes',
  },
  douyin: {
    caption: {
      en: 'Inspect espresso filters at 40x—wait for 0:04',
      'zh-CN': '40倍镜头下的滤纸秘密，看到第4秒',
      'zh-TW': '40倍鏡頭下的濾紙秘密，看到第4秒',
    },
    tag: {
      en: '#MacroCraft',
      'zh-CN': '#微观实测',
      'zh-TW': '#微觀實測',
    },
  },
  x: {
    name: 'STEPPS Lab',
    handle: '@stepps_lab · 2h',
    post1: {
      en: 'Viral copy rarely fails from weak hooks—it fails by solving nothing people talk about.',
      'zh-CN': '爆款极少死于钩子不够响，而是死于从不在闲聊中被提起。',
      'zh-TW': '爆款極少死於鉤子不夠響，而是死於從不在閒聊中被提起。',
    },
    post2: {
      en: 'Thread: 6 behavioral triggers that double quote-tweets →',
      'zh-CN': '1/ 拆解让引用转发翻倍的 6 个行为扳机 →',
      'zh-TW': '1/ 拆解讓引用轉發翻倍的 6 個行為扳機 →',
    },
  },
  instagram: {
    handle: 'stepps.lab',
    location: 'Kyoto · Studio',
    caption: {
      en: '3 small workspace changes that cut daily eye fatigue.',
      'zh-CN': '三个明显减少夜间看屏幕眼酸的桌面小改动。',
      'zh-TW': '三個明顯減少夜間看螢幕眼酸的桌面小改動。',
    },
  },
  facebook: {
    group: {
      en: 'Small Team Ops Group',
      'zh-CN': '小团队协作交流群',
      'zh-TW': '小團隊協作交流群',
    },
    meta: {
      en: '4 hrs · Public',
      'zh-CN': '4 小时前 · 公开',
      'zh-TW': '4 小時前 · 公開',
    },
    body: {
      en: 'We tested a no-chat rule in our 6-person team for 6 months and doubled weekly delivery.',
      'zh-CN': '我们 6 人团队试着停用工作群聊半年，每周交付量反而翻倍了。',
      'zh-TW': '我們 6 人團隊試著停用工作群聊半年，每週交付量反而翻倍了。',
    },
    commentAuthor: 'Clara M.',
    commentText: {
      en: 'Did you use a morning check-in or async notes instead?',
      'zh-CN': '那你们平时紧急问题是用电话还是早会同步？',
      'zh-TW': '那你們平時緊急問題是用電話還是早會同步？',
    },
  },
};

export function PlatformMiniMockup({
  platformId,
  language,
}: PlatformMiniMockupProps) {
  switch (platformId) {
    case 'xhs':
      return (
        <div className="grid h-[196px] grid-cols-2 gap-2 overflow-hidden rounded-2xl border border-[#141413]/8 bg-[#F4F1EA] p-2">
          <div className="flex flex-col overflow-hidden rounded-xl border border-[#141413]/8 bg-white shadow-xs">
            <div className="relative h-20 w-full bg-gradient-to-br from-[#FFE4E6] via-[#F5E6D3] to-[#EAE2D3] p-2">
              <span className="rounded-full bg-white/85 px-1.5 py-0.5 font-mono text-[8px] font-medium text-[#141413]">
                3:4
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-2">
              <p className="line-clamp-2 text-[10.5px] leading-snug font-semibold text-[#141413]">
                {MOCKUP_COPY.xhs.card1Title[language]}
              </p>
              <div className="mt-1 flex items-center justify-between gap-1 font-mono text-[9px] text-[#6E6D68]">
                <span className="truncate">{MOCKUP_COPY.xhs.author1}</span>
                <span className="inline-flex items-center gap-0.5 tabular-nums text-[#52514C]">
                  <Heart size={9} />
                  <span>2.4k</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-xl border border-[#141413]/8 bg-white shadow-xs">
            <div className="h-14 w-full bg-gradient-to-br from-[#E7E5DC] to-[#D8D3C6]" />
            <div className="flex flex-1 flex-col justify-between p-2">
              <p className="line-clamp-2 text-[10.5px] leading-snug font-semibold text-[#141413]">
                {MOCKUP_COPY.xhs.card2Title[language]}
              </p>
              <div className="mt-1 flex items-center justify-between font-mono text-[9px] text-[#6E6D68]">
                <span className="truncate">{MOCKUP_COPY.xhs.author2}</span>
                <span className="tabular-nums">1.8k</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'douyin':
      return (
        <div className="flex h-[196px] items-center justify-center rounded-2xl border border-[#141413]/8 bg-[#EAE6DC] p-2">
          <div className="relative flex aspect-[9/16] h-full flex-col justify-between overflow-hidden rounded-xl bg-[#141413] p-2.5 text-white shadow-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'radial-gradient(circle at 45% 42%, rgba(254,44,85,0.22), transparent 55%), radial-gradient(circle at 75% 25%, rgba(37,244,238,0.16), transparent 50%)',
              }}
            />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-wider text-white/70">
                00:04 / 00:18
              </span>
              <Play size={9} className="fill-white/85 text-white" />
            </div>

            <div className="relative my-auto ml-auto flex flex-col items-center gap-2">
              <div className="flex flex-col items-center gap-0.5">
                <Heart size={12} className="text-white" />
                <span className="font-mono text-[8px] tabular-nums text-white/80">
                  48k
                </span>
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <MessageCircle size={11} />
                <span className="font-mono text-[8px] tabular-nums text-white/80">
                  1.2k
                </span>
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <Share2 size={11} />
                <span className="font-mono text-[8px] tabular-nums text-white/80">
                  8.4k
                </span>
              </div>
            </div>

            <div className="relative pr-5">
              <div className="font-mono text-[8px] text-[#25F4EE]">
                @stepps.lab
              </div>
              <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-white/95">
                {MOCKUP_COPY.douyin.caption[language]}
              </p>
            </div>
          </div>
        </div>
      );

    case 'x':
      return (
        <div className="flex h-[196px] flex-col justify-between overflow-hidden rounded-2xl border border-[#141413]/8 bg-white p-3">
          <div className="flex gap-2.5">
            <div className="flex flex-col items-center">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#141413] font-mono text-[8.5px] font-semibold text-white">
                SL
              </div>
              <div className="my-1 w-px flex-1 bg-[#141413]/12" />
            </div>

            <div className="min-w-0 flex-1 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-[10px] font-bold text-[#141413]">
                  {MOCKUP_COPY.x.name}
                </span>
                <span className="truncate font-mono text-[8.5px] text-[#6E6D68]">
                  {MOCKUP_COPY.x.handle}
                </span>
              </div>
              <p className="mt-1 line-clamp-3 text-[10.5px] leading-snug text-[#141413]">
                {MOCKUP_COPY.x.post1[language]}
              </p>
              <div className="mt-2 flex items-center gap-3.5 font-mono text-[9px] text-[#6E6D68] tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <MessageCircle size={9} /> 84
                </span>
                <span className="inline-flex items-center gap-1">
                  <Repeat2 size={10} /> 412
                </span>
                <span className="inline-flex items-center gap-1">
                  <Heart size={9} /> 1.8k
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5 border-t border-[#141413]/8 pt-2">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#141413]/12 bg-[#F7F6F2] font-mono text-[8px] font-medium text-[#5C5B57]">
              02
            </div>
            <p className="line-clamp-2 text-[10px] leading-snug text-[#5C5B57]">
              {MOCKUP_COPY.x.post2[language]}
            </p>
          </div>
        </div>
      );

    case 'instagram':
      return (
        <div className="flex h-[196px] flex-col justify-between overflow-hidden rounded-2xl border border-[#141413]/8 bg-white">
          <div className="flex items-center justify-between px-3 py-1.5">
            <div className="flex items-center gap-2">
              <div
                className="flex h-5 w-5 items-center justify-center rounded-full p-[1.5px]"
                style={{
                  background:
                    'linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
                }}
              >
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-mono text-[7px] font-bold text-[#141413]">
                  S
                </div>
              </div>
              <div className="leading-none">
                <div className="text-[10px] font-semibold text-[#141413]">
                  {MOCKUP_COPY.instagram.handle}
                </div>
                <div className="mt-0.5 font-mono text-[8px] text-[#6E6D68]">
                  {MOCKUP_COPY.instagram.location}
                </div>
              </div>
            </div>
            <MoreHorizontal size={11} className="text-[#6E6D68]" />
          </div>

          <div className="relative mx-2.5 my-1 flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-[#F3E9D8] via-[#E8DEC8] to-[#D8CEB8] px-3 text-center">
            <p className="font-serif text-[12px] italic text-[#141413]">
              “01 / 08”
            </p>
            <div className="absolute right-2 bottom-2 flex gap-1">
              <span className="h-1 w-2.5 rounded-full bg-[#141413]" />
              <span className="h-1 w-1 rounded-full bg-[#141413]/30" />
              <span className="h-1 w-1 rounded-full bg-[#141413]/30" />
            </div>
          </div>

          <div className="px-3 pb-2">
            <div className="flex items-center justify-between text-[#141413]">
              <div className="flex items-center gap-2.5">
                <Heart size={11} />
                <MessageCircle size={11} />
                <Send size={10} />
              </div>
              <Bookmark size={11} />
            </div>
            <p className="mt-1 truncate text-[9.5px] text-[#5C5B57]">
              <span className="mr-1 font-semibold text-[#141413]">
                {MOCKUP_COPY.instagram.handle}
              </span>
              {MOCKUP_COPY.instagram.caption[language]}
            </p>
          </div>
        </div>
      );

    case 'facebook':
      return (
        <div className="flex h-[196px] flex-col justify-between overflow-hidden rounded-2xl border border-[#141413]/8 bg-white p-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1877F2]/12 font-mono text-[9px] font-bold text-[#0B4A91]">
                G
              </div>
              <div className="min-w-0">
                <div className="truncate text-[10px] font-semibold text-[#141413]">
                  {MOCKUP_COPY.facebook.group[language]}
                </div>
                <div className="font-mono text-[8.5px] text-[#6E6D68]">
                  {MOCKUP_COPY.facebook.meta[language]}
                </div>
              </div>
            </div>

            <p className="mt-2 line-clamp-3 text-[10.5px] leading-snug text-[#141413]">
              {MOCKUP_COPY.facebook.body[language]}
            </p>
          </div>

          <div className="space-y-1.5 border-t border-[#141413]/8 pt-2">
            <div className="flex items-center justify-between font-mono text-[9px] text-[#6E6D68] tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-[#52514C]">
                <span className="inline-flex -space-x-1">
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1877F2] text-white">
                    <ThumbsUp size={7} />
                  </span>
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF2442] text-white">
                    <Heart size={7} className="fill-white" />
                  </span>
                </span>
                <span>418</span>
              </span>
              <span>64</span>
            </div>

            <div className="rounded-xl bg-[#F7F6F2] px-2.5 py-1.5 text-[9px] leading-snug text-[#5C5B57]">
              <span className="mr-1 font-semibold text-[#141413]">
                {MOCKUP_COPY.facebook.commentAuthor}
              </span>
              {MOCKUP_COPY.facebook.commentText[language]}
            </div>
          </div>
        </div>
      );
  }
}
