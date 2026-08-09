"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { defaultPhotos } from "./photo-data";

type Stop = {
  company: string;
  role: string;
  period: string;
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
  { company: "元象科技", role: "AI战略", period: "2025.6", description: "研究空间智能、多模态模型与企业生成式 AI 的场景适配。", highlights: ["构建场景适配评估框架", "研究 3D 多模态模型应用", "连接技术能力与用户价值"], stack: ["Spatial AI", "Multimodal", "Product Strategy"] },
  { company: "阶跃星辰", role: "Chatbot AI产品", period: "2025.9", description: "围绕大模型推理能力、长上下文与 Agent 工作流进行产品研究。", highlights: ["设计多步推理评测", "迭代 Agent 执行逻辑", "协同研究团队优化体验"], stack: ["LLM", "Agent", "Evaluation"] },
  { company: "商汤科技", role: "战投", period: "2026.1", description: "关注 AI 基础设施、机器人和生成式应用的战略投资机会。", highlights: ["搭建估值与单位经济模型", "撰写前沿技术投资备忘录", "分析竞争壁垒与收入质量"], stack: ["Valuation", "Strategy", "Unit Economics"] },
  { company: "字节跳动", role: "飞书AI产品", period: "2026.4", description: "设计企业协作 Copilot、智能文档与团队生产力工作流。", highlights: ["把 AI 嵌入文档工作流", "减少重复操作步骤", "兼顾企业权限与安全"], stack: ["B2B SaaS", "Copilot UX", "Workflow"] },
  { company: "阿里巴巴", role: "千问AI产品", period: "2026.6", description: "探索面向消费者的个性化 Agent、长期记忆与多模态交互。", highlights: ["设计主动式助理闭环", "统一图文音频输入", "优化有温度的产品人格"], stack: ["Agent", "Memory", "Multimodal"] },
];

function StoryWindow({ character, label, href, ariaLabel }: { character: "work" | "life" | "photo"; label: string; href?: string; ariaLabel?: string }) {
  const source = {
    work: "/morii-work-portal.png",
    life: "/morii-life-portal.png",
    photo: "/morii-photo-portal.png",
  }[character];
  const content = <>
      <i className="story-window__arch" />
      <img className="story-window__character" src={source} alt="" />
      <i className="story-window__sill" />
      <img className="story-window__character story-window__character--foreground" src={source} alt="" />
      <i className="story-window__sparkles" />
      {href ? (
        <Link className="story-window__label story-window__label--link" href={href} aria-label={ariaLabel} prefetch>
          {label}
        </Link>
      ) : <span className="story-window__label">{label}</span>}
    </>;

  return <div className={`story-window story-window--${character}`} data-spirit-character={character} aria-hidden={href ? undefined : true}>{content}</div>;
}

export function MoriiHome({ layoutVariant = "default" }: { layoutVariant?: "default" | "wide-column-one" }) {
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});
  const [annotating, setAnnotating] = useState(false);
  const [annotationPanel, setAnnotationPanel] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [annotationsReady, setAnnotationsReady] = useState(false);
  const [annotationPoint, setAnnotationPoint] = useState<{ x: number; y: number } | null>(null);
  const [annotationText, setAnnotationText] = useState("");
  const [fitScale, setFitScale] = useState(1);
  const rootRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const fitToScreen = () => {
      const page = paperRef.current;
      if (!page || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const availableHeight = Math.max(620, window.innerHeight - 36);
      const availableWidth = Math.max(900, window.innerWidth - 20);
      const next = layoutVariant === "wide-column-one"
        ? Math.min(1, availableHeight / 900, availableWidth / 1680)
        : Math.min(1, availableHeight / page.scrollHeight, availableWidth / page.scrollWidth);
      setFitScale(Math.max(.52, Math.floor(next * 1000) / 1000));
    };
    const frame = window.requestAnimationFrame(fitToScreen);
    window.addEventListener("resize", fitToScreen);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", fitToScreen);
    };
  }, [customPhotos, layoutVariant]);

  const displayPhotos = useMemo(() => defaultPhotos.map((photo) => ({ ...photo, image: customPhotos[photo.id] || photo.image })), [customPhotos]);

  useGSAP((_, contextSafe) => {
    const root = rootRef.current;
    const page = paperRef.current;
    if (!root || !page) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add({
      allowMotion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 900px) and (pointer: fine)",
      mobile: "(max-width: 899px)",
    }, (mediaContext) => {
      const { allowMotion, desktop, mobile } = mediaContext.conditions as Record<string, boolean>;
      if (!allowMotion) return;

      const labels = gsap.utils.toArray<HTMLAnchorElement>(".story-window__label--link", root);
      const entries = gsap.utils.toArray<HTMLElement>(".story-entry", root);
      const lens = root.querySelector<HTMLElement>(".cinematic-lens");
      const cleanups: Array<() => void> = [];
      let travelling = false;

      const focusEntry = contextSafe((label: HTMLAnchorElement) => {
        if (travelling) return;
        const entry = label.closest<HTMLElement>(".story-entry");
        if (!entry) return;
        const otherEntries = entries.filter((item) => item !== entry);
        gsap.to(otherEntries, { scale: .985, filter: "saturate(.72) brightness(.9)", duration: .42, ease: "power2.out", overwrite: "auto" });
        gsap.to(entry, { scale: 1.018, duration: .48, ease: "power3.out", overwrite: "auto" });
        gsap.to(entry.querySelector(".story-window"), { scale: 1.1, y: -7, rotationY: 2, duration: .5, ease: "power3.out", overwrite: "auto" });
      });

      const clearFocus = contextSafe(() => {
        if (travelling) return;
        gsap.to(entries, { scale: 1, filter: "none", duration: .48, ease: "power3.out", clearProps: "zIndex", overwrite: "auto" });
        gsap.to(".story-window", { scale: 1, x: 0, y: 0, rotationY: 0, duration: .48, ease: "power3.out", overwrite: "auto" });
      });

      const travelTo = contextSafe((event: MouseEvent, label: HTMLAnchorElement) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || travelling) return;
        const href = label.getAttribute("href");
        const entry = label.closest<HTMLElement>(".story-entry");
        if (!href || !entry) return;

        event.preventDefault();
        travelling = true;
        root.classList.add("is-camera-travelling");

        const entryRect = entry.getBoundingClientRect();
        const zoom = Math.max(fitScale, .52);
        const destinationX = (window.innerWidth / 2 - (entryRect.left + entryRect.width / 2)) / zoom;
        const destinationY = (window.innerHeight / 2 - (entryRect.top + entryRect.height / 2)) / zoom;
        const others = gsap.utils.toArray<HTMLElement>(".topbar,.masthead,.column-heading,.paper-card", page).filter((item) => item !== entry && !entry.contains(item));
        const portal = entry.querySelector<HTMLElement>(".story-window");

        if (lens) {
          lens.style.setProperty("--lens-x", `${entryRect.left + entryRect.width / 2}px`);
          lens.style.setProperty("--lens-y", `${entryRect.top + entryRect.height / 2}px`);
        }

        gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => window.location.assign(href),
        })
          .set(entry, { zIndex: 80, transformOrigin: "50% 50%" })
          .to(others, { autoAlpha: 0, scale: .96, duration: .48, stagger: { amount: .12, from: "end" } }, 0)
          .to(lens, { autoAlpha: 1, duration: .56 }, 0)
          .to(entry, { x: destinationX, y: destinationY, scale: 1.36, duration: .72 }, .03)
          .to(portal, { scale: 1.72, y: -24, rotationY: 0, duration: .72 }, .03)
          .to(lens, { "--lens-radius": "4%", duration: .28, ease: "power2.in" }, .46);
      });

      labels.forEach((label) => {
        const enter = () => focusEntry(label);
        const leave = () => clearFocus();
        const click = (event: MouseEvent) => travelTo(event, label);
        label.addEventListener("pointerenter", enter);
        label.addEventListener("pointerleave", leave);
        label.addEventListener("focus", enter);
        label.addEventListener("blur", leave);
        label.addEventListener("click", click);
        cleanups.push(() => {
          label.removeEventListener("pointerenter", enter);
          label.removeEventListener("pointerleave", leave);
          label.removeEventListener("focus", enter);
          label.removeEventListener("blur", leave);
          label.removeEventListener("click", click);
        });
      });

      if (desktop) {
        const masthead = page.querySelectorAll<HTMLElement>(".masthead");
        const headings = page.querySelectorAll<HTMLElement>(".column-heading");
        const portals = page.querySelectorAll<HTMLElement>(".story-window");
        const ornaments = page.querySelectorAll<HTMLElement>(".botanical-sprig,.finance-bookmark");
        const glow = page.querySelector<HTMLElement>(".camera-glow");
        let rect = page.getBoundingClientRect();

        const movers = [
          { targets: masthead, depth: 4 },
          { targets: headings, depth: 7 },
          { targets: portals, depth: 13 },
          { targets: ornaments, depth: -8 },
        ].map(({ targets, depth }) => ({
          x: gsap.quickTo(targets, "x", { duration: .8, ease: "power3.out" }),
          y: gsap.quickTo(targets, "y", { duration: .8, ease: "power3.out" }),
          depth,
        }));
        const glowX = glow ? gsap.quickTo(glow, "x", { duration: .9, ease: "power3.out" }) : null;
        const glowY = glow ? gsap.quickTo(glow, "y", { duration: .9, ease: "power3.out" }) : null;

        const move = (event: PointerEvent) => {
          const x = gsap.utils.clamp(-1, 1, ((event.clientX - rect.left) / rect.width - .5) * 2);
          const y = gsap.utils.clamp(-1, 1, ((event.clientY - rect.top) / rect.height - .5) * 2);
          movers.forEach((mover) => { mover.x(x * mover.depth); mover.y(y * mover.depth * .62); });
          glowX?.(event.clientX - rect.left - 190);
          glowY?.(event.clientY - rect.top - 190);
        };
        const refreshRect = () => { rect = page.getBoundingClientRect(); };
        const leave = () => movers.forEach((mover) => { mover.x(0); mover.y(0); });
        page.addEventListener("pointerenter", refreshRect);
        page.addEventListener("pointermove", move, { passive: true });
        page.addEventListener("pointerleave", leave);
        window.addEventListener("resize", refreshRect);
        cleanups.push(() => {
          page.removeEventListener("pointerenter", refreshRect);
          page.removeEventListener("pointermove", move);
          page.removeEventListener("pointerleave", leave);
          window.removeEventListener("resize", refreshRect);
        });
      }

      if (mobile) {
        gsap.utils.toArray<HTMLElement>(".story-window", root).forEach((portal) => {
          gsap.fromTo(portal, { yPercent: 7 }, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: portal.closest(".story-entry"), start: "top bottom", end: "bottom top", scrub: .7 },
          });
        });
      }

      return () => cleanups.forEach((cleanup) => cleanup());
    }, root);

    return () => media.revert();
  }, { scope: rootRef, dependencies: [fitScale], revertOnUpdate: true });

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
      <i className="camera-glow" aria-hidden="true" />
      <header className="topbar">
        <p>A DREAMER&apos;S AI NATIVE LOG</p>
      </header>

      <>
          <section className="masthead">
            <h1>THE MORII EDITION</h1>
            <p>Building AI-native products from model capabilities to everyday utility · Grounded in business thinking, shaped by real life.</p>
          </section>

          <section className="editorial-grid">
            <article className="column column-one">
              <div className="column-heading"><b>COLUMN I</b><h2>AI-NATIVE PRODUCT BUILDER</h2><p>→ turning model capabilities into clear, useful product experiences</p></div>
              <div className="paper-card principle"><h3>✦ AI PRODUCT PRINCIPLES</h3><blockquote>“Reduce interaction cost. Automate the right workflow. Design for the scenario—not the demo.”</blockquote><i className="botanical-sprig principle-sprig" aria-hidden="true"><b /><b /><b /></i></div>
              <div className="paper-card timeline story-entry story-entry--work">
                <StoryWindow character="work" label="OPEN WORK LOG" href="/work-log" ariaLabel="进入 Work Log 工作履历分页" />
                <h3>FIVE STEPS ACROSS AI UNICORNS &amp; TECH GIANTS</h3>
                <div className="timeline-list">
                  {stops.map((stop, index) => <Link key={stop.company} href={`/work-log?frame=${index + 1}`} aria-label={`进入 Work Log，并翻到第 ${index + 1} 张胶卷：${stop.company}`}><i>{String(index + 1).padStart(2, "0")}</i><span><strong>{stop.company}</strong><small>｜ {stop.role}</small></span><time>{stop.period}</time><em>›</em></Link>)}
                </div>
              </div>
            </article>

            <div className="right-columns">
              <div className="upper-grid">
                <article className="column"><div className="column-heading"><b>COLUMN II</b><h2>BUSINESS &amp; PRODUCT SENSE</h2><p>→ finance-trained, product-minded</p></div><div className="paper-card finance"><i className="finance-bookmark" aria-hidden="true" /><h3>▤ &nbsp; SJTU FINANCE BACKGROUND</h3><ul><li><strong>上海交通大学金融本硕</strong><ul><li>安泰&amp;高金，数据分析能力强，有商业敏感度</li></ul></li><li><strong>本科做过投行/投资/商业分析实习</strong><ul><li>对各行各业的商业模式都很好奇</li><li>沟通表达能力强</li></ul></li></ul></div></article>
                <article className="column"><div className="column-heading"><b>COLUMN III</b><h2>LIFE OUTSIDE THE DECK</h2><p>→ things I genuinely enjoy</p></div><section className="paper-card life story-entry story-entry--life"><StoryWindow character="life" label="OPEN LIFE NOTES" href="/life-notes" ariaLabel="进入 Life Notes 生活手记分页" /><h3>◆ LIFE HIGHLIGHTS &amp; FAVORITES</h3><ul><li>✦ <strong>喜欢旅游、摄影、记录、游泳、羽毛球</strong></li><li className="music-line">✦ <strong>爱粤语歌,</strong> 最喜欢杨千嬅的火鸟和再见二丁目 <svg className="life-wave" viewBox="0 0 136 24" aria-hidden="true"><path d="M1 13h13l3-7 5 15 5-19 5 17 4-8 4 4h8l3-7 5 12 5-17 6 18 5-10 5 5h11l4-8 5 13 5-17 5 16 4-7h14" /></svg></li><li>✦ <strong>喜欢足球,</strong> 主队是皇家马德里 ⚽</li><li>✦ <strong>有一个5岁的小比熊,</strong> 她的名字叫瓷宝 🐶</li></ul></section></article>
              </div>

              <section className="gallery paper-card story-entry story-entry--photo">
                <StoryWindow character="photo" label="OPEN PHOTO DIARY" href="/photo-diary" ariaLabel="进入 Photo Diary 3D 照片墙" />
                <header><h3>▣ &nbsp; ✦ DYNAMIC SCENIC ROUTES &amp; CREATIVE RHYTHM ✦</h3></header>
                <div className="polaroid-grid">{displayPhotos.map((photo) => <figure key={photo.id} className="polaroid" style={{ "--polaroid-rotation": `${photo.rotation}deg` } as React.CSSProperties}><i aria-hidden="true" style={{ background: photo.pin }} /><img src={photo.image} alt={photo.title} /><figcaption><strong>{photo.title}</strong></figcaption></figure>)}</div>
                <i className="botanical-sprig gallery-sprig" aria-hidden="true"><b /><b /><b /></i>
              </section>
            </div>
          </section>
      </>
      {reviewMode && annotations.map((note, index) => <button key={note.id} className={`annotation-marker ${note.resolved ? "resolved" : ""}`} style={{ left: `${note.x * 100}%`, top: `${note.y * 100}%` }} onClick={() => setAnnotationPanel(true)} aria-label={`批注 ${index + 1}：${note.text}`}>{index + 1}</button>)}
    </main>
  );

  return (
    <div ref={rootRef} className={`morii-root spirit-experience ${layoutVariant === "wide-column-one" ? "layout-wide-column-one" : ""}`} data-experience-variant="editorial">
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>{paper}</div>
      </div>
      <div className="cinematic-lens" aria-hidden="true" />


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
