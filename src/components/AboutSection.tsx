import { useEffect, useState } from 'react';
import { Database, Loader2, ShieldCheck } from 'lucide-react';
import {
  PLATFORM_SPECTRUM,
  STEPPS_MATRIX,
  type Language,
} from '../data/steppsData';
import { supabase } from '../lib/supabase';

interface ReferenceEntry {
  id: string;
  category: 'principle' | 'platform';
  position: number;
  title_en: string;
  title_zh_cn: string;
  title_zh_tw: string;
  summary_en: string;
  summary_zh_cn: string;
  summary_zh_tw: string;
}

function getFallbackReferences(): ReferenceEntry[] {
  return [
    ...STEPPS_MATRIX.map((item, position) => ({
      id: item.id,
      category: 'principle' as const,
      position: position + 1,
      title_en: item.title.en,
      title_zh_cn: item.title['zh-CN'],
      title_zh_tw: item.title['zh-TW'],
      summary_en: item.oneLineCopy.en,
      summary_zh_cn: item.oneLineCopy['zh-CN'],
      summary_zh_tw: item.oneLineCopy['zh-TW'],
    })),
    ...PLATFORM_SPECTRUM.map((item, position) => ({
      id: item.id,
      category: 'platform' as const,
      position: position + 1,
      title_en: item.displayName.en,
      title_zh_cn: item.displayName['zh-CN'],
      title_zh_tw: item.displayName['zh-TW'],
      summary_en: item.dnaSummary.en,
      summary_zh_cn: item.dnaSummary['zh-CN'],
      summary_zh_tw: item.dnaSummary['zh-TW'],
    })),
  ];
}

const COPY = {
  en: {
    eyebrow: 'About the lab',
    title: 'A practical framework, not a promise of virality.',
    intro:
      'STEPPS / LAB turns a behavioral-science framework into a repeatable workflow for reviewing social copy, finding friction, and adapting one idea to different feeds.',
    purposeTitle: 'Why it exists',
    purpose:
      'Creators and teams often rewrite by intuition alone. This lab makes the reasoning visible: what gives a reader a reason to share, what weakens the message, and what to test next.',
    methodTitle: 'The method',
    method:
      'The six STEPPS principles are prompts for editorial analysis, not a scorecard for human worth or an algorithmic ranking. The AI output is a hypothesis; validate it with your audience and real performance data.',
    workflowTitle: 'How to use it',
    workflow:
      'Start with a draft in Analyzer to review six sharing drivers and sentence-level strengths or friction. Send the draft to Transmuter to create platform-specific versions, then edit for accuracy, voice, and context before publishing.',
    platformTitle: 'Platform adaptation',
    platform:
      'The reference profiles describe common format tendencies for Xiaohongshu, Douyin, X, Instagram, and Facebook. They are editorial starting points, not official platform rules; audiences and formats change.',
    technologyTitle: 'Technology and data',
    technology:
      'The static React site is published on GitHub Pages. Live AI requests go through the Vercel Express API, which keeps model credentials server-side. Supabase provides invitation-based authentication and Postgres history protected by row-level security.',
    privacyTitle: 'Privacy and limitations',
    privacy:
      'Only signed-in users can save personal history; records are scoped to the account that created them. Public reference entries are readable without an account. Avoid sending confidential or sensitive material to AI services. No engagement or virality result is guaranteed.',
    catalogTitle: 'Reference library',
    catalogSubtitle:
      'The six principles and five platform profiles are bundled for offline browsing and can also be loaded from the managed Supabase catalog.',
    principles: 'STEPPS principles',
    platforms: 'Platform profiles',
    databaseReady: 'Loaded from the Supabase reference catalog.',
    databaseLoading: 'Loading the Supabase reference catalog…',
    databaseFallback:
      'Supabase is not configured in this build; showing the repository reference snapshot.',
    databaseIssue:
      'The Supabase catalog could not be loaded. Showing the repository snapshot instead: ',
  },
  'zh-CN': {
    eyebrow: '关于实验室',
    title: '提供可实践的分析框架，不承诺内容走红。',
    intro:
      'STEPPS / LAB 将行为科学框架转化为可重复的工作流程：审视社交文案、定位表达摩擦，并把同一观点适配到不同信息流。',
    purposeTitle: '建立目的',
    purpose:
      '创作者和团队常凭直觉反复改稿。本实验室把判断依据呈现出来：读者为什么愿意分享、信息哪里受阻，以及下一步可以测试什么。',
    methodTitle: '分析方法',
    method:
      'STEPPS 六项原则是编辑分析的提问框架，不是衡量人的分数，也不是平台算法排名。AI 输出只是假设，应结合受众反馈和真实数据验证。',
    workflowTitle: '使用流程',
    workflow:
      '先在分析器输入草稿，检查六项传播动因及具体句子的亮点或摩擦；再将草稿送入转译器，生成不同平台版本。发布前请自行核对事实、品牌语气与上下文。',
    platformTitle: '平台适配',
    platform:
      '资料库整理了小红书、抖音、X、Instagram 和 Facebook 常见的内容结构倾向，作为编辑起点，不代表平台官方规则；受众与内容形态会持续变化。',
    technologyTitle: '技术与数据',
    technology:
      '静态 React 网站由 GitHub Pages 发布；实时 AI 请求经 Vercel Express API 转发，模型密钥留在服务端。Supabase 提供邀请制身份验证和启用行级安全策略的 Postgres 历史记录。',
    privacyTitle: '隐私与限制',
    privacy:
      '只有登录用户会保存个人历史，记录仅归属于创建它的账号；公开参考资料无需登录即可读取。不要把机密或敏感信息发送给 AI 服务。网站不保证互动量或传播效果。',
    catalogTitle: '理论与平台资料库',
    catalogSubtitle:
      '六项原则和五个平台资料会随网站内置，确保离线也能浏览；配置 Supabase 后也可从统一资料库读取。',
    principles: 'STEPPS 六项原则',
    platforms: '平台表达参考',
    databaseReady: '资料已从 Supabase 参考资料库读取。',
    databaseLoading: '正在读取 Supabase 参考资料库…',
    databaseFallback: '此版本尚未配置 Supabase，当前显示仓库内置资料。',
    databaseIssue: '无法读取 Supabase 资料库，暂时显示仓库内置资料：',
  },
  'zh-TW': {
    eyebrow: '關於實驗室',
    title: '提供可實踐的分析框架，不承諾內容爆紅。',
    intro:
      'STEPPS / LAB 將行為科學框架轉化為可重複的工作流程：檢視社群文案、找出表達阻力，並將同一觀點調整為不同資訊流的版本。',
    purposeTitle: '建立目的',
    purpose:
      '創作者和團隊常只憑直覺反覆修改。本實驗室讓判斷依據更清楚：讀者為何願意分享、訊息在哪裡受阻，以及下一步可以測試什麼。',
    methodTitle: '分析方法',
    method:
      'STEPPS 六項原則是編輯分析的提問框架，不是衡量人的分數，也不是平台演算法排名。AI 輸出只是假設，應結合受眾回饋和真實數據驗證。',
    workflowTitle: '使用流程',
    workflow:
      '先在分析器輸入草稿，檢視六項傳播動因及句子的亮點或阻力；再將草稿送入轉譯器，產生不同平台版本。發布前請自行核對事實、品牌語氣與上下文。',
    platformTitle: '平台調整',
    platform:
      '資料庫整理了小紅書、抖音、X、Instagram 和 Facebook 常見的內容結構傾向，作為編輯起點，不代表平台官方規則；受眾與內容形式會持續改變。',
    technologyTitle: '技術與資料',
    technology:
      '靜態 React 網站由 GitHub Pages 發布；即時 AI 請求經 Vercel Express API 轉送，模型金鑰保留在伺服器端。Supabase 提供邀請制身分驗證，以及啟用資料列安全政策的 Postgres 歷史紀錄。',
    privacyTitle: '隱私與限制',
    privacy:
      '只有登入使用者會儲存個人歷史，記錄僅屬於建立它的帳號；公開參考資料不需登入即可讀取。請勿將機密或敏感資訊傳送給 AI 服務。本網站不保證互動量或傳播成效。',
    catalogTitle: '理論與平台資料庫',
    catalogSubtitle:
      '六項原則和五個平台資料會隨網站內建，確保離線也能瀏覽；設定 Supabase 後，也能從統一資料庫讀取。',
    principles: 'STEPPS 六項原則',
    platforms: '平台表達參考',
    databaseReady: '資料已從 Supabase 參考資料庫讀取。',
    databaseLoading: '正在讀取 Supabase 參考資料庫…',
    databaseFallback: '此版本尚未設定 Supabase，目前顯示倉庫內建資料。',
    databaseIssue: '無法讀取 Supabase 資料庫，暫時顯示倉庫內建資料：',
  },
} as const;

function localizedTitle(entry: ReferenceEntry, language: Language) {
  if (language === 'zh-CN') return entry.title_zh_cn;
  if (language === 'zh-TW') return entry.title_zh_tw;
  return entry.title_en;
}

function localizedSummary(entry: ReferenceEntry, language: Language) {
  if (language === 'zh-CN') return entry.summary_zh_cn;
  if (language === 'zh-TW') return entry.summary_zh_tw;
  return entry.summary_en;
}

export function AboutSection({ language }: { language: Language }) {
  const [references, setReferences] = useState<ReferenceEntry[]>(
    getFallbackReferences
  );
  const [loadedFromDatabase, setLoadedFromDatabase] = useState(false);
  const [referenceLoading, setReferenceLoading] = useState(Boolean(supabase));
  const [databaseError, setDatabaseError] = useState<string | null>(null);
  const copy = COPY[language];
  const topics = [
    { title: copy.purposeTitle, body: copy.purpose },
    { title: copy.methodTitle, body: copy.method },
    { title: copy.workflowTitle, body: copy.workflow },
    { title: copy.platformTitle, body: copy.platform },
    { title: copy.technologyTitle, body: copy.technology },
    { title: copy.privacyTitle, body: copy.privacy },
  ];

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;
    void (async () => {
      try {
        const { data, error } = await supabase
          .from('reference_content')
          .select(
            'id, category, position, title_en, title_zh_cn, title_zh_tw, summary_en, summary_zh_cn, summary_zh_tw'
          )
          .order('category')
          .order('position');
        if (cancelled) return;
        setReferenceLoading(false);
        if (error) {
          setDatabaseError(error.message);
          return;
        }
        if (!data || data.length === 0) {
          setDatabaseError('The reference table is empty.');
          return;
        }
        setReferences(data);
        setLoadedFromDatabase(true);
      } catch (error) {
        if (cancelled) return;
        setReferenceLoading(false);
        setDatabaseError(
          error instanceof Error ? error.message : 'Unknown network error.'
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const principles = references.filter(
    (entry) => entry.category === 'principle'
  );
  const platforms = references.filter(
    (entry) => entry.category === 'platform'
  );

  return (
    <section className="border-t border-[#141413]/10 bg-[#F0EEE8] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77766F]">
            {copy.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[32px] leading-tight font-medium tracking-[-0.02em] text-[#141413] sm:text-[42px]">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#55544F]">
            {copy.intro}
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <article
              key={topic.title}
              className="glass-tier-card rounded-3xl bg-white/75 p-5 sm:p-6"
            >
              <span className="font-mono text-[10px] text-[#88877F]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-[15px] font-semibold text-[#24231F]">
                {topic.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-[#5C5B57]">
                {topic.body}
              </p>
            </article>
          ))}
        </div>

        <section className="mt-14 border-t border-[#141413]/10 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-serif text-[26px] font-medium text-[#141413]">
                {copy.catalogTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[#5C5B57]">
                {copy.catalogSubtitle}
              </p>
            </div>
            <p
              role={databaseError ? 'status' : undefined}
              className={`inline-flex items-center gap-2 text-[11px] ${
                databaseError
                  ? 'text-amber-800'
                  : loadedFromDatabase
                    ? 'text-emerald-800'
                    : 'text-[#77766F]'
              }`}
            >
              {referenceLoading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : loadedFromDatabase ? (
                <ShieldCheck size={14} />
              ) : (
                <Database size={14} />
              )}
              {referenceLoading
                ? copy.databaseLoading
                : databaseError
                ? `${copy.databaseIssue}${databaseError}`
                : loadedFromDatabase
                  ? copy.databaseReady
                  : copy.databaseFallback}
            </p>
          </div>

          <div className="mt-7 grid gap-8 lg:grid-cols-2">
            {[
              { title: copy.principles, entries: principles },
              { title: copy.platforms, entries: platforms },
            ].map((group) => (
              <div key={group.title}>
                <h4 className="mb-3 text-[13px] font-semibold text-[#36352F]">
                  {group.title}
                </h4>
                <div className="space-y-2">
                  {group.entries.map((entry) => (
                    <details
                      key={entry.id}
                      className="group rounded-2xl border border-[#141413]/8 bg-white/75 px-4 py-3"
                    >
                      <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-4 text-[13px] font-medium text-[#292823]">
                        <span>{localizedTitle(entry, language)}</span>
                        <span aria-hidden="true" className="text-[#77766F] group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="pb-2 pt-1 text-[12.5px] leading-relaxed text-[#5C5B57]">
                        {localizedSummary(entry, language)}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
