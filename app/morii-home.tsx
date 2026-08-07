"use client";

import { ChangeEvent, FormEvent, PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";

gsap.registerPlugin(useGSAP);

type Stop = {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
};

type Photo = {
  id: string;
  title: string;
  tag: string;
  image: string;
  rotation: number;
  pin: string;
  note: string;
  location: string;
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

const defaultPhotos: Photo[] = [
  { id: "park", title: "Autumn Walk", tag: "A LITTLE SUNSHINE", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85", rotation: -2, pin: "#3b82f6", note: "在树影和风里，把忙碌重新折叠成轻盈的一天。", location: "Shanghai · Autumn" },
  { id: "match", title: "Match Night", tag: "HALA MADRID", image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85", rotation: 3, pin: "#ef4444", note: "深夜比赛、旧球衣与一声 Hala Madrid。", location: "Home · Match Night" },
  { id: "lawn", title: "Green Pause", tag: "SLOW AFTERNOON", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=85", rotation: -1, pin: "#eab308", note: "偶尔停在草地上，也是在为下一段路蓄力。", location: "Campus Lawn" },
  { id: "mountain", title: "Scenic Route", tag: "KEEP LOOKING", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85", rotation: 2, pin: "#3b82f6", note: "喜欢绕远路，因为风景常常藏在计划之外。", location: "Somewhere Outside" },
  { id: "cibao", title: "Cibao", tag: "MOMO'S HAPPY DAY", image: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&w=900&q=85", rotation: -3, pin: "#ef4444", note: "五岁的小比熊瓷宝，是家里最柔软的主编。", location: "Home · With Cibao" },
];

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

function StoryWindow({ character, label }: { character: "work" | "life" | "photo"; label: string }) {
  return (
    <div className={`story-window story-window--${character}`} aria-hidden="true">
      <div className={`story-window__character story-window__character--${character}`} />
      <span>{label}</span>
    </div>
  );
}

export function MoriiHome({ layoutVariant = "default" }: { layoutVariant?: "default" | "wide-column-one" }) {
  const [view, setView] = useState<"reading" | "desk">("reading");
  const [edition, setEdition] = useState<"paper" | "carousel">("paper");
  const [selectedStop, setSelectedStop] = useState<Stop | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [guestbook, setGuestbook] = useState(false);
  const [messages, setMessages] = useState<{ name: string; message: string }[]>([]);
  const [playing, setPlaying] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselAuto, setCarouselAuto] = useState(false);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});
  const [desk, setDesk] = useState({ x: 0, y: 0, scale: .82 });
  const [annotating, setAnnotating] = useState(false);
  const [annotationPanel, setAnnotationPanel] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [annotationsReady, setAnnotationsReady] = useState(false);
  const [annotationPoint, setAnnotationPoint] = useState<{ x: number; y: number } | null>(null);
  const [annotationText, setAnnotationText] = useState("");
  const [fitScale, setFitScale] = useState(1);
  const paperRef = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);

  useGSAP(() => {
    const page = paperRef.current;
    if (!page) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".story-window__character", {
        y: -3,
        rotation: (index) => index === 1 ? 1.2 : index === 2 ? -1 : .8,
        duration: (index) => 2.7 + index * .35,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: .2,
      });

      const entries = Array.from(page.querySelectorAll<HTMLElement>(".story-entry"));
      const cleanups = entries.map((entry) => {
        const portal = entry.querySelector<HTMLElement>(".story-window");
        const character = entry.querySelector<HTMLElement>(".story-window__character");
        const enter = () => {
          gsap.to(portal, { y: -5, scale: 1.025, duration: .28, ease: "power2.out", overwrite: "auto" });
          gsap.to(character, { y: -9, rotation: 0, duration: .34, ease: "back.out(1.7)", overwrite: "auto" });
        };
        const leave = () => {
          gsap.to(portal, { y: 0, scale: 1, duration: .24, ease: "power1.out", overwrite: "auto" });
          gsap.to(character, { y: -3, duration: .3, ease: "power1.out", overwrite: "auto" });
        };
        entry.addEventListener("pointerenter", enter);
        entry.addEventListener("pointerleave", leave);
        entry.addEventListener("focusin", enter);
        entry.addEventListener("focusout", leave);
        return () => {
          entry.removeEventListener("pointerenter", enter);
          entry.removeEventListener("pointerleave", leave);
          entry.removeEventListener("focusin", enter);
          entry.removeEventListener("focusout", leave);
        };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });
    return () => motion.revert();
  }, { scope: paperRef });

  useEffect(() => {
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
      if (!page || view !== "reading" || window.innerWidth < 900) {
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
  }, [view, edition, customPhotos, layoutVariant]);

  useEffect(() => {
    if (!carouselAuto) return;
    const timer = window.setInterval(() => setCarouselIndex((n) => (n + 1) % defaultPhotos.length), 2400);
    return () => window.clearInterval(timer);
  }, [carouselAuto]);

  useEffect(() => {
    if (!playing) return;
    const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextCtor();
    const notes = [261.63, 293.66, 329.63, 392, 440];
    let index = 0;
    const play = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[index++ % notes.length];
      gain.gain.setValueAtTime(.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.035, ctx.currentTime + .08);
      gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + 1.1);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 1.15);
    };
    play();
    const timer = window.setInterval(play, 1250);
    return () => { window.clearInterval(timer); void ctx.close(); };
  }, [playing]);

  const displayPhotos = useMemo(() => defaultPhotos.map((photo) => ({ ...photo, image: customPhotos[photo.id] || photo.image })), [customPhotos]);

  const replacePhoto = (event: ChangeEvent<HTMLInputElement>, id: string) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", .82);
        const next = { ...customPhotos, [id]: compressed };
        try {
          localStorage.setItem("morii-custom-photos", JSON.stringify(next));
          setCustomPhotos(next);
          setSelectedPhoto((current) => current ? { ...current, image: compressed } : current);
        } catch {
          window.alert("图片容量超过浏览器本地存储限制，请换一张更小的图片后重试。");
        }
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const submitGuestbook = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "Anonymous").trim();
    const message = String(data.get("message") || "").trim();
    if (!message) return;
    setMessages((items) => [{ name, message }, ...items]);
    event.currentTarget.reset();
  };

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (view !== "desk" || (event.target as HTMLElement).closest("button,input,label")) return;
    drag.current = { x: desk.x, y: desk.y, startX: event.clientX, startY: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setDesk((current) => ({ ...current, x: drag.current!.x + event.clientX - drag.current!.startX, y: drag.current!.y + event.clientY - drag.current!.startY }));
  };
  const pointerUp = () => { drag.current = null; };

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
        <nav aria-label="首页功能">
          <button className={edition === "carousel" ? "active" : ""} onClick={() => setEdition((value) => value === "paper" ? "carousel" : "paper")}><Icon>▱</Icon>{edition === "paper" ? "✨ 3D Space Carousel" : "📰 Broadsheet Newspaper"}</button>
          <button onClick={() => setView((value) => value === "reading" ? "desk" : "reading")}><Icon>▦</Icon>{view === "reading" ? "Broadsheet Desk" : "Reading View"}</button>
          <button className={playing ? "active music" : ""} onClick={() => setPlaying((value) => !value)}><Icon>♫</Icon>粤语歌</button>
          <button className="dark" onClick={() => setGuestbook(true)}><Icon>♡</Icon>Guestbook</button>
        </nav>
      </header>

      {edition === "carousel" ? (
        <section className="coverflow" aria-label="3D Space Carousel">
          <div className="coverflow-heading"><span>THE MORII ARCHIVE · 3D EDITION</span><b>{String(carouselIndex + 1).padStart(2, "0")} / 05</b></div>
          <div className="coverflow-stage">
            {displayPhotos.map((photo, index) => {
              let offset = index - carouselIndex;
              if (offset > 2) offset -= displayPhotos.length;
              if (offset < -2) offset += displayPhotos.length;
              return <button key={photo.id} className="cover-card" aria-label={`查看 ${photo.title}`} onClick={() => setCarouselIndex(index)} style={{ "--offset": offset } as React.CSSProperties}><img src={photo.image} alt="" /><span>{photo.tag}</span><strong>{photo.title}</strong></button>;
            })}
          </div>
          <div className="coverflow-controls"><button onClick={() => setCarouselIndex((carouselIndex + 4) % 5)}>← PREV</button><button className={carouselAuto ? "active" : ""} onClick={() => setCarouselAuto((value) => !value)}>{carouselAuto ? "Ⅱ PAUSE" : "▶ AUTOPLAY"}</button><button onClick={() => setCarouselIndex((carouselIndex + 1) % 5)}>NEXT →</button></div>
        </section>
      ) : (
        <>
          <section className="masthead">
            <h1>THE MORII EDITION</h1>
            <p>Building AI-native products from model capabilities to everyday utility · Grounded in business thinking, shaped by real life.</p>
          </section>

          <section className="editorial-grid">
            <article className="column column-one">
              <div className="column-heading"><b>COLUMN I</b><h2>AI-NATIVE PRODUCT BUILDER</h2><p>→ turning model capabilities into clear, useful product experiences</p></div>
              <div className="paper-card principle"><h3>✦ AI PRODUCT PRINCIPLES</h3><blockquote>“Reduce interaction cost. Automate the right workflow. Design for the scenario—not the demo.”</blockquote></div>
              <div className="paper-card timeline story-entry story-entry--work">
                <Link className="story-hitbox" href="/work-log" aria-label="进入 Work Log 工作履历分页" />
                <StoryWindow character="work" label="WORK LOG" />
                <h3><span>⌘ &nbsp; FIVE STEPS ACROSS AI UNICORNS &amp; TECH GIANTS</span><Link href="/work-log">OPEN WORK LOG →</Link></h3>
                {stops.map((stop) => <button key={stop.company} onClick={() => setSelectedStop(stop)}><i /><span><strong>{stop.company}</strong><small>｜ {stop.role}</small></span><time>{stop.period}</time><em>›</em></button>)}
              </div>
            </article>

            <div className="right-columns">
              <div className="upper-grid">
                <article className="column"><div className="column-heading"><b>COLUMN II</b><h2>BUSINESS &amp; PRODUCT SENSE</h2><p>→ finance-trained, product-minded</p></div><div className="paper-card finance"><h3>▤ &nbsp; SJTU FINANCE BACKGROUND</h3><ul><li><strong>上海交通大学金融本硕</strong><ul><li>安泰&amp;高金，数据分析能力强，有商业敏感度</li></ul></li><li><strong>本科做过投行/投资/商业分析实习</strong><ul><li>对各行各业的商业模式都很好奇</li><li>沟通表达能力强</li></ul></li></ul></div></article>
                <article className="column"><div className="column-heading"><b>COLUMN III</b><h2>LIFE OUTSIDE THE DECK</h2><p>→ things I genuinely enjoy</p></div><Link href="/life-notes" className="paper-card life story-entry story-entry--life" aria-label="进入 Life Notes 生活手记分页"><StoryWindow character="life" label="LIFE NOTES" /><h3><span>◉ &nbsp; LIFE HIGHLIGHTS &amp; FAVORITES</span><em>LIFE NOTES →</em></h3><ul><li>✦ <strong>喜欢旅游、摄影、记录、游泳、羽毛球,</strong> 好奇心永远炽热且不设限</li><li className="music-line">✦ <strong>爱粤语歌,</strong> 最喜欢杨千嬅的火鸟和再见二丁目</li><li>✦ <strong>喜欢足球,</strong> 主队是皇家马德里 ⚽</li><li>✦ <strong>有一个5岁的小比熊,</strong> 她的名字叫瓷宝 🐶</li></ul></Link></article>
              </div>

              <section className="gallery paper-card story-entry story-entry--photo">
                <Link className="story-hitbox" href="/photo-diary" aria-label="进入 Photo Diary 照片日记分页" />
                <StoryWindow character="photo" label="PHOTO DIARY" />
                <header><h3>📷 &nbsp; ✦ DYNAMIC SCENIC ROUTES &amp; CREATIVE RHYTHM ✦</h3><Link href="/photo-diary">PHOTO DIARY →</Link></header>
                <div className="polaroid-grid">{displayPhotos.map((photo) => <button key={photo.id} className="polaroid" style={{ transform: `rotate(${photo.rotation}deg)` }} onClick={() => setSelectedPhoto(photo)}><i style={{ background: photo.pin }} /><img src={photo.image} alt={photo.title} /><strong>{photo.title}</strong></button>)}</div>
              </section>
            </div>
          </section>
        </>
      )}
      {annotations.map((note, index) => <button key={note.id} className={`annotation-marker ${note.resolved ? "resolved" : ""}`} style={{ left: `${note.x * 100}%`, top: `${note.y * 100}%` }} onClick={() => setAnnotationPanel(true)} aria-label={`批注 ${index + 1}：${note.text}`}>{index + 1}</button>)}
    </main>
  );

  return (
    <div className={`morii-root ${layoutVariant === "wide-column-one" ? "layout-wide-column-one" : ""}`}>
      {view === "desk" && <div className="desk-tools"><button onClick={() => setDesk((d) => ({ ...d, scale: Math.min(1.25, d.scale + .08) }))}>＋</button><button onClick={() => setDesk((d) => ({ ...d, scale: Math.max(.45, d.scale - .08) }))}>−</button><button onClick={() => setDesk({ x: 0, y: 0, scale: .82 })}>RESET</button><span>CLICK &amp; DRAG THE DESK</span></div>}
      <div className={view === "desk" ? "desk-canvas" : "reading-canvas"} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
        <div className={view === "desk" ? "desk-paper" : "reading-paper"} style={view === "desk" ? { transform: `translate(${desk.x}px, ${desk.y}px) scale(${desk.scale})` } : { "--fit-scale": fitScale } as React.CSSProperties}>{paper}</div>
      </div>

      {selectedStop && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelectedStop(null); }}><section className="modal stop-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setSelectedStop(null)}>×</button><span className="modal-label">AI &amp; BUSINESS STOP · {selectedStop.period}</span><h2>{selectedStop.company}</h2><h3>{selectedStop.role}</h3><p>{selectedStop.description}</p><ul>{selectedStop.highlights.map((item) => <li key={item}>✦ {item}</li>)}</ul><div className="tags">{selectedStop.stack.map((item) => <span key={item}>{item}</span>)}</div><button className="modal-action" onClick={() => setSelectedStop(null)}>BACK TO THE EDITION</button></section></div>}

      {selectedPhoto && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelectedPhoto(null); }}><section className="modal photo-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setSelectedPhoto(null)}>×</button><span className="modal-label">{selectedPhoto.tag}</span><h2>{selectedPhoto.title}</h2><img src={selectedPhoto.image} alt={selectedPhoto.title} /><blockquote>“{selectedPhoto.note}”</blockquote><footer><span>{selectedPhoto.location}</span><label>📷 替换照片<input hidden type="file" accept="image/*" onChange={(e) => replacePhoto(e, selectedPhoto.id)} /></label></footer></section></div>}

      {guestbook && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setGuestbook(false); }}><section className="modal guestbook-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setGuestbook(false)}>×</button><span className="modal-label">THE MORII EDITION · READER&apos;S CORNER</span><h2>LEAVE A NOTE</h2><p>谢谢你读到这里。留下一句话，作为这份报纸下一版的边角批注。</p><form onSubmit={submitGuestbook}><label>YOUR NAME<input name="name" placeholder="Anonymous" /></label><label>YOUR MESSAGE<textarea name="message" required placeholder="Write something warm..." /></label><button className="modal-action">PIN TO THE BOARD →</button></form>{messages.length > 0 && <div className="message-list">{messages.map((message, index) => <blockquote key={`${message.name}-${index}`}>“{message.message}” <cite>— {message.name}</cite></blockquote>)}</div>}</section></div>}


      <div className="annotation-toolbar">
        <button className={annotating ? "active" : ""} onClick={() => { setAnnotating((value) => !value); setAnnotationPanel(true); }}>{annotating ? "退出批注" : "✎ 批注"}</button>
        <button onClick={() => setAnnotationPanel((value) => !value)}>批注列表 {annotations.length > 0 ? `(${annotations.length})` : ""}</button>
      </div>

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
