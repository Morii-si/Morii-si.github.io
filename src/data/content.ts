import { AIStop, BusinessCard, SongItem, BuiltProject, NoteItem } from '../types';

export const AI_STOPS_DATA: AIStop[] = [
  {
    id: 'xverse',
    company: '元象科技',
    companyEn: 'Xverse AI',
    role: 'AI 战略实习生',
    roleEn: 'AI Strategy Intern',
    period: 'AI Unicorn',
    category: 'Foundation Models & 3D AI',
    question: '我如何开始理解 AI 行业？',
    questionEn: 'How did I start mapping the AI landscape?',
    takeaway: '从全景视角切入：理解从算力层、算法架构到垂直应用的全栈图谱，学会站在行业终局反推当下的战略切入点。',
    takeawayEn: 'Gained a macro overview: mapping the full stack from compute infrastructure to model algorithms and vertical applications.',
    details: [
      '梳理多模态与生成式 AI 行业技术路线，输出深度行业洞察报告',
      '分析海外 AI 独角兽商业化路径与算力成本结构，推演中国 AI 生态格局',
      '协助制定早期模型应用场景的战略落地方向'
    ],
    detailsEn: [
      'Researched multimodal & generative AI tech roadmaps, producing deep industry insights.',
      'Analyzed overseas AI unicorn monetization models and compute cost structures.',
      'Assisted in formulating strategic landing directions for early-stage model applications.'
    ],
    tags: ['AI Strategy', 'Industry Mapping', 'Unicorn'],
    gradient: 'from-amber-100 to-orange-50',
    icon: 'Compass'
  },
  {
    id: 'stepfun',
    company: '阶跃星辰',
    companyEn: 'StepFun AI',
    role: 'AI 产品实习生',
    roleEn: 'AI Product Intern',
    period: 'Frontier LLM Lab',
    category: 'LLM Capabilities & Productization',
    question: '我如何理解大模型能力与产品化？',
    questionEn: 'How do I bridge model capabilities and user products?',
    takeaway: '从模型能力边界出发：不仅要看 Prompt 能做成什么，更要深刻理解 Hallucination、Context Length 与推理成本如何重塑产品交互体验。',
    takeawayEn: 'Understanding model boundaries: evaluating context window, hallucination mitigation, and inference latency to design seamless UX.',
    details: [
      '深入参与前沿大模型能力测评与场景挖掘，探寻原生 AI 交互范式',
      '设计多模态交互流程与 Prompt 调优机制，提升复杂指令下的输出稳定性',
      '搭建用户反馈闭环与评测集，推动模型能力到产品功能的快速迭代'
    ],
    detailsEn: [
      'Evaluated frontier LLM capabilities to discover native AI interaction paradigms.',
      'Designed multimodal interaction flows and prompt tuning mechanisms.',
      'Built user feedback loops and evaluation benchmarks for rapid product iteration.'
    ],
    tags: ['LLM Native UX', 'Prompt Architecture', 'Productization'],
    gradient: 'from-rose-100 to-amber-50',
    icon: 'Zap'
  },
  {
    id: 'sensetime',
    company: '商汤科技',
    companyEn: 'SenseTime AI Capital',
    role: 'AI 战投实习生',
    roleEn: 'AI Strategic Investment Intern',
    period: 'Strategic Investment',
    category: 'Investment & Valuation',
    question: '我如何从投资视角判断 AI 机会？',
    questionEn: 'How do I evaluate AI opportunities through an investor lens?',
    takeaway: '用金融与商业底座看 AI：区分“噱头”与“真正具有网络效应/工作流壁垒的 AI 资产”，寻找兼具技术壁垒与高 LTV/CAC 匹配的团队。',
    takeawayEn: 'Evaluating AI through financial logic: distinguishing novelty apps from moat-defended AI workflow assets with solid unit economics.',
    details: [
      '参与多项 AI 产业链项目的尽职调查与财务模型构建，拆解公司营收壁垒',
      '系统研究 Generative AI 基础设施与 Agent 层的估值逻辑与市场空间',
      '撰写专题投资 memo，评测应用层创业公司在客户粘性与续费率上的真实表现'
    ],
    detailsEn: [
      'Conducted due diligence and financial modeling for key AI investment targets.',
      'Researched valuation frameworks for GenAI infrastructure and Agent platforms.',
      'Authored investment memos scrutinizing SaaS retention metrics in the AI era.'
    ],
    tags: ['Strategic Investment', 'Due Diligence', 'Moat Analysis'],
    gradient: 'from-blue-100 to-slate-50',
    icon: 'TrendingUp'
  },
  {
    id: 'feishu',
    company: '字节飞书',
    companyEn: 'Feishu (ByteDance)',
    role: 'AI 产品实习生',
    roleEn: 'Enterprise AI Product Intern',
    period: 'Enterprise Productivity',
    category: 'B2B Workflows & Co-Pilot',
    question: '我如何理解 AI 与企业工作流？',
    questionEn: 'How does AI seamlessly integrate into enterprise workflows?',
    takeaway: 'B 端 AI 的精髓在于“在用户原本的生产力流程中触发”：不打破协同习惯，让 Copilot 成为隐形助推器而非多余操作。',
    takeawayEn: 'Enterprise AI design focus: contextual triggering inside daily workflows so AI acts as an invisible amplifier rather than a friction point.',
    details: [
      '参与飞书 AI 协同工具的功能设计，探寻知识库、文档与表格中的智能辅助场景',
      '优化 B 端用户的 AI 提示词引导与上下文召回体验，显著降低人机交互门槛',
      '分析企业客户在实际办公场景下的高频痛点，提升 AI 结果的实用性与可信度'
    ],
    detailsEn: [
      'Designed AI features for workspace collaboration across Docs, Knowledge base & Tables.',
      'Optimized in-context retrieval and prompt suggestions for business users.',
      'Analyzed enterprise workflow bottlenecks to improve precision and trust in AI output.'
    ],
    tags: ['B2B Enterprise', 'Feishu AI', 'Productivity'],
    gradient: 'from-emerald-100 to-teal-50',
    icon: 'Briefcase'
  },
  {
    id: 'qwen',
    company: '阿里千问',
    companyEn: 'Qwen (Alibaba)',
    role: 'AI 产品实习生',
    roleEn: 'Consumer AI Product Intern',
    period: 'Consumer AI & Ecosystem',
    category: 'Mass Consumer AI Application',
    question: '我如何参与面向真实用户的 AI 产品？',
    questionEn: 'How do I build AI for millions of everyday users?',
    takeaway: 'C 端 AI 重在“极致简洁与陪伴感”：将强大的底层千问模型能力转化为直觉化的对话、创作者工具与生活助理体验。',
    takeawayEn: 'Consumer AI focus: turning powerful Qwen foundation capabilities into intuitive, delightful, and human-centered everyday experiences.',
    details: [
      '参与通义千问 C 端核心交互功能的设计与体验调优，关注用户留存与高频对话体验',
      '探索 Agent 功能在日常生活、学习与创作场景中的趣味化落地方案',
      '通过 A/B 测试与数据埋点分析，持续优化模型响应满意度与首屏留存率'
    ],
    detailsEn: [
      'Contributed to core consumer product features for Tongyi Qwen app.',
      'Explored creative Agent tools for everyday productivity and creative writing.',
      'Analyzed user retention metrics and A/B test logs to optimize conversation satisfaction.'
    ],
    tags: ['Consumer Product', 'Tongyi Qwen', 'User Retention'],
    gradient: 'from-purple-100 to-indigo-50',
    icon: 'Sparkles'
  }
];

export const BUSINESS_CARDS_DATA: BusinessCard[] = [
  {
    id: 'money',
    title: 'How does it make money?',
    titleEn: 'How does it make money?',
    subtitle: '商业模式与 Unit Economics 拆解',
    subtitleEn: 'Unit Economics & Monetization Mechanics',
    content: '从 Token 成本到订阅 / 按需计费，计算每一笔交易的毛利边界。AI 时代产品的商业底层不再是简单的 SaaS Margin，而是 API API 成本、推理延迟与 LTV 的三角博弈。',
    contentEn: 'Analyzing margin profiles from API token costs to subscription models. AI unit economics is a tri-fold balance between inference cost, latency, and LTV.',
    frameworkPoints: [
      {
        label: 'Cost Structure',
        labelEn: 'Cost Structure',
        desc: '推理算力 (Inference) 占 COGS 比重与边际递减效应',
        descEn: 'Inference compute ratio in COGS and scaling margin effects'
      },
      {
        label: 'Pricing Mechanism',
        labelEn: 'Pricing Mechanism',
        desc: 'Seats 订阅制 vs. Consumption 按量计费 vs. Value-based 抽成',
        descEn: 'Seats-based vs. Consumption-based vs. Value-share pricing'
      },
      {
        label: 'Net Margin Horizon',
        labelEn: 'Net Margin Horizon',
        desc: '随着模型推理成本按摩尔定律下降，毛利率能否收敛至 70%+',
        descEn: 'Whether gross margin can reach 70%+ as inference cost drops'
      }
    ],
    caseStudy: '例如在 CICC 与 PE 实习期间拆解 SaaS 与 AI 应用，关注 CAC Payback Period 与 Net Dollar Retention (NDR)。',
    caseStudyEn: 'Analyzed SaaS & AI app monetization during CICC & PE internships, tracking CAC payback periods and Net Dollar Retention (NDR).'
  },
  {
    id: 'win',
    title: 'Why does it win?',
    titleEn: 'Why does it win?',
    subtitle: '竞争壁垒与网络效应',
    subtitleEn: 'Moats, Flywheels & Competitive Advantage',
    content: '单靠模型调用没有长期壁垒。真正的胜出者往往具备三者之一：极深的工作流嵌入 (Workflow Lock-in)、独家数据飞轮 (Proprietary Data Flywheel)、或强烈的用户情感与品牌复利。',
    contentEn: 'Model APIs alone create zero long-term moat. True winners possess deep workflow lock-in, proprietary data flywheels, or strong network effects.',
    frameworkPoints: [
      {
        label: 'Workflow Integration',
        labelEn: 'Workflow Integration',
        desc: '用户替换该工具的迁移成本有多高？是否已成为生产力中枢？',
        descEn: 'How high is the switching cost? Has it become the core workflow hub?'
      },
      {
        label: 'Data Feedback Loop',
        labelEn: 'Data Feedback Loop',
        desc: '用户越使用，积累的 Context 与个性化偏好是否越不可替代？',
        descEn: 'Does usage generate proprietary context and sticky preference memory?'
      },
      {
        label: 'Distribution Speed',
        labelEn: 'Distribution Speed',
        desc: '是在已有庞大渠道上加 AI，还是原生 AI 产品更快完成渠道渗透？',
        descEn: 'Incumbent distribution advantage vs. AI-native product velocity.'
      }
    ],
    caseStudy: '金融学科给予我严谨的财务框架，结合 AI 战投视角，能迅速识别“包装精美的包装壳”与“真正的商业冠军”。',
    caseStudyEn: 'Combining financial rigour with AI VC perspective to distinguish superficial wrappers from true compounding winners.'
  },
  {
    id: 'ai-impact',
    title: 'What changes when AI arrives?',
    titleEn: 'What changes when AI arrives?',
    subtitle: '技术范式转移下的产业重构',
    subtitleEn: 'Industry Restructuring in the Age of Intelligence',
    content: 'AI 改变的不仅仅是工具效率，而是重新定义了“边际生产成本”。从软件辅助人（Co-pilot）到软件直接交付结果（Agent-as-a-Service），价值分配格局正在彻底洗牌。',
    contentEn: 'AI does not just accelerate efficiency; it collapses marginal production costs. Moving from Co-pilot to Agent-as-a-Service reallocates value across industries.',
    frameworkPoints: [
      {
        label: 'Labor to Software',
        labelEn: 'Labor to Software',
        desc: '服务业与知识劳动的软件化，TAM (可寻址市场) 扩容 10 倍以上',
        descEn: 'Softwareizing service labor expands TAM by orders of magnitude'
      },
      {
        label: 'UI/UX Paradigm Shift',
        labelEn: 'UI/UX Paradigm Shift',
        desc: '从 Click/Tap 按钮图形界面演进为 Intent-Driven 意图驱动界面',
        descEn: 'Evolution from GUI click paths to Intent-Driven conversational systems'
      },
      {
        label: 'Value Redistribution',
        labelEn: 'Value Redistribution',
        desc: '价值向上游模型巨头、下游极强场景掌控力的应用双向集中',
        descEn: 'Value accrues upward to foundation models and downward to scene-controlling apps'
      }
    ],
    caseStudy: '关注从消费品、企业服务到文化娱乐行业在 AI 浪潮下的商业模式变迁。',
    caseStudyEn: 'Monitoring business model shifts across consumer products, enterprise software, and creative industries.'
  }
];

export const SONGS_DATA: SongItem[] = [
  {
    id: 'firebird',
    title: '火鸟',
    titleEn: 'Firebird (火鸟)',
    artist: 'Miriam Yeung (杨千嬅)',
    note: 'Favourite line of feeling',
    noteEn: 'Favourite line of feeling: rebuilding after every ending.',
    quote: '扫去每段旧路里的微尘，在重生中勇敢振翅。',
    quoteEn: 'Sweeping away dust from old paths, spreading wings bravely in rebirth.',
    lyrics: [
      '火鸟 留在最后 还是优雅地翱翔',
      '越过泥泞 重新盛开',
      '每一段经历 都是蜕变的勋章'
    ],
    lyricsEn: [
      'Firebird soaring gracefully till the very end',
      'Crossing mud and blooming anew',
      'Every chapter is a badge of transformation'
    ],
    albumCover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'goodbye-2',
    title: '再见二丁目',
    titleEn: 'Goodbye Nithoem (再见二丁目)',
    artist: 'Miriam Yeung (杨千嬅)',
    note: 'LATE-NIGHT REPLAY',
    noteEn: 'LATE-NIGHT REPLAY: quiet observation of urban beauty.',
    quote: '满街黄叶远山远，原来过得很快乐，只因我不想太多。',
    quoteEn: 'Yellow leaves on distant streets; true peace comes when thoughts rest gently.',
    lyrics: [
      '转街角 依然是温热的清茶',
      '把生活细小的事 慢慢品尝',
      '在静谧里 找回自己的节奏'
    ],
    lyricsEn: [
      'Turning the street corner to a warm cup of clear tea',
      'Savoring the small quiet things in life',
      'Finding your rhythm in stillness'
    ],
    albumCover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80'
  }
];

export const BUILT_PROJECTS: BuiltProject[] = [
  {
    id: 'p1',
    title: 'The Morii Edition — 个人特刊网页',
    titleEn: 'The Morii Edition — Digital Paper Portfolio',
    category: 'Editorial Web & Personal Brand',
    categoryEn: 'Editorial Web & Personal Brand',
    description: '融合复古报纸开场与灵动双语杂志设计的个人主页，展示 AI 产品历程、金融商业拆解与生活记录。',
    descriptionEn: 'A newspaper-inspired interactive personal digital edition bridging AI product journeys, finance analysis, and life memories.',
    highlights: [
      '第一幕报纸版面与动态展报效果',
      'Bilingual 全局双语实时切换支持',
      '粤语唱片机 UI 与瓷宝 (Cibao) 宠物互动'
    ],
    highlightsEn: [
      'Newspaper-style unfolding intro inspired by classic editorial design',
      'Seamless bilingual toggle with refined responsive typography',
      'Interactive Cantonese record player & Cibao dog petting micro-app'
    ],
    techStack: ['React 19', 'Tailwind CSS', 'Motion/React', 'TypeScript']
  },
  {
    id: 'p2',
    title: 'AI Native Workflow Co-Pilot Demo',
    titleEn: 'AI Native Workflow Co-Pilot Prototype',
    category: 'Product Concept & Prototype',
    categoryEn: 'Product Concept & Prototype',
    description: '面向企业知识库与复杂表格场景的原生 Copilot 交互原型，探索高频场景下的意图预测与上下文召回。',
    descriptionEn: 'Prototyping an AI Copilot embedded inside complex knowledge tables and document workflows with zero friction.',
    highlights: [
      'Context-aware contextual trigger bar',
      'Structured output auto-formatting',
      'User trust & verification feedback design'
    ],
    highlightsEn: [
      'Context-aware trigger mechanism',
      'Structured prompt output auto-formatting',
      'User feedback loop for model trust'
    ],
    techStack: ['LLM Prompts', 'React', 'Figma', 'TypeScript']
  },
  {
    id: 'p3',
    title: 'Business Models in AI Era (商业模式拆解笔记)',
    titleEn: 'Business Models in AI Era Analysis',
    category: 'Finance & Strategy Research',
    categoryEn: 'Finance & Strategy Research',
    description: '结合 SJTU 金融与中金/PE 实习经验，撰写的 AI 行业 Unit Economics 估值与网络效应研究笔记。',
    descriptionEn: 'Analytical framework dissecting compute costs, NDR, and software moats for emerging AI startups.',
    highlights: [
      'SaaS vs AI Agent Unit Economics comparison',
      'Valuation metrics for multi-modal products',
      'CAC Payback period sensitivity model'
    ],
    highlightsEn: [
      'SaaS vs AI Agent Unit Economics framework',
      'Valuation metrics for multimodal startups',
      'CAC Payback sensitivity models'
    ],
    techStack: ['Financial Modeling', 'Market Research', 'Data Visualizer']
  }
];

export const ESSAY_NOTES: NoteItem[] = [
  {
    id: 'note-1',
    title: '做大模型产品这一年，我关于“AI 原生交互”的几条思考',
    titleEn: 'Reflections on Building Native AI Interactions as a Product Manager',
    date: '2026.07',
    readTime: '4 min read',
    category: 'AI Product Philosophy',
    excerpt: '好的 AI 产品不应该逼用户学习更复杂的 Prompt，而应当像最灵巧的助攻手，在你刚刚产生意图时就默契配合。',
    excerptEn: 'Great AI products shouldn’t demand users master complex prompt engineering. They should act like an intuitive assistant standardizing workflows.',
    fullText: '在大模型产品化过程中，我们往往容易沉迷于模型性能参数（Benchmark）。然而真正的 C 端或 B 端用户，并不关心模型参数多大，他们只关心“我的这个麻烦能不能在 3 秒内搞定”。从元象、阶跃星辰到飞书和阿里千问，我体会最深的一点是：AI 原生交互的核心是降低 Cognitive Load（认知负荷）。产品经理的职责，就是把复杂抽象的 Model Capability，包装成触手可及、直觉顺畅的 Product Experience。',
    fullTextEn: 'In LLM productization, it is easy to become obsessed with benchmark metrics. However, real users only care if their problem gets solved in 3 seconds. Across my time at Xverse, StepFun, Feishu and Qwen, my biggest realization is that AI native interaction is about minimizing cognitive load. The product manager’s job is translating abstract model capabilities into effortless, delightful product experiences.'
  },
  {
    id: 'note-2',
    title: '从 SJTU 金融到 AI 战投：如何用商业透镜看一项新兴技术？',
    titleEn: 'From SJTU Finance to AI VC: Reading Technology Through a Business Lens',
    date: '2026.05',
    readTime: '6 min read',
    category: 'Business & Finance Lens',
    excerpt: '技术带来可能性，但唯有商业模式才能让技术持续演进。当推理成本下降，真正沉淀下来的是工作流壁垒与用户粘性。',
    excerptEn: 'Technology presents possibilities, but business model enables sustainability. When compute costs decay, workflow sticky moats remain.',
    fullText: '在上海交通大学学习金融的这几年，以及在中金投行、PE 和基金实习的经历，培养了我对商业模式的敏锐嗅觉。任何一轮技术革命初期，市场上都会充斥着大量的套壳应用与短期概念。但站在资本与财务的角度看，决定企业生命力的是 Unit Economics 是否健康、毛利率能否收敛、以及用户替换成本是否足够高。看懂商业，才能让我做 AI 产品时不仅考虑“怎么做出来”，更考虑“怎么活下去并成长为巨头”。',
    fullTextEn: 'My finance education at Shanghai Jiao Tong University and internships at CICC, PE, and funds trained my intuition for business fundamentals. In early technology waves, market noise is everywhere. Looking through a financial lens, long-term survival hinges on unit economics, healthy gross margins, and high switching costs. Understanding business empowers me to design products that don’t just launch, but thrive and scale.'
  },
  {
    id: 'note-3',
    title: '关于 22 岁、瓷宝与生活里那些不可替代的小确幸',
    titleEn: 'On Being 22, Cibao the Dog, and Preserving Life Outside the Deck',
    date: '2026.03',
    readTime: '3 min read',
    category: 'Life Archive',
    excerpt: '在密集的大厂实习与商业分析之外，游泳、羽毛球、粤语歌和 5 岁的瓷宝，是我保持敏锐感受力的源泉。',
    excerptEn: 'Between intense AI product cycles and business models, swimming, badminton, Cantonese songs, and Cibao keep my eyes curious and soul grounded.',
    fullText: '生活不仅仅是 PPT、PRD 和数据报表。每当我感到思维陷入停滞时，去泳池游上 1000 米，或者在深夜戴上耳机听一首杨千嬅的《火鸟》，抑或是带瓷宝去草地上撒欢，总能让我重新获得对世界的好奇与柔软。AI 赋予我们高效创造的能力，而真实的生活感受力，则赋予我们知道“为什么而创造”的灵魂。',
    fullTextEn: 'Life is far more than pitch decks, PRDs, and analytics dashboards. Whenever my thoughts feel stuck, swimming 1000 meters, listening to Miriam Yeung on late nights, or walking my 5-year-old dog Cibao on sunlit grass restores my perspective. AI grants us efficient tools to create; authentic life experiences give us the clarity to know why we build.'
  }
];

