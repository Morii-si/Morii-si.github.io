"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { defaultPhotos } from "./photo-data";
import { useLongExpEmbedded } from "./use-long-exp-embedded";

type Stop = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  stack: string[];
};

type Annotation = {
  id: string;
  x: number;
  y: number;
  text: string;
  resolved: boolean;
  createdAt: string;
};

const stops: Stop[] = [
  { company: "元象科技", role: "AI战略", period: "2025.6", location: "深圳", description: "研究空间智能、多模态模型与企业生成式 AI 的场景适配。", highlights: ["构建场景适配评估框架", "研究 3D 多模态模型应用", "连接技术能力与用户价值"], stack: ["Spatial AI", "Multimodal", "Product Strategy"] },
  { company: "阶跃星辰", role: "Chatbot AI产品", period: "2025.9", location: "上海", description: "围绕大模型推理能力、长上下文与 Agent 工作流进行产品研究。", highlights: ["设计多步推理评测", "迭代 Agent 执行逻辑", "协同研究团队优化体验"], stack: ["LLM", "Agent", "Evaluation"] },
  { company: "商汤科技", role: "战投", period: "2026.1", location: "上海", description: "关注 AI 基础设施、机器人和生成式应用的战略投资机会。", highlights: ["搭建估值与单位经济模型", "撰写前沿技术投资备忘录", "分析竞争壁垒与收入质量"], stack: ["Valuation", "Strategy", "Unit Economics"] },
  { company: "字节跳动", role: "飞书AI产品", period: "2026.4", location: "上海", description: "设计企业协作 Copilot、智能文档与团队生产力工作流。", highlights: ["把 AI 嵌入文档工作流", "减少重复操作步骤", "兼顾企业权限与安全"], stack: ["B2B SaaS", "Copilot UX", "Workflow"] },
  { company: "阿里巴巴", role: "千问AI产品", period: "2026.6", location: "杭州", description: "探索面向消费者的个性化 Agent、长期记忆与多模态交互。", highlights: ["设计主动式助理闭环", "统一图文音频输入", "优化有温度的产品人格"], stack: ["Agent", "Memory", "Multimodal"] },
];

type ChapterDestination = "work" | "life" | "photo";

function StoryWindow({ character, label, href, ariaLabel, onNavigate }: { character: ChapterDestination; label: string; href?: string; ariaLabel?: string; onNavigate?: (chapter: ChapterDestination) => void }) {
  const source = {
    work: "/morii-work-portal.webp",
    life: "/morii-life-portal.webp",
    photo: "/morii-photo-portal.webp",
  }[character];
  const content = <>
      <i className="story-window__arch" />
      <img className="story-window__character" src={source} alt="" decoding="async" />
      <i className="story-window__sill" />
      <img className="story-window__character story-window__character--foreground" src={source} alt="" decoding="async" />
      <i className="story-window__sparkles" />
      {href ? (
        <Link className="story-window__label story-window__label--link" href={href} aria-label={ariaLabel} prefetch={!onNavigate} onClick={(event) => {
          if (onNavigate) {
            event.preventDefault();
            onNavigate(character);
            return;
          }
          if (new URLSearchParams(window.location.search).get("long-exp") !== "1") return;
          event.preventDefault();
          window.parent.postMessage({ type: "morii-long-exp:navigate", chapter: character }, window.location.origin);
        }}>
          {label}
        </Link>
      ) : <span className="story-window__label">{label}</span>}
    </>;

  return <div className={`story-window story-window--${character}`} data-spirit-character={character} aria-hidden={href ? undefined : true}>{content}</div>;
}

export function MoriiHome({ layoutVariant = "default", embedded: initialEmbedded = false, onNavigate }: { layoutVariant?: "default" | "wide-column-one"; embedded?: boolean; onNavigate?: (chapter: ChapterDestination, frame?: number) => void }) {
  const embedded = useLongExpEmbedded(initialEmbedded);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});
  const [annotating, setAnnotating] = useState(false);
  const [annotationPanel, setAnnotationPanel] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [annotationsReady, setAnnotationsReady] = useState(false);
  const [annotationPoint, setAnnotationPoint] = useState<{ x: number; y: number } | null>(null);
  const [annotationText, setAnnotationText] = useState("");
  const [fitScale, setFitScale] = useState(1);
  const paperRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setReviewMode(new URLSearchParams(window.location.search).get("review") === "1");
    const saved = localStorage.getItem("morii-custom-photos");
    if (saved) {
      try { setCustomPhotos(JSON.parse(saved)); } catch { /* ignore malformed local data */ }
    }
    const savedAnnotations = localStorage.getItem("morii-page-annotations-v1");
    if (savedAnnotations) {
      try { setAnnotations(JSON.parse(savedAnnotations)); } catch { /* ignore malformed local data */ }
    }
    setAnnotationsReady(true);

  }, []);

  useEffect(() => {
    if (annotationsReady) localStorage.setItem("morii-page-annotations-v1", JSON.stringify(annotations));
  }, [annotations, annotationsReady]);

  useLayoutEffect(() => {
    const fitToScreen = () => {
      const page = paperRef.current;
      if (!page || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const container = embedded ? page.closest<HTMLElement>(".reading-canvas") : null;
      const availableHeight = embedded && container ? container.clientHeight : Math.max(620, window.innerHeight - 36);
      const availableWidth = embedded && container ? container.clientWidth : Math.max(900, window.innerWidth - 20);
      const next = layoutVariant === "wide-column-one"
        ? Math.min(1, availableHeight / 900, availableWidth / 1680)
        : Math.min(1, availableHeight / page.scrollHeight, availableWidth / page.scrollWidth);
      setFitScale(Math.max(.52, Math.floor(next * 1000) / 1000));
    };
    const frame = window.requestAnimationFrame(fitToScreen);
    const container = embedded ? paperRef.current?.closest<HTMLElement>(".reading-canvas") : null;
    const observer = container ? new ResizeObserver(fitToScreen) : null;
    if (container) observer?.observe(container);
    window.addEventListener("resize", fitToScreen);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", fitToScreen);
    };
  }, [customPhotos, embedded, layoutVariant]);

  const displayPhotos = useMemo(() => defaultPhotos.map((photo) => ({ ...photo, image: customPhotos[photo.id] || photo.image })), [customPhotos]);

  const placeAnnotation = (event: React.MouseEvent<HTMLElement>) => {
    if (!annotating || (event.target as HTMLElement).closest(".annotation-marker")) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    setAnnotationPoint({
      x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
    });
    setAnnotationText("");
    setAnnotationPanel(true);
  };

  const addAnnotation = () => {
    if (!annotationPoint || !annotationText.trim()) return;
    setAnnotations((items) => [...items, {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...annotationPoint,
      text: annotationText.trim(),
      resolved: false,
      createdAt: new Date().toISOString(),
    }]);
    setAnnotationPoint(null);
    setAnnotationText("");
  };

  const clearAnnotations = () => {
    if (!annotations.length || !window.confirm("确定要清空全部批注吗？此操作无法撤销。")) return;
    setAnnotations([]);
    setAnnotationPoint(null);
    setAnnotationText("");
  };

  const exportAnnotations = () => {
    const content = [
      "# The Morii Edition 修改批注",
      "",
      `导出时间：${new Date().toLocaleString("zh-CN")}`,
      "",
      ...annotations.map((note, index) => `${index + 1}. [${note.resolved ? "已完成" : "待修改"}] ${note.text}`),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "morii-page-notes.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  const paper = (
    <main ref={paperRef} className={`newspaper ${annotating ? "annotation-target" : ""}`} aria-label="The Morii Edition personal portfolio" onClickCapture={placeAnnotation}>
      <header className="topbar">
        <p>A DREAMER&apos;S AI NATIVE LOG</p>
      </header>

      <>
          <section className="masthead">
            <h1>THE MORII EDITION</h1>
            <p>An AI-native product builder — learning fast, thinking in systems, grounded in business, and shaped by real life.</p>
          </section>

          <section className="editorial-grid">
            <article className="column column-one">
              <div className="column-heading"><b>COLUMN I</b><h2>AI-NATIVE PRODUCT BUILDER</h2><p>→ turning emerging model capabilities into experiences people can feel</p></div>
              <div className="paper-card principle"><h3><span aria-hidden="true">✦</span> HOW I BUILD AI-NATIVE PRODUCTS</h3><blockquote>“Learn fast. Define the problem. Map the system. Test assumptions. Close the loop.”</blockquote><i className="botanical-sprig principle-sprig" aria-hidden="true"><b /><b /><b /></i></div>
              <div className="paper-card timeline story-entry story-entry--work">
                <StoryWindow character="work" label="OPEN WORK LOG" href="/work-log" ariaLabel="进入 Work Log 工作履历分页" onNavigate={onNavigate} />
                <h3 className="timeline-heading">
                  <span>FIVE STOPS · AN EVOLVING AI-NATIVE FRAMEWORK</span>
                  <span className="timeline-credential"><b>TWO AI UNICORNS</b><i aria-hidden="true">·</i> THREE TECH GIANTS</span>
                </h3>
                <div className="timeline-list">
                  {stops.map((stop, index) => <Link key={stop.company} href={`/work-log?frame=${index + 1}`} prefetch={!onNavigate} aria-label={`进入 Work Log，并翻到第 ${index + 1} 张胶卷：${stop.company}`} onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      onNavigate("work", index + 1);
                      return;
                    }
                    if (new URLSearchParams(window.location.search).get("long-exp") !== "1") return;
                    event.preventDefault();
                    window.parent.postMessage({ type: "morii-long-exp:navigate", chapter: "work", frame: index + 1 }, window.location.origin);
                  }}><i>{String(index + 1).padStart(2, "0")}</i><span><strong className="company-name">{stop.company}</strong><small>｜ {stop.role}</small></span><time><b>{stop.period}</b><small className="timeline-location">{stop.location}</small></time><em>›</em></Link>)}
                </div>
              </div>
            </article>

            <div className="right-columns">
              <div className="upper-grid">
                <article className="column"><div className="column-heading"><b>COLUMN II</b><h2>BUSINESS &amp; SYSTEMS THINKING</h2><p>→ finance-trained, framework-driven</p></div><div className="paper-card finance"><i className="finance-bookmark" aria-hidden="true" /><h3>▤ &nbsp; HOW I LEARNED TO READ A BUSINESS</h3><ul><li><strong>金融是我理解商业的起点</strong><ul><li>上海交大安泰 × 高金金融本硕，也在投研实习里看过消费、大健康和科技</li></ul></li><li><strong>看得越多，越习惯把问题放回完整的系统里</strong><ul><li>从市场、用户、竞争到单位经济，一层层拆解一门生意</li></ul></li><li><strong>再把零散的观察慢慢整理成框架</strong><ul><li>判断产品机会、商业化路径能不能走得更远</li></ul></li></ul></div></article>
                <article className="column"><div className="column-heading"><b>COLUMN III</b><h2>LIFE OUTSIDE THE DECK</h2><p>→ things I genuinely enjoy</p></div><section className="paper-card life story-entry story-entry--life"><StoryWindow character="life" label="OPEN LIFE NOTES" href="/life-notes" ariaLabel="进入 Life Notes 生活手记分页" onNavigate={onNavigate} /><h3>◆ LIFE HIGHLIGHTS &amp; FAVORITES</h3><ul><li>✦ <strong>喜欢旅游、摄影、记录、游泳、羽毛球</strong></li><li className="music-line">✦ <strong>爱粤语歌,</strong> 最喜欢杨千嬅的火鸟和再见二丁目 <svg className="life-wave" viewBox="0 0 136 24" aria-hidden="true"><path d="M1 13h13l3-7 5 15 5-19 5 17 4-8 4 4h8l3-7 5 12 5-17 6 18 5-10 5 5h11l4-8 5 13 5-17 5 16 4-7h14" /></svg></li><li>✦ <strong>喜欢足球,</strong> 主队是皇家马德里 ⚽</li><li>✦ <strong>有一个5岁的小比熊,</strong> 她的名字叫瓷宝 🐶</li></ul></section></article>
              </div>

              <section className="gallery paper-card story-entry story-entry--photo">
                <StoryWindow character="photo" label="OPEN PHOTO DIARY" href="/photo-diary" ariaLabel="进入 Photo Diary 3D 照片墙" onNavigate={onNavigate} />
                <header><h3>▣ &nbsp; ✦ DYNAMIC SCENIC ROUTES &amp; CREATIVE RHYTHM ✦</h3></header>
                <div className="polaroid-grid">{displayPhotos.map((photo, index) => <figure key={photo.id} className="polaroid" style={{ "--polaroid-rotation": `${photo.rotation}deg` } as React.CSSProperties}><i aria-hidden="true" style={{ background: photo.pin }} /><img src={photo.image} alt={photo.title} loading="eager" fetchPriority={index < 2 ? "high" : "auto"} decoding="async" /><figcaption><strong>{photo.title}</strong></figcaption></figure>)}</div>
                <i className="botanical-sprig gallery-sprig" aria-hidden="true"><b /><b /><b /></i>
              </section>
            </div>
          </section>
      </>
      {reviewMode && annotations.map((note, index) => <button key={note.id} className={`annotation-marker ${note.resolved ? "resolved" : ""}`} style={{ left: `${note.x * 100}%`, top: `${note.y * 100}%` }} onClick={() => setAnnotationPanel(true)} aria-label={`批注 ${index + 1}：${note.text}`}>{index + 1}</button>)}
    </main>
  );

  return (
    <div className={`morii-root spirit-experience ${layoutVariant === "wide-column-one" ? "layout-wide-column-one" : ""}${embedded ? " chapter-embedded chapter-embedded--cover" : ""}`} data-experience-variant="editorial">
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>{paper}</div>
      </div>


      {reviewMode && <div className="annotation-toolbar">
        <button className={annotating ? "active" : ""} onClick={() => { setAnnotating((value) => !value); setAnnotationPanel(true); }}>{annotating ? "退出批注" : "✎ 批注"}</button>
        <button onClick={() => setAnnotationPanel((value) => !value)}>批注列表 {annotations.length > 0 ? `(${annotations.length})` : ""}</button>
      </div>}

      {annotationPanel && <aside className="annotation-panel" aria-label="页面批注">
        <header><div><small>REVIEW MODE</small><h2>页面批注</h2></div><button onClick={() => setAnnotationPanel(false)}>×</button></header>
        <p className="annotation-help">{annotating ? "点击页面中的任意位置添加一条批注。" : "开启批注模式后，点击页面即可标记修改位置。"}</p>
        {annotationPoint && <div className="annotation-composer"><strong>新批注</strong><textarea autoFocus value={annotationText} onChange={(event) => setAnnotationText(event.target.value)} placeholder="输入这里需要怎样修改……" /><div><button onClick={() => setAnnotationPoint(null)}>取消</button><button className="primary" onClick={addAnnotation}>添加批注</button></div></div>}
        <div className="annotation-list">{annotations.length === 0 && <p className="annotation-empty">还没有批注</p>}{annotations.map((note, index) => <article key={note.id} className={note.resolved ? "resolved" : ""}><span>{index + 1}</span><div><small>{new Date(note.createdAt).toLocaleString("zh-CN")}</small><p>{note.text}</p><footer><button onClick={() => setAnnotations((items) => items.map((item) => item.id === note.id ? { ...item, resolved: !item.resolved } : item))}>{note.resolved ? "重新打开" : "标记完成"}</button><button onClick={() => setAnnotations((items) => items.filter((item) => item.id !== note.id))}>删除</button></footer></div></article>)}</div>
        {annotations.length > 0 && <div className="annotation-actions"><button className="annotation-export" onClick={exportAnnotations}>导出修改清单</button><button className="annotation-clear" onClick={clearAnnotations}>清空全部批注</button></div>}
      </aside>}
    </div>
  );
}
