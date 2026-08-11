"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChapterLoading } from "../chapter-loading";
import { ChapterTitleBar } from "../chapter-title-bar";
import { useLongExpEmbedded } from "../use-long-exp-embedded";
import { LifeTypewriter } from "./life-typewriter";
import { MusicPlayer } from "./music-player";
import { PhotoStack, type StackPhoto } from "./photo-stack";

type LifeId = "football" | "record" | "ticket" | "cibao";

type LifeNote = {
  id: LifeId;
  artwork: string;
  alt: string;
  glow: string;
  label?: string;
  title: string;
  copy: string;
  photos?: StackPhoto[];
};

const lifeNotes: LifeNote[] = [
  {
    id: "football",
    artwork: "/life-football-romantic-v2.webp",
    alt: "手绘黑白足球",
    glow: "#d9c2d2",
    title: "皇马x足球",
    copy: "本科毕业论文答辩版的致谢里，我很认真地写过：\n\n“谢谢皇家马德里。你们让我始终有期待，许愿我会在不久的将来踏足伯纳乌。”\n\n那时距离欧冠决赛还有66小时。现在回头看，喜欢皇马大概就是这样。见过补时、逆转，也见过0–4以后第二天照常生活（但还是会痛）。我喜欢的从来不只是赢球，是无论眼下怎样，总还有下一场值得等。",
    photos: [
      { src: "/life-notes/football-1.jpg", alt: "2024 年皇家马德里温布利巴士插画" },
      { src: "/life-notes/football-2.jpg", alt: "皇家马德里球员在球场庆祝" },
      { src: "/life-notes/football-3.jpg", alt: "克罗地亚球迷挥舞国旗" },
      { src: "/life-notes/football-4.jpg", alt: "写给皇家马德里的欧冠决赛寄语" },
    ],
  },
  {
    id: "record",
    artwork: "/life-record-romantic-v2.webp",
    alt: "粉色唱片标签的手绘黑胶",
    glow: "#e3bcc6",
    label: "MUSIC",
    title: "港乐xMiariam",
    copy: "杨千嬅是我最喜欢的歌手。\n\n我很早就习惯用歌记事情。某一年的夏天、香港回机场的路、出租车里突然响起的粤语歌，后来都和旋律长在了一起。\n\n港乐很少把情绪讲得太满。一句词拐几个弯，真正介意的东西还藏在后面。听得久了，我好像也越来越能感受到那些没有直接说出口的部分。",
    photos: [
      { src: "/life-notes/record-1.jpg", alt: "杨千嬅演唱会的深蓝色舞台" },
      { src: "/life-notes/record-2.jpg", alt: "夜晚的芬梨道" },
      { src: "/life-notes/record-3.jpg", alt: "杨千嬅演唱会现场" },
    ],
  },
  {
    id: "ticket",
    artwork: "/life-ticket-romantic-v2.webp",
    alt: "带粉色蝴蝶结的手绘机票",
    glow: "#c7d8e3",
    title: "旅行",
    copy: "我喜欢旅行，喜欢感受每座城市的呼吸。\n\n喜欢陌生的天气、街道和日常，也喜欢某一天突然发现，原来生活还可以这样展开。",
  },
  {
    id: "cibao",
    artwork: "/life-cibao-romantic-v2.webp",
    alt: "戴粉色蝴蝶结的手绘白色比熊",
    glow: "#f0c9cc",
    title: "瓷宝",
    copy: "瓷宝五岁了。和小狗生活很久，会发现她其实每天都在说很多话：今天想靠近一点，哪里不舒服，什么时候只需要安安静静陪着。\n\n我很爱她，高山低谷。",
    photos: [
      { src: "/life-notes/cibao-1.jpg", alt: "坐在粉色推车里的瓷宝" },
      { src: "/life-notes/cibao-2.jpg", alt: "在绿色椅子上被摸鼻子的瓷宝" },
      { src: "/life-notes/cibao-3.jpg", alt: "被抱在怀里的瓷宝" },
      { src: "/life-notes/cibao-4.jpg", alt: "头顶红苹果的瓷宝" },
    ],
  },
];

function ObjectVisual({ note, onReady }: { note: LifeNote; onReady: () => void }) {
  return <span className="life-object__visual"><img src={note.artwork} alt={note.alt} loading="eager" fetchPriority="high" decoding="async" onLoad={onReady} onError={onReady} /></span>;
}

const pixelCursorFill = [
  [1,1],[1,2],[2,2],[1,3],[2,3],[3,3],[1,4],[2,4],[3,4],[4,4],
  [1,5],[2,5],[3,5],[4,5],[5,5],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],
  [1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],
  [1,9],[2,9],[3,9],[4,9],[5,9],[1,10],[2,10],[4,10],[5,10],[1,11],[5,11],[6,11],[6,12],[7,12],[7,13],
];

const pixelCursorOutline = [
  [0,0],[0,1],[2,1],[0,2],[3,2],[0,3],[4,3],[0,4],[5,4],[0,5],[6,5],[0,6],[7,6],[0,7],[8,7],[0,8],[9,8],
  [0,9],[6,9],[7,9],[8,9],[9,9],[0,10],[3,10],[6,10],[0,11],[2,11],[4,11],[7,11],[0,12],[1,12],[5,12],[8,12],
  [6,13],[8,13],[7,14],[8,14],
];

function PixelCursor() {
  return (
    <svg className="life-pixel-cursor" viewBox="0 0 40 60" shapeRendering="crispEdges" aria-hidden="true">
      {pixelCursorFill.map(([x,y]) => <rect key={`f-${x}-${y}`} x={x * 4} y={y * 4} width="4" height="4" className="life-pixel-cursor__fill" />)}
      {pixelCursorOutline.map(([x,y]) => <rect key={`o-${x}-${y}`} x={x * 4} y={y * 4} width="4" height="4" className="life-pixel-cursor__outline" />)}
    </svg>
  );
}

export function LifeNotesExperience({ embedded: initialEmbedded = false }: { embedded?: boolean }) {
  const embedded = useLongExpEmbedded(initialEmbedded);
  const [hoveredId, setHoveredId] = useState<LifeId | null>(null);
  const [selectedId, setSelectedId] = useState<LifeId | null>(null);
  const [fitScale, setFitScale] = useState(1);
  const [readyArtworkIds, setReadyArtworkIds] = useState<Set<LifeId>>(new Set());
  const paperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const objectRefs = useRef<Partial<Record<LifeId, HTMLElement>>>({});

  useLayoutEffect(() => {
    const fitToScreen = () => {
      if (!paperRef.current || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const container = embedded ? paperRef.current.closest<HTMLElement>(".reading-canvas") : null;
      const availableHeight = embedded && container ? container.clientHeight : Math.max(620, window.innerHeight - 36);
      const availableWidth = embedded && container ? container.clientWidth : Math.max(900, window.innerWidth - 20);
      setFitScale(Math.max(.52, Math.floor(Math.min(1, availableHeight / 900, availableWidth / 1680) * 1000) / 1000));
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
  }, [embedded]);

  useEffect(() => {
    let cancelled = false;
    Promise.all(lifeNotes.map((note) => new Promise<LifeId>((resolve) => {
      const image = new Image();
      const finish = () => resolve(note.id);
      image.onload = finish;
      image.onerror = finish;
      image.src = note.artwork;
      if (image.complete) finish();
    }))).then((ids) => {
      if (!cancelled) setReadyArtworkIds(new Set(ids));
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    for (const note of lifeNotes) {
      const firstPhoto = note.photos?.[0];
      if (!firstPhoto) continue;
      const image = new Image();
      image.src = firstPhoto.src;
    }
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - .5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - .5) * 2;
    };
    const onPointerLeave = () => { targetX = 0; targetY = 0; };
    const tick = () => {
      currentX += (targetX - currentX) * .1;
      currentY += (targetY - currentY) * .1;
      const stageWidth = Math.max(stage.clientWidth, 1);
      const stageHeight = Math.max(stage.clientHeight, 1);
      for (const [index, note] of lifeNotes.entries()) {
        const object = objectRefs.current[note.id];
        if (!object) continue;
        const centerX = (object.offsetLeft + object.offsetWidth / 2) / stageWidth * 2 - 1;
        const centerY = (object.offsetTop + object.offsetHeight / 2) / stageHeight * 2 - 1;
        const dx = targetX - centerX;
        const dy = targetY - centerY;
        const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 1.3);
        const direction = index % 2 ? -1 : 1;
        object.style.setProperty("--magnet-x", `${dx * influence * 10 * direction}px`);
        object.style.setProperty("--magnet-y", `${dy * influence * 8}px`);
        object.style.setProperty("--magnet-rotate", `${(dy - dx) * influence * 2 * direction}deg`);
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const previewId = selectedId ?? hoveredId;
  const activeNote = lifeNotes.find((note) => note.id === previewId);
  const artworksReady = readyArtworkIds.size === lifeNotes.length;

  return (
    <div className={`morii-root life-notes-root${embedded ? " chapter-embedded chapter-embedded--life" : ""}`}>
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>
          <main ref={paperRef} className="life-remix" style={{ "--life-glow": activeNote?.glow ?? "#ead5d1" } as React.CSSProperties}>
            {!embedded && <header className="life-remix__topbar">
              <Link href="/">← THE MORII EDITION</Link>
              <span>COLUMN III · LIFE NOTES</span>
              <span>PERSONAL ARCHIVE · ISSUE 01</span>
            </header>}

            <ChapterTitleBar
              number="02"
              tone="life"
              eyebrow="LIFE NOTES"
              folio="THE MORII EDITION · PAGE 03"
              title="LIFE,"
              accentTitle="OFF THE CLOCK"
              titleId="life-remix-title"
              description="THE THINGS I LOVE HAVE QUIETLY SHAPED THE WAY I SEE."
            />

            <section ref={stageRef} className="life-object-stage" aria-label="四件私藏物件的互动舞台">
              {!previewId && (
                <aside className="life-interaction-guide" aria-label="Hover it">
                  <span className="life-interaction-guide__icon" aria-hidden="true">
                    <PixelCursor />
                  </span>
                  <span className="life-interaction-guide__copy">
                    <strong aria-hidden="true">
                      {"HOVER IT".split("").map((character, index) => <i key={`${character}-${index}`}>{character === " " ? "\u00a0" : character}</i>)}
                    </strong>
                  </span>
                </aside>
              )}
              <div className="life-object-stage__objects" data-artworks-ready={artworksReady ? "true" : "false"}>
                {lifeNotes.map((note) => {
                  const active = previewId === note.id;
                  const selected = selectedId === note.id;
                  const dimmed = Boolean(selectedId && !selected && hoveredId !== note.id);
                  return (
                    <article
                      key={note.id}
                      ref={(node) => { if (node) objectRefs.current[note.id] = node; }}
                      className={`life-object life-object--${note.id}${active ? " is-active" : ""}${selected ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}`}
                      onMouseEnter={() => setHoveredId(note.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <button
                        type="button"
                        className="life-object__trigger"
                        aria-pressed={selected}
                        aria-label={`查看${note.alt}的故事`}
                        onFocus={() => setHoveredId(note.id)}
                        onBlur={() => setHoveredId(null)}
                        onClick={() => setSelectedId(note.id)}
                      >
                        <ObjectVisual note={note} onReady={() => setReadyArtworkIds((current) => current.has(note.id) ? current : new Set(current).add(note.id))} />
                      </button>
                    </article>
                  );
                })}
              </div>

              {activeNote && <section className={`life-detail life-detail--${activeNote.id}`} aria-live="polite">
                  <>
                    <div className="life-detail__copy">
                      <p className="life-detail__kicker">{selectedId === activeNote.id ? "PINNED NOTE" : "FIELD NOTE"} · {activeNote.label ?? activeNote.id.toUpperCase()}</p>
                      <h2>{activeNote.title}</h2>
                      <LifeTypewriter key={activeNote.id} text={activeNote.copy} instant={selectedId === activeNote.id} />
                    </div>
                    {activeNote.photos && <div className="life-detail__media"><PhotoStack key={activeNote.id} photos={activeNote.photos} /></div>}
                    {activeNote.id === "record" && <MusicPlayer />}
                  </>
              </section>}
            </section>
          </main>
        </div>
      </div>
      {!artworksReady && <ChapterLoading label="02 / LIFE" />}
    </div>
  );
}
