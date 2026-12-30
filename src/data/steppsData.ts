export type Language = 'en' | 'zh-CN' | 'zh-TW';
export type RouteId = 'overview' | 'analyzer' | 'transmuter' | 'history';
export type PlatformId = 'xhs' | 'douyin' | 'x' | 'instagram' | 'facebook';

export interface PlatformScore {
  platformId: PlatformId;
  label: string;
  score: number;
}

export interface LocalizedText {
  en: string;
  'zh-CN': string;
  'zh-TW': string;
}

export interface SteppsCardData {
  id: string;
  index: string;
  letter: string;
  image: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  mechanism: LocalizedText;
  oneLineCopy: LocalizedText;
  bentoSpan: string;
  leadingPlatform: {
    id: PlatformId;
    name: string;
    englishName: string;
    score: number;
    rationale: LocalizedText;
  };
  platformBreakdown: PlatformScore[];
  specimenHook: LocalizedText;
}

export interface PlatformDna {
  id: PlatformId;
  shortName: string;
  displayName: LocalizedText;
  englishName: string;
  rhetoricalArchetype: LocalizedText;
  dnaSummary: LocalizedText;
  dominantDrivers: LocalizedText[];
  pacing: {
    label: LocalizedText;
    score: number;
    detail: LocalizedText;
  };
  hookStyle: {
    label: LocalizedText;
    score: number;
    detail: LocalizedText;
  };
  visualDensity: {
    label: LocalizedText;
    score: number;
    detail: LocalizedText;
  };
  anatomy: {
    opening: LocalizedText;
    retention: LocalizedText;
    spreadTrigger: LocalizedText;
  };
  sampleLead: LocalizedText;
}

export const UI_COPY = {
  nav: {
    overview: { en: 'Overview', 'zh-CN': '概览', 'zh-TW': '概覽' },
    analyzer: { en: 'Analyzer', 'zh-CN': '分析器', 'zh-TW': '分析器' },
    transmuter: { en: 'Transmuter', 'zh-CN': '转译器', 'zh-TW': '轉譯器' },
    demoMode: { en: 'Demo Mode', 'zh-CN': '演示模式', 'zh-TW': '演示模式' },
    apiConnected: { en: 'API Configured', 'zh-CN': 'API 已配置', 'zh-TW': 'API 已設定' },
    modeLabelLive: { en: 'LIVE MODE', 'zh-CN': '实时模式', 'zh-TW': '即時模式' },
    modeLabelDemo: { en: 'CURATED SAMPLE MODE', 'zh-CN': '精选示例演示模式', 'zh-TW': '精選示例演示模式' },
    modeDescLive: {
      en: 'An API key is configured. Live requests are sent securely from the server.',
      'zh-CN': 'API 密钥已配置；实时请求由服务器安全发送。',
      'zh-TW': 'API 金鑰已設定；即時請求由伺服器安全傳送。',
    },
    modeDescDemo: {
      en: 'Overview showcases calibrated STEPPS benchmarks across five feeds.',
      'zh-CN': '概览页展示基于 STEPPS 理论校准的五大平台传播基准。',
      'zh-TW': '概覽頁展示基於 STEPPS 理論校準的五大平台傳播基準。',
    },
    modeDescUnavailable: {
      en: 'This GitHub Pages build has no API service URL. Preset examples are still available.',
      'zh-CN': '此 GitHub Pages 版本尚未配置 API 服务地址，仍可查看预设示例。',
      'zh-TW': '此 GitHub Pages 版本尚未設定 API 服務網址，仍可查看預設範例。',
    },
    switchToDemo: { en: 'Switch to Demo Mode', 'zh-CN': '切换至演示模式', 'zh-TW': '切換至演示模式' },
    switchToApi: { en: 'Switch to Live Mode', 'zh-CN': '切换至实时模式', 'zh-TW': '切換至即時模式' },
  },
  hero: {
    headline: {
      en: 'Decode Why Content Spreads. Rewrite for Any Feed.',
      'zh-CN': '解码内容为何疯传，为任意信息流重写。',
      'zh-TW': '解碼內容為何瘋傳，為任意資訊流重寫。',
    },
    subtitle: {
      en: 'Analyze six core sharing drivers and adapt one thesis natively for five social platforms.',
      'zh-CN': '拆解六大社交传播动因，将同一核心观点改写为五大平台原生文案风格。',
      'zh-TW': '拆解六大社交傳播動因，將同一核心觀點改寫為五大平台原生文案風格。',
    },
    launchAnalyzer: { en: 'Analyze a message', 'zh-CN': '分析一段文案', 'zh-TW': '分析一段文案' },
    openTransmuter: { en: 'Adapt for a platform', 'zh-CN': '改写为平台风格', 'zh-TW': '改寫為平台風格' },
    figTitle: { en: 'One idea, five feeds', 'zh-CN': '一个观点，适配五个平台', 'zh-TW': '一個觀點，適配五個平台' },
    figCaption: {
      en: 'The same message, shaped to feel native in each feed.',
      'zh-CN': '同一条信息，根据不同平台的表达习惯调整。',
      'zh-TW': '同一則訊息，依照不同平台的表達習慣調整。',
    },
  },
  matrix: {
    heading: {
      en: 'Six Drivers of Sharing',
      'zh-CN': 'STEPPS 六大传播原则',
      'zh-TW': 'STEPPS 六大傳播原則',
    },
    subtitle: {
      en: 'Choose a principle to see the platform it fits best and why.',
      'zh-CN': '选择一项原则，查看最适配的平台及原因。',
      'zh-TW': '選擇一項原則，查看最適配的平台及原因。',
    },
    peakFit: { en: 'Best fit', 'zh-CN': '最适配', 'zh-TW': '最適配' },
    inspectHint: { en: 'View platform fit', 'zh-CN': '查看平台适配', 'zh-TW': '查看平台適配' },
    scoreLabel: { en: 'Resonance', 'zh-CN': '适配指数', 'zh-TW': '適配指數' },
  },
  spectrum: {
    heading: {
      en: 'How Each Platform Speaks',
      'zh-CN': '五大平台的表达方式',
      'zh-TW': '五大平台的表達方式',
    },
    subtitle: {
      en: 'Select a platform to compare its opening, pacing, and copy structure.',
      'zh-CN': '选择平台，了解它的开头、节奏与文案结构。',
      'zh-TW': '選擇平台，了解它的開頭、節奏與文案結構。',
    },
    choosePlatform: {
      en: 'Choose a platform',
      'zh-CN': '选择平台',
      'zh-TW': '選擇平台',
    },
    pacing: { en: 'Pacing', 'zh-CN': '阅读节奏', 'zh-TW': '閱讀節奏' },
    hookStyle: { en: 'Hook Style', 'zh-CN': '开头写法', 'zh-TW': '開頭寫法' },
    visualDensity: { en: 'Visual Density', 'zh-CN': '图文比例', 'zh-TW': '圖文比例' },
    transmuteFor: { en: 'Adapt copy for', 'zh-CN': '生成适配文案', 'zh-TW': '生成適配文案' },
    cadenceTitle: { en: 'Copy structure', 'zh-CN': '文案结构', 'zh-TW': '文案結構' },
    opening: { en: 'Opening', 'zh-CN': '开头写法', 'zh-TW': '開頭寫法' },
    retention: { en: 'Body', 'zh-CN': '正文展开', 'zh-TW': '正文展開' },
    trigger: { en: 'Share prompt', 'zh-CN': '互动引导', 'zh-TW': '互動引導' },
    snapshot: {
      en: 'All-Feed DNA Snapshot',
      'zh-CN': '全平台风格速览',
      'zh-TW': '全平台風格速覽',
    },
    snapshotLegend: {
      en: 'Pacing · Hook · Density',
      'zh-CN': '节奏 · 开头 · 图文比',
      'zh-TW': '節奏 · 開頭 · 圖文比',
    },
  },
  footer: {
    copyright: { en: '© 2026 STEPPS / LAB', 'zh-CN': '© 2026 STEPPS / LAB', 'zh-TW': '© 2026 STEPPS / LAB' },
    studio: { en: 'Editorial Contagion Studio', 'zh-CN': '编辑级传播修辞实验室', 'zh-TW': '編輯級傳播修辭實驗室' },
    theoryCredit: {
      en: "Grounded in Jonah Berger's STEPPS Framework",
      'zh-CN': '理论基石：Jonah Berger STEPPS 社交传播模型',
      'zh-TW': '理論基石：Jonah Berger STEPPS 社交傳播模型',
    },
  },
  placeholder: {
    returnOverview: { en: 'Return to Overview', 'zh-CN': '返回概览首页', 'zh-TW': '返回概覽首頁' },
    analyzer: {
      kicker: { en: 'Diagnostic Workspace · Coming Next', 'zh-CN': '诊断工作台 · 即将上线', 'zh-TW': '診斷工作台 · 即將上線' },
      title: { en: 'Contagion Copy Analyzer', 'zh-CN': 'STEPPS 传播诊断分析器', 'zh-TW': 'STEPPS 傳播診斷分析器' },
      description: {
        en: 'Score any draft copy across all six STEPPS drivers with line-level friction diagnostics.',
        'zh-CN': '逐句诊断任意草稿在六大 STEPPS 传播动因中的得分与流失摩擦点。',
        'zh-TW': '逐句診斷任意草稿在六大 STEPPS 傳播動因中的得分與流失摩擦點。',
      },
      altLabel: { en: 'Open Transmuter', 'zh-CN': '前往转译器', 'zh-TW': '前往轉譯器' },
      caps: [
        {
          index: '01',
          heading: { en: 'Six-Vector Scoring', 'zh-CN': '六维动因量化', 'zh-TW': '六維動因量化' },
          detail: {
            en: 'Pinpoints which behavioral triggers propel organic forwarding.',
            'zh-CN': '精准定位驱动自然转发的核心心理扳机。',
            'zh-TW': '精準定位驅動自然轉發的核心心理扳機。',
          },
        },
        {
          index: '02',
          heading: { en: 'Line Friction Audit', 'zh-CN': '逐行摩擦审计', 'zh-TW': '逐行摩擦審計' },
          detail: {
            en: 'Flags low-arousal phrasing and buried hooks before publishing.',
            'zh-CN': '在发布前标记低唤醒表达与被埋没的核心钩子。',
            'zh-TW': '在發布前標記低喚醒表達與被埋沒的核心鉤子。',
          },
        },
        {
          index: '03',
          heading: { en: 'Platform Fit Calibration', 'zh-CN': '平台适配校准', 'zh-TW': '平台適配校準' },
          detail: {
            en: 'Benchmarks copy against 小红书, 抖音, X, Instagram, and Facebook.',
            'zh-CN': '对标小红书、抖音、X、Instagram 与 Facebook 原生标准。',
            'zh-TW': '對標小紅書、抖音、X、Instagram 與 Facebook 原生標準。',
          },
        },
      ],
    },
    transmuter: {
      kicker: { en: 'Cross-Feed Adaptation · Coming Next', 'zh-CN': '跨平台重构 · 即将上线', 'zh-TW': '跨平台重構 · 即將上線' },
      title: { en: 'Cross-Platform Transmuter', 'zh-CN': '跨平台语态转译器', 'zh-TW': '跨平台語態轉譯器' },
      description: {
        en: 'Keep one core editorial thesis while rewriting pacing and hooks natively for five feeds.',
        'zh-CN': '保留单一核心观点，为五大社交信息流原生重塑节奏与开篇钩子。',
        'zh-TW': '保留單一核心觀點，為五大社交資訊流原生重塑節奏與開篇鉤子。',
      },
      altLabel: { en: 'Launch Analyzer', 'zh-CN': '前往分析器', 'zh-TW': '前往分析器' },
      caps: [
        {
          index: '01',
          heading: { en: 'Rhetorical DNA Translation', 'zh-CN': '语态 DNA 转译', 'zh-TW': '語態 DNA 轉譯' },
          detail: {
            en: 'Adapts one insight into 小红书 notes, 抖音 scripts, X threads, and IG carousels.',
            'zh-CN': '将同一洞察转化为小红书笔记、抖音脚本、X 串推与 IG 图文。',
            'zh-TW': '將同一洞察轉化為小紅書筆記、抖音腳本、X 串推與 IG 圖文。',
          },
        },
        {
          index: '02',
          heading: { en: 'Hook Variants & Cadence', 'zh-CN': '多维钩子变体', 'zh-TW': '多維鉤子變體' },
          detail: {
            en: 'Generates three opening frames tuned to each feed’s attention window.',
            'zh-CN': '针对不同平台注意力窗口生成三组高留存开篇帧。',
            'zh-TW': '針對不同平台注意力視窗生成三組高留存開篇幀。',
          },
        },
        {
          index: '03',
          heading: { en: 'Editorial Restraint', 'zh-CN': '克制质感护栏', 'zh-TW': '克制質感護欄' },
          detail: {
            en: 'Strips clickbait clichés so localized versions keep authentic voice.',
            'zh-CN': '过滤低质标题党套路，保留品牌独有的编辑格调。',
            'zh-TW': '過濾低質標題黨套路，保留品牌獨有的編輯格調。',
          },
        },
      ],
    },
  },
};

export const STEPPS_MATRIX: SteppsCardData[] = [
  {
    id: 'social-currency',
    index: '01',
    letter: 'S',
    image: `${import.meta.env.BASE_URL}src/assets/images/stepps_social_currency_1797494334671.jpg`,
    imageAlt: {
      en: 'Xiaohongshu insider recommendation card preview',
      'zh-CN': '小红书小众推荐文案卡片示意',
      'zh-TW': '小紅書小眾推薦文案卡片示意',
    },
    title: {
      en: 'Social Currency',
      'zh-CN': '社交货币',
      'zh-TW': '社交貨幣',
    },
    mechanism: {
      en: 'Insider info & shareable taste',
      'zh-CN': '稀缺信息与圈层认同',
      'zh-TW': '稀缺資訊與圈層認同',
    },
    oneLineCopy: {
      en: 'Readers share insights, niche picks, or facts that make them look well-informed.',
      'zh-CN': '用户愿意转发能体现自己信息灵通、眼光独到的实用发现或内行观点。',
      'zh-TW': '用戶願意轉發能體現自己資訊靈通、眼光獨到的實用發現或內行觀點。',
    },
    bentoSpan: 'lg:col-span-7',
    leadingPlatform: {
      id: 'xhs',
      name: '小红书',
      englishName: 'Xiaohongshu',
      score: 94,
      rationale: {
        en: 'Specific niche finds and first-hand reviews get saved and shared to show taste.',
        'zh-CN': '小红书适合写小众私藏与一手实测，标题点出“少数人知道”最易被收藏转发。',
        'zh-TW': '小紅書適合寫小眾私藏與一手實測，標題點出「少數人知道」最易被收藏轉發。',
      },
    },
    platformBreakdown: [
      { platformId: 'xhs', label: '小红书', score: 94 },
      { platformId: 'instagram', label: 'Instagram', score: 89 },
      { platformId: 'x', label: 'X', score: 86 },
      { platformId: 'douyin', label: '抖音', score: 74 },
      { platformId: 'facebook', label: 'Facebook', score: 62 },
    ],
    specimenHook: {
      en: '“3 quiet Taipei coffee shops local designers actually work from.”',
      'zh-CN': '“本地设计师常去的 3 家安静咖啡馆，不排队还能专心工作。”',
      'zh-TW': '「本地設計師常去的 3 家安靜咖啡館，不排隊還能專心工作。」',
    },
  },
  {
    id: 'triggers',
    index: '02',
    letter: 'T',
    image: `${import.meta.env.BASE_URL}src/assets/images/stepps_triggers_1797494334480.jpg`,
    imageAlt: {
      en: 'X daily routine cue post preview',
      'zh-CN': 'X 平台日常场景联想短推示意',
      'zh-TW': 'X 平台日常場景聯想短推示意',
    },
    title: {
      en: 'Triggers',
      'zh-CN': '诱因触发',
      'zh-TW': '誘因觸發',
    },
    mechanism: {
      en: 'Everyday scenes & memory cues',
      'zh-CN': '日常场景关联与高频联想',
      'zh-TW': '日常場景關聯與高頻聯想',
    },
    oneLineCopy: {
      en: 'Copy tied to a daily habit or specific moment gets remembered and shared more often.',
      'zh-CN': '把观点绑定到每天都会遇到的具体场景，读者遇到该场景就会想起并转发。',
      'zh-TW': '把觀點綁定到每天都會遇到的具體場景，讀者遇到該場景就會想起並轉發。',
    },
    bentoSpan: 'lg:col-span-5',
    leadingPlatform: {
      id: 'x',
      name: 'X',
      englishName: 'Twitter',
      score: 91,
      rationale: {
        en: 'Short, direct posts tied to weekday routines or trending topics get fast reposts.',
        'zh-CN': 'X 适合用一两句短话绑定周一开会、通勤等高频场景，读者看到就会直接转发。',
        'zh-TW': 'X 適合用一兩句短話綁定週一開會、通勤等高頻場景，讀者看到就會直接轉發。',
      },
    },
    platformBreakdown: [
      { platformId: 'x', label: 'X', score: 91 },
      { platformId: 'douyin', label: '抖音', score: 85 },
      { platformId: 'xhs', label: '小红书', score: 80 },
      { platformId: 'facebook', label: 'Facebook', score: 75 },
      { platformId: 'instagram', label: 'Instagram', score: 71 },
    ],
    specimenHook: {
      en: '“Every Monday meeting invite should pass one 10-second check.”',
      'zh-CN': '“周一发会议邀请前，先花 10 秒检查这 1 个问题。”',
      'zh-TW': '「週一發會議邀請前，先花 10 秒檢查這 1 個問題。」',
    },
  },
  {
    id: 'emotion',
    index: '03',
    letter: 'E',
    image: `${import.meta.env.BASE_URL}src/assets/images/stepps_emotion_1797494335266.jpg`,
    imageAlt: {
      en: 'Douyin short-video emotion peak curve preview',
      'zh-CN': '抖音前两秒强情绪钩子曲线示意',
      'zh-TW': '抖音前兩秒強情緒鉤子曲線示意',
    },
    title: {
      en: 'Emotion',
      'zh-CN': '情绪唤醒',
      'zh-TW': '情緒喚醒',
    },
    mechanism: {
      en: 'Surprise, urgency, or strong feeling',
      'zh-CN': '惊喜、共鸣或紧迫感驱动',
      'zh-TW': '驚喜、共鳴或緊迫感驅動',
    },
    oneLineCopy: {
      en: 'Strong feelings like surprise or urgency drive far more shares than flat facts.',
      'zh-CN': '能引起惊讶、爽感或强烈共鸣的表达，比平铺直叙的介绍更容易让人转发。',
      'zh-TW': '能引起驚訝、爽感或強烈共鳴的表達，比平鋪直敘的介紹更容易讓人轉發。',
    },
    bentoSpan: 'lg:col-span-5',
    leadingPlatform: {
      id: 'douyin',
      name: '抖音',
      englishName: 'Douyin',
      score: 96,
      rationale: {
        en: 'Opening within 2 seconds with a sharp contrast or surprise drives likes and shares.',
        'zh-CN': '抖音前 2 秒直接放反差结果或意外对比，口语直白，最容易触发点赞和转发。',
        'zh-TW': '抖音前 2 秒直接放反差結果或意外對比，口語直白，最容易觸發按讚和轉發。',
      },
    },
    platformBreakdown: [
      { platformId: 'douyin', label: '抖音', score: 96 },
      { platformId: 'facebook', label: 'Facebook', score: 84 },
      { platformId: 'x', label: 'X', score: 83 },
      { platformId: 'instagram', label: 'Instagram', score: 78 },
      { platformId: 'xhs', label: '小红书', score: 76 },
    ],
    specimenHook: {
      en: '“Watch a bookbinder repair a 1924 damaged edition in 40 seconds.”',
      'zh-CN': '“老师傅用 40 秒修复一本百年前的破损老书，前后对比太震撼。”',
      'zh-TW': '「老師傅用 40 秒修復一本百年前的破損老書，前後對比太震撼。」',
    },
  },
  {
    id: 'public',
    index: '04',
    letter: 'P',
    image: `${import.meta.env.BASE_URL}src/assets/images/stepps_public_1797494335395.jpg`,
    imageAlt: {
      en: 'Instagram reusable carousel format preview',
      'zh-CN': 'Instagram 可模仿图卡排版版式示意',
      'zh-TW': 'Instagram 可模仿圖卡排版版式示意',
    },
    title: {
      en: 'Public',
      'zh-CN': '公开可见',
      'zh-TW': '公開可見',
    },
    mechanism: {
      en: 'Clear format easy to imitate',
      'zh-CN': '高辨识度版式与可模仿写法',
      'zh-TW': '高辨識度版式與可模仿寫法',
    },
    oneLineCopy: {
      en: 'When a post format or catchphrase is easy to spot, other users copy and spread it.',
      'zh-CN': '标题结构或图片版式越直观好抄，越容易让其他用户跟着套用并形成跟风传播。',
      'zh-TW': '標題結構或圖片版式越直觀好抄，越容易讓其他用戶跟著套用並形成跟風傳播。',
    },
    bentoSpan: 'lg:col-span-7',
    leadingPlatform: {
      id: 'instagram',
      name: 'Instagram',
      englishName: 'Instagram',
      score: 93,
      rationale: {
        en: 'Consistent carousel layouts and short cover titles make formats easy to repost and imitate.',
        'zh-CN': 'Instagram 强调统一的图卡版式和极简封面标题，别人看到很容易模仿发同款或转发。',
        'zh-TW': 'Instagram 強調統一的圖卡版式與極簡封面標題，別人看到很容易模仿發同款或轉發。',
      },
    },
    platformBreakdown: [
      { platformId: 'instagram', label: 'Instagram', score: 93 },
      { platformId: 'douyin', label: '抖音', score: 90 },
      { platformId: 'xhs', label: '小红书', score: 87 },
      { platformId: 'x', label: 'X', score: 76 },
      { platformId: 'facebook', label: 'Facebook', score: 69 },
    ],
    specimenHook: {
      en: '“4-slide clean checklist format reused by 1,400+ design accounts.”',
      'zh-CN': '“已被 1,400+ 设计账号套用的 4 页清单图卡排版格式。”',
      'zh-TW': '「已被 1,400+ 設計帳號套用的 4 頁清單圖卡排版格式。」',
    },
  },
  {
    id: 'practical-value',
    index: '05',
    letter: 'P',
    image: `${import.meta.env.BASE_URL}src/assets/images/stepps_practical_value_1797494334954.jpg`,
    imageAlt: {
      en: 'Xiaohongshu structured parameter checklist preview',
      'zh-CN': '小红书结构化参数清单卡片示意',
      'zh-TW': '小紅書結構化參數清單卡片示意',
    },
    title: {
      en: 'Practical Value',
      'zh-CN': '实用价值',
      'zh-TW': '實用價值',
    },
    mechanism: {
      en: 'Actionable steps & clear numbers',
      'zh-CN': '明确步骤、参数与避坑清单',
      'zh-TW': '明確步驟、參數與避坑清單',
    },
    oneLineCopy: {
      en: 'Useful tips with exact numbers, steps, or comparisons get saved and sent to friends.',
      'zh-CN': '包含具体数字、操作步骤或省钱避坑建议的干货文案，读者最愿意收藏并转给朋友。',
      'zh-TW': '包含具體數字、操作步驟或省錢避坑建議的乾貨文案，讀者最願意收藏並轉給朋友。',
    },
    bentoSpan: 'lg:col-span-6',
    leadingPlatform: {
      id: 'xhs',
      name: '小红书',
      englishName: 'Xiaohongshu',
      score: 95,
      rationale: {
        en: 'Structured guides with exact specs and bullet points earn high bookmark rates and search traffic.',
        'zh-CN': '小红书分点清单和实测参数最容易拿高收藏率，还能持续带来长尾搜索流量。',
        'zh-TW': '小紅書分點清單和實測參數最容易拿高收藏率，還能持續帶來長尾搜尋流量。',
      },
    },
    platformBreakdown: [
      { platformId: 'xhs', label: '小红书', score: 95 },
      { platformId: 'x', label: 'X', score: 88 },
      { platformId: 'instagram', label: 'Instagram', score: 82 },
      { platformId: 'facebook', label: 'Facebook', score: 79 },
      { platformId: 'douyin', label: '抖音', score: 73 },
    ],
    specimenHook: {
      en: '“6 desk lighting setups tested in 12㎡—exact color temp and distance chart.”',
      'zh-CN': '“12㎡ 小房间实测 6 种桌面布光方案，附具体色温和灯距数值。”',
      'zh-TW': '「12㎡ 小房間實測 6 種桌面布光方案，附具體色溫與燈距數值。」',
    },
  },
  {
    id: 'stories',
    index: '06',
    letter: 'S',
    image: `${import.meta.env.BASE_URL}src/assets/images/stepps_stories_1797494336442.jpg`,
    imageAlt: {
      en: 'Facebook storytelling discussion post preview',
      'zh-CN': 'Facebook 真实经历长文贴示意',
      'zh-TW': 'Facebook 真實經歷長文貼示意',
    },
    title: {
      en: 'Stories',
      'zh-CN': '故事叙事',
      'zh-TW': '故事敘事',
    },
    mechanism: {
      en: 'Real cases & narrative flow',
      'zh-CN': '真实经历包装核心观点',
      'zh-TW': '真實經歷包裝核心觀點',
    },
    oneLineCopy: {
      en: 'Wrapping your takeaway inside a real story makes it easier to remember and retell.',
      'zh-CN': '用真实的人物经历和具体事件来带出观点，比干巴巴列道理更容易被记住和转述。',
      'zh-TW': '用真實的人物經歷與具體事件來帶出觀點，比乾巴巴列道理更容易被記住和轉述。',
    },
    bentoSpan: 'lg:col-span-6',
    leadingPlatform: {
      id: 'facebook',
      name: 'Facebook',
      englishName: 'Facebook',
      score: 90,
      rationale: {
        en: 'Complete multi-paragraph stories invite readers to relate, comment, and share with peers.',
        'zh-CN': 'Facebook 适合写完整的亲身经历与前因后果，真实细节更容易引发评论区讨论与分享。',
        'zh-TW': 'Facebook 適合寫完整的親身經歷與前因後果，真實細節更容易引發留言區討論與分享。',
      },
    },
    platformBreakdown: [
      { platformId: 'facebook', label: 'Facebook', score: 90 },
      { platformId: 'douyin', label: '抖音', score: 88 },
      { platformId: 'xhs', label: '小红书', score: 86 },
      { platformId: 'x', label: 'X', score: 82 },
      { platformId: 'instagram', label: 'Instagram', score: 79 },
    ],
    specimenHook: {
      en: '“How a neighborhood hardware shop survived 40 years using paper ledgers.”',
      'zh-CN': '“街角五金店坚持手写账本 40 年，反而比三家连锁店活得更久。”',
      'zh-TW': '「街角五金店堅持手寫帳本 40 年，反而比三家連鎖店活得更久。」',
    },
  },
];

export const PLATFORM_SPECTRUM: PlatformDna[] = [
  {
    id: 'xhs',
    shortName: '小红书',
    displayName: {
      en: '小红书 (Xiaohongshu)',
      'zh-CN': '小红书 (Xiaohongshu)',
      'zh-TW': '小紅書 (Xiaohongshu)',
    },
    englishName: 'Xiaohongshu',
    rhetoricalArchetype: {
      en: 'First-Person Experience + Structured Checklist',
      'zh-CN': '第一人称实测 + 分点清单体',
      'zh-TW': '第一人稱實測 + 分點清單體',
    },
    dnaSummary: {
      en: 'Conversational first-person tone, short scannable paragraphs, and practical takeaways that drive saves.',
      'zh-CN': '口语化第一人称叙述，多用短句分段和数字清单；标题直接给结果或痛点，正文重实操细节与干货总结。',
      'zh-TW': '口語化第一人稱敘述，多用短句分段和數字清單；標題直接給結果或痛點，正文重實操細節與乾貨總結。',
    },
    dominantDrivers: [
      { en: 'Practical Value', 'zh-CN': '实用价值', 'zh-TW': '實用價值' },
      { en: 'Social Currency', 'zh-CN': '社交货币', 'zh-TW': '社交貨幣' },
    ],
    pacing: {
      label: { en: 'Medium · Save-Focused', 'zh-CN': '中等偏慢 · 重收藏精读', 'zh-TW': '中等偏慢 · 重收藏精讀' },
      score: 64,
      detail: {
        en: 'Title + cover grab clicks in 3s; bullet body takes 30–45s to read',
        'zh-CN': '标题与首图 3 秒吸引点击，分点正文供 30–45 秒精读收藏',
        'zh-TW': '標題與首圖 3 秒吸引點擊，分點正文供 30–45 秒精讀收藏',
      },
    },
    hookStyle: {
      label: { en: 'Specific Result or Pain Point', 'zh-CN': '痛点直击或实测结果', 'zh-TW': '痛點直擊或實測結果' },
      score: 88,
      detail: {
        en: 'Numbers + timeframe + direct benefit in the title',
        'zh-CN': '标题常用“时间/数字 + 实测结论 + 避坑建议”，不绕弯子',
        'zh-TW': '標題常用「時間/數字 + 實測結論 + 避坑建議」，不繞彎子',
      },
    },
    visualDensity: {
      label: { en: 'High Image-Text Ratio', 'zh-CN': '图文并重 · 高信息密度', 'zh-TW': '圖文並重 · 高資訊密度' },
      score: 94,
      detail: {
        en: '3:4 cover image with text labels plus structured caption',
        'zh-CN': '3:4 竖图配大字重点提炼，正文用符号或序号分条排版',
        'zh-TW': '3:4 豎圖配大字重點提煉，正文用符號或序號分條排版',
      },
    },
    anatomy: {
      opening: {
        en: 'Headline states the exact problem, timeframe, or concrete benefit',
        'zh-CN': '标题和首句直接给出问题痛点、周期或具体收益',
        'zh-TW': '標題和首句直接給出問題痛點、週期或具體收益',
      },
      retention: {
        en: '3–5 short bullet points with steps, specs, or comparisons',
        'zh-CN': '用 3–5 条短段落罗列步骤、参数对比或避坑细节',
        'zh-TW': '用 3–5 條短段落羅列步驟、參數對比或避坑細節',
      },
      spreadTrigger: {
        en: 'Practical checklist value prompts bookmarks and comment questions',
        'zh-CN': '高实用信息量促使读者点赞收藏，并在评论区追问同款细节',
        'zh-TW': '高實用資訊量促使讀者按讚收藏，並在留言區追問同款細節',
      },
    },
    sampleLead: {
      en: '“Tested 9 desk lamps over 60 days—these 3 specs matter most for night reading.”',
      'zh-CN': '“实测 9 款台灯 60 天：深夜看书不累眼，重点只看这 3 个参数。”',
      'zh-TW': '「實測 9 款檯燈 60 天：深夜看書不累眼，重點只看這 3 個參數。」',
    },
  },
  {
    id: 'douyin',
    shortName: '抖音',
    displayName: {
      en: '抖音 (Douyin)',
      'zh-CN': '抖音 (Douyin)',
      'zh-TW': '抖音 (Douyin)',
    },
    englishName: 'Douyin',
    rhetoricalArchetype: {
      en: 'Spoken Short-Video Script + Fast Hook',
      'zh-CN': '口语化短句 + 前2秒强钩子',
      'zh-TW': '口語化短句 + 前2秒強鉤子',
    },
    dnaSummary: {
      en: 'Short spoken sentences built for voiceover. Opens with a warning or contrast and ends with a direct CTA.',
      'zh-CN': '纯口播短句，去掉书面修饰词；前两秒直接抛结论、反问或反常识画面，每 3–4 秒一个信息转折，结尾明确引导互动。',
      'zh-TW': '純口播短句，去掉書面修飾詞；前兩秒直接拋結論、反問或反常識畫面，每 3–4 秒一個資訊轉折，結尾明確引導互動。',
    },
    dominantDrivers: [
      { en: 'Emotion', 'zh-CN': '情绪唤醒', 'zh-TW': '情緒喚醒' },
      { en: 'Public', 'zh-CN': '公开可见', 'zh-TW': '公開可見' },
    ],
    pacing: {
      label: { en: 'Fast · Voiceover Beat', 'zh-CN': '极快 · 短句口播节奏', 'zh-TW': '極快 · 短句口播節奏' },
      score: 96,
      detail: {
        en: 'Hook in 0–2s, one point every 4s, ideal for 15–45s scripts',
        'zh-CN': '0–2 秒抓人，每 4 秒推进一个信息点，适合 15–45 秒口播',
        'zh-TW': '0–2 秒抓人，每 4 秒推進一個資訊點，適合 15–45 秒口播',
      },
    },
    hookStyle: {
      label: { en: 'Direct Question or Contrast', 'zh-CN': '反常识结论或直接提问', 'zh-TW': '反常識結論或直接提問' },
      score: 94,
      detail: {
        en: 'No greeting—start immediately with the most surprising contrast',
        'zh-CN': '删掉铺垫寒暄，第一句直接说最意外的结果或常见错误',
        'zh-TW': '刪掉鋪墊寒暄，第一句直接說最意外的結果或常見錯誤',
      },
    },
    visualDensity: {
      label: { en: '9:16 Video + Subtitles', 'zh-CN': '竖屏视频 + 醒目字幕', 'zh-TW': '豎屏影片 + 醒目字幕' },
      score: 89,
      detail: {
        en: 'Fast cuts with concise on-screen captions matching speech',
        'zh-CN': '画面切镜快，大号精简字幕逐句对应口播重点',
        'zh-TW': '畫面切鏡快，大號精簡字幕逐句對應口播重點',
      },
    },
    anatomy: {
      opening: {
        en: '1-sentence pattern interrupt targeting a mistake or surprise',
        'zh-CN': '首句直接否定常见认知或点出反常现象，留住前 2 秒',
        'zh-TW': '首句直接否定常見認知或點出反常現象，留住前 2 秒',
      },
      retention: {
        en: 'Fast cause-and-effect explanation in everyday spoken language',
        'zh-CN': '用大白话快速讲清原因、对比或实操演示，不堆砌术语',
        'zh-TW': '用大白話快速講清原因、對比或實操演示，不堆砌術語',
      },
      spreadTrigger: {
        en: 'Clear closing CTA asking viewers to tag a friend or save',
        'zh-CN': '结尾用明确指令引导 @ 好友、评论区站队或收藏备用',
        'zh-TW': '結尾用明確指令引導標記好友、留言討論或收藏備用',
      },
    },
    sampleLead: {
      en: '“Stop buying cold white desk lamps—this is why your eyes hurt after 20 minutes.”',
      'zh-CN': '“别再买冷白光台灯了，这就是你盯屏幕二十分钟就眼酸的原因。”',
      'zh-TW': '「別再買冷白光檯燈了，這就是你盯螢幕二十分鐘就眼酸的原因。」',
    },
  },
  {
    id: 'x',
    shortName: 'X',
    displayName: {
      en: 'X (Twitter)',
      'zh-CN': 'X (Twitter)',
      'zh-TW': 'X (Twitter)',
    },
    englishName: 'X (Twitter)',
    rhetoricalArchetype: {
      en: 'Sharp One-Line Thesis + Thread',
      'zh-CN': '精炼观点句 + 编号串推',
      'zh-TW': '精煉觀點句 + 編號串推',
    },
    dnaSummary: {
      en: 'High information density with minimal fluff. Best for crisp opinions, contrarian takes, and numbered threads.',
      'zh-CN': '极度精简、信息密度高；单条直接输出明确判断或行业结论，长内容拆成带编号的 Thread 串推，少用形容词。',
      'zh-TW': '極度精簡、資訊密度高；單條直接輸出明確判斷或行業結論，長內容拆成帶編號的 Thread 串推，少用形容詞。',
    },
    dominantDrivers: [
      { en: 'Triggers', 'zh-CN': '诱因触发', 'zh-TW': '誘因觸發' },
      { en: 'Social Currency', 'zh-CN': '社交货币', 'zh-TW': '社交貨幣' },
    ],
    pacing: {
      label: { en: 'Brisk · Scannable Stream', 'zh-CN': '紧凑 · 快速扫读', 'zh-TW': '緊湊 · 快速掃讀' },
      score: 84,
      detail: {
        en: '1–2 punchy sentences per post; 5–7 posts for a full thread',
        'zh-CN': '单条 1–2 句直接给观点，需要展开时拆为 5–7 条串推',
        'zh-TW': '單條 1–2 句直接給觀點，需要展開時拆為 5–7 條串推',
      },
    },
    hookStyle: {
      label: { en: 'Clear Thesis or Contrarian Take', 'zh-CN': '鲜明判断或反共识观点', 'zh-TW': '鮮明判斷或反共識觀點' },
      score: 92,
      detail: {
        en: 'States a clear stance under 200 chars for easy quote-tweeting',
        'zh-CN': '140–240 字内亮出明确立场，方便读者直接转发或引用评论',
        'zh-TW': '140–240 字內亮出明確立場，方便讀者直接轉發或引用評論',
      },
    },
    visualDensity: {
      label: { en: 'Text-First Minimal', 'zh-CN': '纯文字主导 · 少图低干扰', 'zh-TW': '純文字主導 · 少圖低干擾' },
      score: 38,
      detail: {
        en: 'Text carries the post; occasional chart or screenshot for proof',
        'zh-CN': '靠文字观点本身传播，仅在需要数据佐证时配图或截图',
        'zh-TW': '靠文字觀點本身傳播，僅在需要數據佐證時配圖或截圖',
      },
    },
    anatomy: {
      opening: {
        en: 'Standalone claim with zero warm-up sentences',
        'zh-CN': '首条不寒暄，用一句话把最核心的结论说透',
        'zh-TW': '首條不寒暄，用一句話把最核心的結論說透',
      },
      retention: {
        en: 'Numbered follow-up posts listing concrete reasons or examples',
        'zh-CN': '后续推文按 1/ 2/ 3/ 给出具体论据、案例或数据对比',
        'zh-TW': '後續推文按 1/ 2/ 3/ 給出具體論據、案例或數據對比',
      },
      spreadTrigger: {
        en: 'Quotable framing that readers repost to signal their stance',
        'zh-CN': '观点明确好引用，读者转发即可表达认同或补充看法',
        'zh-TW': '觀點明確好引用，讀者轉發即可表達認同或補充看法',
      },
    },
    sampleLead: {
      en: '“Most copy fails not from weak hooks, but because the core insight isn’t worth repeating.”',
      'zh-CN': '“大多数文案不火，不是因为开头不够抓人，而是核心观点本身不值得被转述。”',
      'zh-TW': '「大多數文案不火，不是因為開頭不夠抓人，而是核心觀點本身不值得被轉述。」',
    },
  },
  {
    id: 'instagram',
    shortName: 'Instagram',
    displayName: {
      en: 'Instagram',
      'zh-CN': 'Instagram',
      'zh-TW': 'Instagram',
    },
    englishName: 'Instagram',
    rhetoricalArchetype: {
      en: 'Slide-Card Headlines + Short Caption',
      'zh-CN': '图卡大字短句 + 精简配文',
      'zh-TW': '圖卡大字短句 + 精簡配文',
    },
    dnaSummary: {
      en: 'Visual-first format where copy stays brief: one concise point per carousel slide and a 1–3 line caption below.',
      'zh-CN': '视觉优先、文字克制；核心观点直接写在多页图卡上（每页只放一句话），下方配文通常控制在 1–3 句以内。',
      'zh-TW': '視覺優先、文字克制；核心觀點直接寫在多頁圖卡上（每頁只放一句話），下方配文通常控制在 1–3 句以內。',
    },
    dominantDrivers: [
      { en: 'Public', 'zh-CN': '公开可见', 'zh-TW': '公開可見' },
      { en: 'Social Currency', 'zh-CN': '社交货币', 'zh-TW': '社交貨幣' },
    ],
    pacing: {
      label: { en: 'Moderate · Slide-by-Slide', 'zh-CN': '适中 · 滑动翻页阅读', 'zh-TW': '適中 · 滑動翻頁閱讀' },
      score: 72,
      detail: {
        en: 'Slide 1 stops the scroll; 5–8 short slides deliver the takeaway',
        'zh-CN': '第 1 页用短句停住手指，后面 5–8 页滑动逐条看完',
        'zh-TW': '第 1 頁用短句停住手指，後面 5–8 頁滑動逐條看完',
      },
    },
    hookStyle: {
      label: { en: 'Short Bold Slide Title', 'zh-CN': '图卡短句标题', 'zh-TW': '圖卡短句標題' },
      score: 85,
      detail: {
        en: 'Under 8 words on the cover image summarizing the core point',
        'zh-CN': '首图文字控制在 10 字以内，直接给出主题或强共鸣判断',
        'zh-TW': '首圖文字控制在 10 字以內，直接給出主題或強共鳴判斷',
      },
    },
    visualDensity: {
      label: { en: 'High Visual Priority', 'zh-CN': '强视觉主导 · 少字留白', 'zh-TW': '強視覺主導 · 少字留白' },
      score: 91,
      detail: {
        en: '4:5 imagery carries the post; caption stays concise',
        'zh-CN': '4:5 图片排版决定点击率，文字只保留必要重点',
        'zh-TW': '4:5 圖片排版決定點擊率，文字只保留必要重點',
      },
    },
    anatomy: {
      opening: {
        en: 'Short, readable title on Slide 01 paired with clean imagery',
        'zh-CN': '第 1 页图卡给出极简核心标题，画面干净统一',
        'zh-TW': '第 1 頁圖卡給出極簡核心標題，畫面乾淨統一',
      },
      retention: {
        en: '1 concise point per slide so readers swipe all the way through',
        'zh-CN': '每页图卡只写一个要点，降低阅读负担，提高滑完率',
        'zh-TW': '每頁圖卡只寫一個要點，降低閱讀負擔，提高滑完率',
      },
      spreadTrigger: {
        en: 'Useful or relatable final slide built for DM and Story shares',
        'zh-CN': '实用清单或共鸣结论促使读者私信发给好友或转发到快拍',
        'zh-TW': '實用清單或共鳴結論促使讀者私訊發給好友或轉發到限動',
      },
    },
    sampleLead: {
      en: '“Slide 01: Three small desk changes that cut daily eye fatigue.”',
      'zh-CN': '“首图文案：三个能明显减少加班疲劳感的桌面小改动。”',
      'zh-TW': '「首圖文案：三個能明顯減少加班疲勞感的桌面小改動。」',
    },
  },
  {
    id: 'facebook',
    shortName: 'Facebook',
    displayName: {
      en: 'Facebook',
      'zh-CN': 'Facebook',
      'zh-TW': 'Facebook',
    },
    englishName: 'Facebook',
    rhetoricalArchetype: {
      en: 'Conversational Story + Discussion Prompt',
      'zh-CN': '完整叙事段落 + 互动提问',
      'zh-TW': '完整敘事段落 + 互動提問',
    },
    dnaSummary: {
      en: 'Friendly, readable paragraphs suited for real stories, practical context, and open questions that drive comments.',
      'zh-CN': '语气自然平实，适合写完整的前因后果、日常经历或经验复盘；段落舒展好读，文末常用开放提问引导评论。',
      'zh-TW': '語氣自然平實，適合寫完整的前因後果、日常經歷或經驗復盤；段落舒展好讀，文末常用開放提問引導留言。',
    },
    dominantDrivers: [
      { en: 'Stories', 'zh-CN': '故事叙事', 'zh-TW': '故事敘事' },
      { en: 'Emotion', 'zh-CN': '情绪唤醒', 'zh-TW': '情緒喚醒' },
    ],
    pacing: {
      label: { en: 'Relaxed · Paragraph Flow', 'zh-CN': '舒缓 · 完整段落阅读', 'zh-TW': '舒緩 · 完整段落閱讀' },
      score: 52,
      detail: {
        en: 'Complete sentences and multi-paragraph context without rushed cuts',
        'zh-CN': '允许完整交代背景、过程与结果，阅读节奏相对从容',
        'zh-TW': '允許完整交代背景、過程與結果，閱讀節奏相對從容',
      },
    },
    hookStyle: {
      label: { en: 'Relatable Everyday Opening', 'zh-CN': '日常真实场景切入', 'zh-TW': '日常真實場景切入' },
      score: 78,
      detail: {
        en: 'Starts with a familiar work, family, or community situation',
        'zh-CN': '从工作、家庭或社群常见的真实困扰开场，不硬凹金句',
        'zh-TW': '從工作、家庭或社群常見的真實困擾開場，不硬凹金句',
      },
    },
    visualDensity: {
      label: { en: 'Balanced Text & Media', 'zh-CN': '文字与配图均衡', 'zh-TW': '文字與配圖均衡' },
      score: 58,
      detail: {
        en: 'Readable text post paired with 1 authentic photo or link card',
        'zh-CN': '正文段落搭配 1 张真实照片或文章链接卡片，信息直观',
        'zh-TW': '正文段落搭配 1 張真實照片或文章連結卡片，資訊直觀',
      },
    },
    anatomy: {
      opening: {
        en: '2-sentence opening introducing the real situation or problem',
        'zh-CN': '开头一两句交代真实背景或遇到的具体问题，拉近距离',
        'zh-TW': '開頭一兩句交代真實背景或遇到的具體問題，拉近距離',
      },
      retention: {
        en: 'Clear middle section explaining what changed and the outcome',
        'zh-CN': '中段平实讲清解决过程与实际变化，有细节有真实感',
        'zh-TW': '中段平實講清解決過程與實際變化，有細節有真實感',
      },
      spreadTrigger: {
        en: 'Ending question inviting readers to share their experience below',
        'zh-CN': '结尾提出具体问题邀请评论区交流各自经历，靠互动推高曝光',
        'zh-TW': '結尾提出具體問題邀請留言區交流各自經歷，靠互動推高曝光',
      },
    },
    sampleLead: {
      en: '“We tested a no-chat rule in our 6-person team for 6 months. Here is what actually changed.”',
      'zh-CN': '“我们 6 人团队试着停用工作群聊半年，这是实际发生的变化。”',
      'zh-TW': '「我們 6 人團隊試著停用工作群聊半年，這是實際發生的變化。」',
    },
  },
];
