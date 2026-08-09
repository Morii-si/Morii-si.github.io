import Link from "next/link";

type StoryKind = "work" | "life" | "photo";

const workStops = [
  ["元象科技", "AI 战略", "2025.6", "研究空间智能、多模态模型与企业生成式 AI 的场景适配，把前沿能力翻译成真实用户价值。"],
  ["阶跃星辰", "Chatbot AI 产品", "2025.9", "围绕长上下文、复杂推理和 Agent 工作流，设计更清晰、更可靠的产品体验。"],
  ["商汤科技", "战略投资", "2026.1", "从产业、商业模式和单位经济出发，理解 AI 基础设施、机器人与生成式应用。"],
  ["字节跳动", "飞书 AI 产品", "2026.4", "探索企业协作 Copilot、智能文档和团队生产力，让 AI 自然进入工作流。"],
  ["阿里巴巴", "千问 AI 产品", "2026.6", "关注长期记忆、多模态交互与主动式助理，寻找更有温度的产品人格。"],
];

const photos = [
  ["Autumn Walk", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88", "在树影和风里，把忙碌重新折叠成轻盈的一天。"],
  ["Match Night", "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=88", "深夜比赛、旧球衣与一声 Hala Madrid。"],
  ["Green Pause", "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=88", "偶尔停在草地上，也是在为下一段路蓄力。"],
  ["Scenic Route", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=88", "喜欢绕远路，因为风景常常藏在计划之外。"],
  ["Cibao", "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&w=1200&q=88", "五岁的小比熊瓷宝，是家里最柔软的主编。"],
];

const storyCopy = {
  work: {
    eyebrow: "THE MORII EDITION · WORK LOG",
    title: "BUILDING WITH CURIOSITY",
    subtitle: "Five stops across AI unicorns and tech giants — connected by one question: how can powerful models become genuinely useful products?",
    character: "work",
  },
  life: {
    eyebrow: "THE MORII EDITION · LIFE NOTES",
    title: "LIFE OUTSIDE THE DECK",
    subtitle: "粤语歌、足球、旅行、摄影和瓷宝。工作之外，那些让我保持柔软、好奇和有生命力的日常。",
    character: "life",
  },
  photo: {
    eyebrow: "THE MORII EDITION · PHOTO DIARY",
    title: "SCENIC ROUTES & MEMORIES",
    subtitle: "A visual notebook of slow afternoons, match nights, detours, small joys and the people I want to remember.",
    character: "photo",
  },
} as const;

export function StoryPage({ kind }: { kind: StoryKind }) {
  const copy = storyCopy[kind];

  return (
    <main className={`story-page story-page--${kind}`}>
      <header className="story-page__topbar">
        <Link href="/">← BACK TO THE FRONT PAGE</Link>
        <span>A DREAMER&apos;S AI NATIVE LOG</span>
      </header>

      <section className="story-page__hero">
        <div>
          <p>{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <blockquote>{copy.subtitle}</blockquote>
        </div>
        <div className={`story-page__portrait story-window__character--${copy.character}`} aria-hidden="true" />
      </section>

      {kind === "work" && (
        <section className="story-work" aria-label="工作履历">
          {workStops.map(([company, role, period, description]) => (
            <article key={company}>
              <time>{period}</time>
              <div><small>{role}</small><h2 className="company-name">{company}</h2><p>{description}</p></div>
            </article>
          ))}
        </section>
      )}

      {kind === "life" && (
        <section className="story-life" aria-label="生活手记">
          <article className="story-life__music"><small>NOW PLAYING IN MY HEAD</small><h2>粤语歌</h2><p>最喜欢杨千嬅的《火鸟》和《再见二丁目》。音乐像一条私人时间线，把很多情绪轻轻保存下来。</p><div className="story-wave" aria-hidden="true" /></article>
          <article><small>MATCH NIGHT</small><h2>皇家马德里</h2><p>喜欢足球里的速度、判断和团队默契。主队是皇家马德里，重要比赛值得认真熬夜。</p></article>
          <article><small>KEEP LOOKING</small><h2>旅行与摄影</h2><p>喜欢记录城市、自然和偶然经过的光。绕一点远路，通常会得到更好的故事。</p></article>
          <article><small>EDITOR IN CHIEF</small><h2>瓷宝</h2><p>五岁的小比熊，也是家里最柔软、最有原则的主编。</p></article>
        </section>
      )}

      {kind === "photo" && (
        <section className="story-photo" aria-label="照片日记">
          {photos.map(([title, image, note], index) => (
            <figure key={title} style={{ "--tilt": `${index % 2 ? 1.7 : -1.4}deg` } as React.CSSProperties}>
              <i aria-hidden="true" />
              <img src={image} alt={title} />
              <figcaption><strong>{title}</strong><span>{note}</span></figcaption>
            </figure>
          ))}
        </section>
      )}

      <footer className="story-page__footer"><Link href="/">RETURN TO THE MORII EDITION →</Link></footer>
    </main>
  );
}
