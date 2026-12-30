import type { Language, LocalizedText, PlatformId } from './steppsData';

export type SteppsVectorId =
  | 'social-currency'
  | 'triggers'
  | 'emotion'
  | 'public'
  | 'practical-value'
  | 'stories';

export interface SteppsAxisScore {
  id: SteppsVectorId;
  score: number;
  diagnosis: string;
}

export interface LineHighlight {
  excerpt: string;
  type: 'strength' | 'friction';
  vector: string;
  note: string;
  suggestion: string;
}

export interface AnalyzeResult {
  overallScore: number;
  verdict: string;
  bestFitPlatform: PlatformId;
  rewrittenHook: string;
  scores: SteppsAxisScore[];
  highlights: LineHighlight[];
}

export interface TransmuteResult {
  xhs: {
    title: string;
    body: string;
    tags: string[];
    steppsDriver: string;
    projectedScore: number;
    hookNote: string;
  };
  douyin: {
    hook0_2s: string;
    scriptBody: string;
    cta: string;
    steppsDriver: string;
    projectedScore: number;
    hookNote: string;
  };
  x: {
    leadPost: string;
    threadFollowUp: string;
    steppsDriver: string;
    projectedScore: number;
    hookNote: string;
  };
  instagram: {
    slide1Cover: string;
    caption: string;
    hashtags: string[];
    steppsDriver: string;
    projectedScore: number;
    hookNote: string;
  };
  facebook: {
    headline: string;
    storyBody: string;
    discussionPrompt: string;
    steppsDriver: string;
    projectedScore: number;
    hookNote: string;
  };
}

export interface DemoPreset {
  id: string;
  label: LocalizedText;
  category: LocalizedText;
  draft: LocalizedText;
  analyze: Record<Language, AnalyzeResult>;
  transmute: Record<Language, TransmuteResult>;
}

export const WORKSPACE_COPY = {
  analyzer: {
    kicker: {
      en: 'Diagnostic Workspace · Six-Vector Contagion Audit',
      'zh-CN': '诊断工作台 · 六维传播动因审计',
      'zh-TW': '診斷工作台 · 六維傳播動因審計',
    },
    title: {
      en: 'Contagion Copy Analyzer',
      'zh-CN': 'STEPPS 传播文案分析器',
      'zh-TW': 'STEPPS 傳播文案分析器',
    },
    subtitle: {
      en: 'Score any draft across six sharing drivers and isolate sentence-level friction.',
      'zh-CN': '评估任意草稿在六大传播动因上的表现，精确定位逐句传播摩擦。',
      'zh-TW': '評估任意草稿在六大傳播動因上的表現，精確定位逐句傳播摩擦。',
    },
    presetsLabel: {
      en: 'Sample Draft',
      'zh-CN': '精选示例草稿',
      'zh-TW': '精選示例草稿',
    },
    targetLabel: {
      en: 'Calibration Target',
      'zh-CN': '目标平台校准',
      'zh-TW': '目標平台校準',
    },
    allFeeds: {
      en: 'All Feeds',
      'zh-CN': '全平台基准',
      'zh-TW': '全平台基準',
    },
    inputPlaceholder: {
      en: 'Paste your social draft, product announcement, or hook here...',
      'zh-CN': '在此粘贴你的社交文案草稿、产品发布语或开篇钩子...',
      'zh-TW': '在此貼上你的社交文案草稿、產品發布語或開篇鉤子...',
    },
    analyzeBtn: {
      en: 'Analyze Contagion DNA',
      'zh-CN': '解析传播 DNA',
      'zh-TW': '解析傳播 DNA',
    },
    analyzingBtn: {
      en: 'Auditing Vectors...',
      'zh-CN': '正在解析六维动因...',
      'zh-TW': '正在解析六維動因...',
    },
    demoBanner: {
      en: 'Demo mode displays sample results. Switch to live mode to analyze your own text.',
      'zh-CN': '演示模式展示示例结果；切换至实时模式可分析自定义文案。',
      'zh-TW': '演示模式展示範例結果；切換至即時模式可分析自訂文案。',
    },
    pagesDemoBanner: {
      en: 'GitHub Pages demo build. Configure a live API service to analyze custom text.',
      'zh-CN': '当前是 GitHub Pages 演示版；配置实时 API 服务后即可分析自定义文案。',
      'zh-TW': '目前是 GitHub Pages 演示版；設定即時 API 服務後即可分析自訂文案。',
    },
    apiUnavailableMessage: {
      en: 'Live analysis is unavailable because this GitHub Pages build has no API service URL.',
      'zh-CN': '此 GitHub Pages 版本未配置 API 服务地址，暂时无法分析自定义文案。',
      'zh-TW': '此 GitHub Pages 版本未設定 API 服務網址，暫時無法分析自訂文案。',
    },
    switchLiveBtn: {
      en: 'Use API Connected',
      'zh-CN': '切换至实时 API',
      'zh-TW': '切換至即時 API',
    },
    switchDemoBtn: {
      en: 'Switch to Demo Mode',
      'zh-CN': '切换至演示模式',
      'zh-TW': '切換至演示模式',
    },
    overallScore: {
      en: 'Contagion Score',
      'zh-CN': '综合传播指数',
      'zh-TW': '綜合傳播指數',
    },
    peakFit: {
      en: 'Peak Feed Fit',
      'zh-CN': '最佳适配平台',
      'zh-TW': '最佳適配平台',
    },
    upgradedHook: {
      en: 'Upgraded Opening Hook',
      'zh-CN': '强化版开篇钩子',
      'zh-TW': '強化版開篇鉤子',
    },
    sixAxisTitle: {
      en: 'Six-Axis STEPPS Breakdown',
      'zh-CN': 'STEPPS 六维传播雷达与诊断',
      'zh-TW': 'STEPPS 六維傳播雷達與診斷',
    },
    highlightsTitle: {
      en: 'Line-by-Line Friction & Strength Audit',
      'zh-CN': '逐句亮点与摩擦审计',
      'zh-TW': '逐句亮點與摩擦審計',
    },
    annotatedDraft: {
      en: 'Annotated Copy',
      'zh-CN': '标注文本视图',
      'zh-TW': '標註文本視圖',
    },
    strengthTag: { en: 'Strength', 'zh-CN': '传播亮点', 'zh-TW': '傳播亮點' },
    frictionTag: { en: 'Friction', 'zh-CN': '流失摩擦', 'zh-TW': '流失摩擦' },
    rewriteTip: { en: 'Rewrite Tip', 'zh-CN': '改写建议', 'zh-TW': '改寫建議' },
    sendToTransmuter: {
      en: 'Transmute This Draft',
      'zh-CN': '将此草稿送入转译器',
      'zh-TW': '將此草稿送入轉譯器',
    },
    copyText: { en: 'Copy', 'zh-CN': '复制', 'zh-TW': '複製' },
    copiedText: { en: 'Copied', 'zh-CN': '已复制', 'zh-TW': '已複製' },
  },
  transmuter: {
    kicker: {
      en: 'Adaptation Studio · Simultaneous Five-Feed Synthesis',
      'zh-CN': '跨平台重构工坊 · 五大信息流同步转译',
      'zh-TW': '跨平台重構工坊 · 五大資訊流同步轉譯',
    },
    title: {
      en: 'Cross-Platform Transmuter',
      'zh-CN': '跨平台语态转译器',
      'zh-TW': '跨平台語態轉譯器',
    },
    subtitle: {
      en: 'Preserve one core thesis while adapting pacing, hooks, and structure natively for five feeds.',
      'zh-CN': '保留单一核心洞察，同步生成适配五大社交平台原生语态的高传播版本。',
      'zh-TW': '保留單一核心洞察，同步生成適配五大社交平台原生語態的高傳播版本。',
    },
    toneLabel: { en: 'Register', 'zh-CN': '修辞语气', 'zh-TW': '修辭語氣' },
    tones: [
      { id: 'editorial', label: { en: 'Editorial', 'zh-CN': '编辑质感', 'zh-TW': '編輯質感' } },
      { id: 'punchy', label: { en: 'Punchy', 'zh-CN': '锐利短促', 'zh-TW': '銳利短促' } },
      { id: 'narrative', label: { en: 'Warm Story', 'zh-CN': '温润叙事', 'zh-TW': '溫潤敘事' } },
    ],
    transmuteBtn: {
      en: 'Transmute Across 5 Feeds',
      'zh-CN': '一键转译五大平台',
      'zh-TW': '一鍵轉譯五大平台',
    },
    transmutingBtn: {
      en: 'Synthesizing Feeds...',
      'zh-CN': '正在重构五端语态...',
      'zh-TW': '正在重構五端語態...',
    },
    demoBanner: {
      en: 'Demo mode displays five-platform examples. Switch to live mode to rewrite your own text.',
      'zh-CN': '演示模式展示五平台示例；切换至实时模式可转译自定义文案。',
      'zh-TW': '演示模式展示五平台範例；切換至即時模式可轉譯自訂文案。',
    },
    hookLabel: { en: '0–1.8s Hook', 'zh-CN': '0–1.8秒钩子', 'zh-TW': '0–1.8秒鉤子' },
    coverLabel: { en: 'Slide 01 Cover', 'zh-CN': '首图封面文案', 'zh-TW': '首圖封面文案' },
    promptLabel: { en: 'Discussion Prompt', 'zh-CN': '互动提问', 'zh-TW': '互動提問' },
    anatomyLabel: { en: 'Why It Spreads', 'zh-CN': '传播机制注解', 'zh-TW': '傳播機制註解' },
  },
};

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'desk-lamp',
    label: {
      en: '01 · Brass Desk Lamp',
      'zh-CN': '01 · 黄铜护眼台灯',
      'zh-TW': '01 · 黃銅護眼檯燈',
    },
    category: {
      en: 'Hardware Product',
      'zh-CN': '工业设计单品',
      'zh-TW': '工業設計單品',
    },
    draft: {
      en: 'We are excited to launch our new minimalist matte-brass desk lamp. It features warm 2700K LED optics designed for late-night reading without blue glare, precision machined aluminum joints, and a clean footprint that fits any studio desk.',
      'zh-CN': '我们很高兴推出全新的极简哑光黄铜台灯。它采用 2700K 暖光光学系统，专为深夜阅读打造无蓝光眩光体验，配备精密 CNC 铝材关节与小巧底座，轻松融入任意工作室桌面。',
      'zh-TW': '我們很高興推出全新的極簡霧面黃銅檯燈。它採用 2700K 暖光光學系統，專為深夜閱讀打造無藍光眩光體驗，配備精密 CNC 鋁材關節與小巧底座，輕鬆融入任意工作室桌面。',
    },
    analyze: {
      en: {
        overallScore: 68,
        verdict:
          'Strong practical specs and sensory warmth, held back by generic launch phrasing in the opening line.',
        bestFitPlatform: 'xhs',
        rewrittenHook:
          'Spent 60 late nights testing 9 reading lamps under 2700K warm optics—this single brass fixture ended 11 p.m. eye strain.',
        scores: [
          {
            id: 'social-currency',
            score: 76,
            diagnosis:
              'Matte-brass aesthetic signals refined studio taste for design-conscious buyers.',
          },
          {
            id: 'triggers',
            score: 81,
            diagnosis:
              'Strong nightly cue ("late-night reading") anchors recall to a daily habit.',
          },
          {
            id: 'emotion',
            score: 54,
            diagnosis:
              'Opens with flat corporate announcement phrasing instead of sensory relief or awe.',
          },
          {
            id: 'public',
            score: 62,
            diagnosis:
              'Hardware silhouette is visually distinct, though the copy lacks an observable ritual.',
          },
          {
            id: 'practical-value',
            score: 84,
            diagnosis:
              'Concrete 2700K specification and zero-glare benefit deliver immediate utility.',
          },
          {
            id: 'stories',
            score: 51,
            diagnosis:
              'Reads like a spec sheet; adding a designer test story would lift shareability.',
          },
        ],
        highlights: [
          {
            excerpt: 'We are excited to launch our new minimalist matte-brass desk lamp.',
            type: 'friction',
            vector: 'Emotion',
            note: 'Generic press-release opener triggers instant scroll-past.',
            suggestion:
              'Lead with the 11 p.m. eye-strain problem or a 60-night optical test.',
          },
          {
            excerpt: 'warm 2700K LED optics designed for late-night reading without blue glare',
            type: 'strength',
            vector: 'Practical Value + Triggers',
            note: 'Pairs a quantifiable Kelvin spec with an unmistakable bedtime ritual cue.',
            suggestion:
              'Keep exact 2700K figure and contrast it against harsh 5000K office bulbs.',
          },
          {
            excerpt: 'clean footprint that fits any studio desk',
            type: 'friction',
            vector: 'Public',
            note: 'Abstract "any desk" dilutes visual specificity.',
            suggestion:
              'State an exact 12cm base diameter or 12㎡ apartment corner scene.',
          },
        ],
      },
      'zh-CN': {
        overallScore: 68,
        verdict: '具备清晰的色温参数与夜间阅读场景锚点，但首句公关式发布语削弱了情绪张力。',
        bestFitPlatform: 'xhs',
        rewrittenHook: '连续 60 个深夜实测 9 盏阅读灯后，这盏 2700K 哑光黄铜台灯彻底终结了十一点后的视疲劳。',
        scores: [
          { id: 'social-currency', score: 76, diagnosis: '哑光黄铜与极简桌面美学具有很强的圈层品位辨识度。' },
          { id: 'triggers', score: 81, diagnosis: '“深夜阅读”绑定高频日常时刻，极易在夜晚触发回忆。' },
          { id: 'emotion', score: 54, diagnosis: '开篇使用“我们很高兴推出”，缺乏感官惊叹与痛点共鸣。' },
          { id: 'public', score: 62, diagnosis: '硬件造型具可晒性，但文案中缺少“被众人效仿的桌面仪式”。' },
          { id: 'practical-value', score: 84, diagnosis: '2700K 无蓝光参数直接给出可信的护眼实用价值。' },
          { id: 'stories', score: 51, diagnosis: '整体偏参数说明书，缺少一段研发打磨或深夜伏案故事。' },
        ],
        highlights: [
          {
            excerpt: '我们很高兴推出全新的极简哑光黄铜台灯。',
            type: 'friction',
            vector: 'Emotion',
            note: '标准品牌通稿开场，用户在信息流前 1.5 秒会直接划走。',
            suggestion: '改为以深夜台灯对比实测或具体痛点提问切入。',
          },
          {
            excerpt: '2700K 暖光光学系统，专为深夜阅读打造无蓝光眩光体验',
            type: 'strength',
            vector: 'Practical Value + Triggers',
            note: '精确色温参数叠加夜间场景锚点，天然适合收藏留存。',
            suggestion: '保留 2700K 数值，并补充与普通冷白顶灯的照度对比。',
          },
          {
            excerpt: '轻松融入任意工作室桌面',
            type: 'friction',
            vector: 'Public',
            note: '“任意桌面”过于宽泛，缺乏可被模仿的画面感。',
            suggestion: '替换为“12cm 底座仅占半张笔记本面积”的具象视觉锚。',
          },
        ],
      },
      'zh-TW': {
        overallScore: 68,
        verdict: '具備清晰的色溫參數與夜間閱讀場景錨點，但首句公關式發布語削弱了情緒張力。',
        bestFitPlatform: 'xhs',
        rewrittenHook: '連續 60 個深夜實測 9 盞閱讀燈後，這盞 2700K 霧面黃銅檯燈徹底終結了十一點後的視疲勞。',
        scores: [
          { id: 'social-currency', score: 76, diagnosis: '霧面黃銅與極簡桌面美學具有極強的圈層品味辨識度。' },
          { id: 'triggers', score: 81, diagnosis: '「深夜閱讀」綁定高頻日常時刻，極易在夜晚觸發回憶。' },
          { id: 'emotion', score: 54, diagnosis: '開篇使用「我們很高興推出」，缺乏感官驚嘆與痛點共鳴。' },
          { id: 'public', score: 62, diagnosis: '硬體造型具可曬性，但文案中缺少「被眾人效仿的桌面儀式」。' },
          { id: 'practical-value', score: 84, diagnosis: '2700K 無藍光參數直接給出可信的護眼實用價值。' },
          { id: 'stories', score: 51, diagnosis: '整體偏參數說明書，缺少一段研發打磨或深夜伏案故事。' },
        ],
        highlights: [
          {
            excerpt: '我們很高興推出全新的極簡霧面黃銅檯燈。',
            type: 'friction',
            vector: 'Emotion',
            note: '標準品牌通稿開場，使用者在資訊流前 1.5 秒會直接滑走。',
            suggestion: '改為以深夜檯燈對比實測或具體痛點提問切入。',
          },
          {
            excerpt: '2700K 暖光光學系統，專為深夜閱讀打造無藍光眩光體驗',
            type: 'strength',
            vector: 'Practical Value + Triggers',
            note: '精確色溫參數疊加夜間場景錨點，天然適合收藏留存。',
            suggestion: '保留 2700K 數值，並補充與普通冷白頂燈的照度對比。',
          },
          {
            excerpt: '輕鬆融入任意工作室桌面',
            type: 'friction',
            vector: 'Public',
            note: '「任意桌面」過於寬泛，缺乏可被模仿的畫面感。',
            suggestion: '替換為「12cm 底座僅佔半張筆記本面積」的具象視覺錨。',
          },
        ],
      },
    },
    transmute: {
      en: {
        xhs: {
          title: '60 late nights testing 9 lamps—why 2700K brass won',
          body: '• Cut blue glare at 11 p.m. with calibrated 2700K optics\n• 12cm matte-brass base frees up small studio desks\n• Silent machined aluminum hinge holds any reading angle',
          tags: ['#DeskSetup', '#QuietLighting', '#StudioTools'],
          steppsDriver: 'Practical Value + Social Currency',
          projectedScore: 93,
          hookNote: 'Pairs a lived 60-night benchmark with tactile desk taste.',
        },
        douyin: {
          hook0_2s: 'Turn off your overhead light at 11 p.m. and watch this shadow test.',
          scriptBody: 'Harsh 5000K bulbs spike eye fatigue in 20 minutes. This solid-brass 2700K lens throws warm paper-grade light across your desk with zero screen glare.',
          cta: 'Save this lighting spec before redoing your desk.',
          steppsDriver: 'Emotion + Triggers',
          projectedScore: 91,
          hookNote: 'Immediate dark-to-warm contrast grabs attention within 1.8s.',
        },
        x: {
          leadPost: 'Most late-night eye strain isn’t your screen—it’s 5000K overhead glare fighting your eyes after 10 p.m.',
          threadFollowUp: 'We machined a 2700K matte-brass desk lamp tuned strictly for dark-room reading contrast. Zero plastic, silent aluminum joints.',
          steppsDriver: 'Triggers + Practical Value',
          projectedScore: 89,
          hookNote: 'Contrarian lighting insight invites quote-tweets from builders.',
        },
        instagram: {
          slide1Cover: 'Warm 2700K light, machined in quiet brass.',
          caption: 'Designed for the hours after midnight when the studio finally goes silent.',
          hashtags: ['#IndustrialDesign', '#DeskArchitecture', '#MinimalStudio'],
          steppsDriver: 'Public + Social Currency',
          projectedScore: 90,
          hookNote: 'Gallery typography + midnight mood invites Story reshares.',
        },
        facebook: {
          headline: 'Why we spent a year perfecting one reading lamp',
          storyBody: 'After years of harsh studio overhead lights giving us headaches by midnight, we prototyped a small matte-brass lamp focused on warm 2700K paper clarity.',
          discussionPrompt: 'What time of night do you do your clearest thinking?',
          steppsDriver: 'Stories + Triggers',
          projectedScore: 86,
          hookNote: 'Personal craft story invites late-night routine comments.',
        },
      },
      'zh-CN': {
        xhs: {
          title: '深夜实测 9 盏阅读灯｜为什么我只留了这盏 2700K 黄铜灯',
          body: '• 2700K 暖光截断蓝光眩光，十一点看书不刺眼\n• 12cm 哑光黄铜底座，小桌面也能留出大面积留白\n• 精密铝材阻尼关节，单手悬停零异响',
          tags: ['#桌面美学', '#护眼台灯', '#深夜阅读'],
          steppsDriver: '实用价值 + 社交货币',
          projectedScore: 93,
          hookNote: '周期实测结论搭配具体参数清单，最易触发小红书收藏。',
        },
        douyin: {
          hook0_2s: '十一点关掉客厅大灯，看这束 2700K 暖光怎么救回你的眼睛。',
          scriptBody: '普通冷白灯在暗光下反光刺眼，二十分钟就眼酸。这盏哑光黄铜台灯只照亮书页和键盘，精密阻尼一推就定住。',
          cta: '先收藏这组桌面布光参数，熬夜党用得上。',
          steppsDriver: '情绪唤醒 + 诱因触发',
          projectedScore: 91,
          hookNote: '暗场切换暖光的强视觉对比，前 1.8 秒迅速锁住完播。',
        },
        x: {
          leadPost: '深夜工作眼酸，八成不是屏幕太亮，而是头顶 5000K 冷白光在跟眼睛打架。',
          threadFollowUp: '我们用哑光黄铜与 CNC 铝材做了一盏只保留 2700K 暖光的阅读台灯：无蓝光眩光，底座小到能藏进笔记本旁。',
          steppsDriver: '诱因触发 + 实用价值',
          projectedScore: 89,
          hookNote: '反常识的护眼归因句式，极适合极客与创作者转发。',
        },
        instagram: {
          slide1Cover: '2700K 暖光与哑光黄铜的深夜秩序。',
          caption: '为午夜十二点后仍然亮着的那一平方桌面而造。',
          hashtags: ['#工业设计', '#桌面改造', '#极简工作室'],
          steppsDriver: '公开可见 + 社交货币',
          projectedScore: 90,
          hookNote: '克制的画报金句配合夜间氛围，天然契合快拍转发。',
        },
        facebook: {
          headline: '为了深夜不刺眼的那一束光，我们打磨了一整年',
          storyBody: '过去每次加班到凌晨，刺眼的顶灯总让人疲惫不堪。于是我们做了这盏小巧的哑光黄铜台灯，只保留接近纸张质感的 2700K 暖光。',
          discussionPrompt: '你一天中思维最清醒的时刻，通常在几点？',
          steppsDriver: '故事叙事 + 诱因触发',
          projectedScore: 86,
          hookNote: '以团队真实深夜痛点切入，末尾开放提问带动社群讨论。',
        },
      },
      'zh-TW': {
        xhs: {
          title: '深夜實測 9 盞閱讀燈｜為什麼我只留了這盞 2700K 黃銅燈',
          body: '• 2700K 暖光截斷藍光眩光，十一點看書不刺眼\n• 12cm 霧面黃銅底座，小桌面也能留出大面積留白\n• 精密鋁材阻尼關節，單手懸停零異音',
          tags: ['#桌面美學', '#護眼檯燈', '#深夜閱讀'],
          steppsDriver: '實用價值 + 社交貨幣',
          projectedScore: 93,
          hookNote: '週期實測結論搭配具體參數清單，最易觸發收藏轉發。',
        },
        douyin: {
          hook0_2s: '十一點關掉客廳大燈，看這束 2700K 暖光怎麼救回你的眼睛。',
          scriptBody: '普通冷白燈在暗光下反光刺眼，二十分鐘就眼酸。這盞霧面黃銅檯燈只照亮書頁和鍵盤，精密阻尼一推就定住。',
          cta: '先收藏這組桌面布光參數，熬夜族用得上。',
          steppsDriver: '情緒喚醒 + 誘因觸發',
          projectedScore: 91,
          hookNote: '暗場切換暖光的強視覺對比，前 1.8 秒迅速鎖住完播。',
        },
        x: {
          leadPost: '深夜工作眼酸，八成不是螢幕太亮，而是頭頂 5000K 冷白光在跟眼睛打架。',
          threadFollowUp: '我們用霧面黃銅與 CNC 鋁材做了一盞只保留 2700K 暖光的閱讀檯燈：無藍光眩光，底座小到能藏進筆記本旁。',
          steppsDriver: '誘因觸發 + 實用價值',
          projectedScore: 89,
          hookNote: '反常識的護眼歸因句式，極適合極客與創作者轉發。',
        },
        instagram: {
          slide1Cover: '2700K 暖光與霧面黃銅的深夜秩序。',
          caption: '為午夜十二點後仍然亮著的那一平方桌面而造。',
          hashtags: ['#工業設計', '#桌面改造', '#極簡工作室'],
          steppsDriver: '公開可見 + 社交貨幣',
          projectedScore: 90,
          hookNote: '克制的畫報金句配合夜間氛圍，天然契合限動轉發。',
        },
        facebook: {
          headline: '為了深夜不刺眼的那一束光，我們打磨了一整年',
          storyBody: '過去每次加班到凌晨，刺眼的頂燈總讓人疲憊不堪。於是我們做了這盞小巧的霧面黃銅檯燈，只保留接近紙張質感的 2700K 暖光。',
          discussionPrompt: '你一天中思維最清醒的時刻，通常在幾點？',
          steppsDriver: '故事敘事 + 誘因觸發',
          projectedScore: 86,
          hookNote: '以團隊真實深夜痛點切入，末尾開放提問帶動社群討論。',
        },
      },
    },
  },
];
