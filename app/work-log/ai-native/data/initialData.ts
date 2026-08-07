import { WorkLogItem } from '../types';

export const CONTENT_VERSION = 'ai-native-copy-2026-08-07-v3';

export const INITIAL_WORK_LOGS: WorkLogItem[] = [
  {
    id: '1', no: 'NO.001', era: 'ERA_2025', company: '元象科技',
    role: 'AI 陪伴 · 产品战略',
    tagline: '定义新的 AI 产品关系',
    underlineText: '在产品出现之前，先为它画一张地图',
    quote: '那时我们讨论的，不只是 AI 能做什么，而是人为什么愿意让它留在身边。',
    date: '2025.06', pinColor: 'red', badgeColor: 'red',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    description: `我的 AI Native Journey，开始于一家正在探索下一代陪伴关系的公司。

当时，AI 陪伴还是一片边界模糊的产品空间。角色扮演、长期记忆、情绪价值与内容消费交织在一起，却没有人能简单回答：用户真正想留下的，究竟是一个功能、一个角色，还是一段可以持续生长的关系？

我从两百多个 AI 产品出发，把散落在娱乐、生产力与生活方式中的产品重新拼成一张地图。沿着模型能力、交互机制、商业路径与用户留存逐层拆解，我们开始看见 Saylo 真正需要建立的，不只是更多功能，而是一套让 AI 角色被相信、被记住，也值得被再次打开的体验。

下一站｜画完赛道地图之后，我想离模型更近一些。`,
    responsibilities: [
      'Mapping 200+ AI 产品，寻找陪伴体验背后的共性与分化',
      '从用户与竞品中追踪拟人化、长期记忆和情绪价值的作用',
      '将模糊的市场判断转化为技术、产品、商业与留存路径',
    ],
    keyAchievements: ['AI Native 产品的起点，不是把模型接入一个界面，而是找到一种只有模型出现之后才可能成立的关系。'],
    techStack: ['AI Companion', 'Product Mapping', 'Long-term Memory', 'Retention'],
    location: '深圳 / 上海',
  },
  {
    id: '2', no: 'NO.002', era: 'ERA_2025', company: '阶跃星辰',
    role: 'Deep Research · 产品与评测',
    tagline: '定义模型的产品边界',
    quote: '理解模型，不只是知道它能做到什么，也要知道它会在哪里失去方向。',
    date: '2025.09', pinColor: 'blue', badgeColor: 'blue',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    description: `在阶跃星辰，我第一次长时间站在模型能力与产品体验的交界处。

Deep Research 看起来天然适合大模型：搜索、阅读、推理，再生成一份完整答案。但真正走进任务之后，我发现“研究得更深”并不天然意味着“回答得更好”。长程任务的复杂度、专业深度和实时性要求各不相同，模型能力与用户期待之间，始终存在一条需要由产品定义的边界。

于是，我开始把模糊的“研究能力”拆解为可以被识别和评测的任务结构，并围绕用户采纳、观点完整、推理逻辑与事实准确建立评价体系。我们不再只问模型是否更强，而是进一步追问：它在哪些任务里值得被调用，怎样的结果才足以被用户信任？

下一站｜理解了能力边界，我又开始追问：这些能力的壁垒从哪里来？`,
    responsibilities: [
      '将复杂研究需求拆解为任务深度、专业性、实时性与复杂度',
      '聚类六类 Deep Research 核心场景，定义能力与体验的适配区间',
      '建立从用户采纳到事实准确性的四维评测框架',
      '从 Vibe Coding 竞品中观察模型能力如何被包装为产品与增长机制',
    ],
    keyAchievements: ['AI 产品经理并不只是承接模型能力，也要定义能力何时出现、如何被使用，以及怎样才算真正完成了任务。'],
    techStack: ['Deep Research', 'Evaluation', 'Task Taxonomy', 'Vibe Coding'],
    location: '上海',
  },
  {
    id: '3', no: 'NO.003', era: 'ERA_2026', company: '商汤科技', companyEn: 'SenseTime',
    role: '战略投资 · 技术与商业',
    tagline: '理解能力成立的底层条件',
    quote: '有时，理解一个 AI 产品，要从用户看不见的地方开始。',
    date: '2026.01', pinColor: 'yellow', badgeColor: 'yellow',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    description: `在商汤，我的视角从“模型可以创造什么体验”，逐渐转向另一个更底层的问题：一种 AI 能力，依靠什么才能真正进入产品？

为了判断通用大模型项目的技术与商业价值，我沿着产品体验不断向下拆解：从原生多模态架构、Agent 执行效率，到车企与手机厂商对端侧入口的真实需求。模型参数只有进入终端、生态和商业决策之后，才会显露它真正的产品意义。

另一条研究线继续延伸到物理世界：当 AI 进入陪伴硬件与家庭设备，模型能力必须同时面对芯片、成本、定价、供应链与出货预期。那段经历让我看见，一个轻盈自然的智能体验，背后往往依赖一整套复杂而具体的成立条件。

下一站｜看过技术与产业的底层之后，我重新回到具体的人和具体的使用时刻。`,
    responsibilities: [
      '从原生多模态架构反推 Agent 高执行效率的技术来源',
      '访谈头部车企与手机厂商，验证语音模型与端侧入口的生态壁垒',
      '拆解 AI 硬件在芯片成本、产品定价与出货预期之间的约束',
      '将技术能力翻译为产品价值、商业路径与投资判断',
    ],
    keyAchievements: ['AI Native 不只是体验创新，也意味着理解模型、终端、成本与生态如何共同构成产品。'],
    techStack: ['Multimodal', 'Agent', 'AI Hardware', 'Ecosystem'],
    location: '北京 / 上海',
  },
  {
    id: '4', no: 'NO.004', era: 'ERA_2026', company: '字节跳动', companyEn: 'ByteDance',
    role: '飞书 · AI 个人笔记',
    tagline: '设计人与模型的上下文交互',
    quote: '当 AI 能总结整场会议，它是否也知道，哪一句话真正与我有关？',
    date: '2026.04', pinColor: 'blue', badgeColor: 'blue',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    description: `在飞书，我遇到的是一个看似简单、实际上非常个人化的问题：同一场会议，为什么每个人需要的总结都不一样？

通用总结擅长还原一场会议，却很难表达某个具体的人真正关心什么。对用户而言，重要的可能是一个决定、一项待办、一句值得回看的观点，或某段只与自己有关的信息。

于是，我开始把会议中的输入、标记与 AI 交互理解为一组意图信号。通过识别这些信号，产品不再只是生成一份“面向所有人”的标准答案，而是尝试保留每个人独特的注意力轨迹。

“AI 个人笔记”因此不只是另一种摘要形式，而成为会议信息从公共上下文走向个人上下文的入口。

下一站｜当个人意图可以被识别，下一个问题是：这份理解如何服务于更大规模的人群？`,
    responsibilities: [
      '将输入、重点标记与 AI 交互转化为可识别的个人意图信号',
      '定义七类笔记意图、判定规则与 Bad Case 体系',
      '结合文本、图像等多模态上下文，探索个性化内容生成',
      '沿“触达—使用—留存”链路寻找 AI 视图的真实体验断点',
    ],
    keyAchievements: ['个性化不是让 AI 说得更像用户，而是让它理解：在共同的上下文里，什么只对这个人重要。'],
    techStack: ['Personal Context', 'Intent Signals', 'Multimodal', 'AI Notes'],
    location: '北京 / 杭州',
  },
  {
    id: '5', no: 'NO.005', era: 'ERA_2026', company: '阿里巴巴', companyEn: 'Alibaba Group',
    role: '千问 · 风格与记忆',
    tagline: '建立产品与模型共同迭代的闭环',
    quote: '当同一种模型遇见不同的人，好的回答不应只有一种样子。',
    date: '2026.06', pinColor: 'yellow', badgeColor: 'red',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    description: `在千问，我面对的问题从“AI 是否能回答”，转向了“它是否能以合适的方式回答”。

当语言风格与记忆机制进入大量、真实而多样的用户场景，个性化就不再是一句抽象的产品愿景。不同对话需要的信息密度、共情程度、表达风格和节奏并不相同；用户刚刚经历的状态，也不应与稳定的长期偏好被同等记忆。

我把“回复缺乏场景感”拆解成一组可以被识别、控制与实验的产品变量。围绕风格化回复，我们通过场景识别和线上实验寻找更适合不同语境的回答策略，并将验证有效的策略进一步沉淀为偏好数据。围绕记忆，我们尝试区分长期偏好与近期状态，持续调整记忆被注入、调用与消费的方式。

在这里，产品实验不再只是模型上线后的验收环节，而开始成为模型继续学习的输入。

结尾｜从陪伴、Agent、终端，到个人上下文、记忆与语言风格，我探索的问题一直在变化。但推动我不断向前的，始终是同一种好奇：当模型获得新的能力，产品会因此出现哪些过去不可能存在的形态？

我喜欢站在能力刚刚出现、产品仍未被定义的地方。理解模型，走近用户，快速实验，再把模糊的可能性变成可以被真实感知的体验。模型能力只是故事的开场，产品要完成的是余下的叙事。`,
    responsibilities: [
      '将语言风格、信息密度、共情程度与对话节奏转化为可控维度',
      '设计“场景识别 × 风格策略”实验，推动目标场景胜率提升 5pp',
      '区分稳定的长期偏好与动态的近期状态，迭代记忆注入及使用机制',
      '专项评测中，记忆版本相较无记忆 Base 取得 3:1 胜负比',
      '将产品实验中验证有效的策略沉淀为偏好数据与训练 Pair',
    ],
    keyAchievements: ['AI Native 产品不是模型训练与产品设计的单向交付，而是从场景定义、交互反馈、产品实验到模型迭代的持续闭环。'],
    techStack: ['Style Strategy', 'Memory', 'Experimentation', 'Preference Data'],
    location: '杭州',
  },
];
