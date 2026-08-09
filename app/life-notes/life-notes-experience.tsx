"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChapterTitleBar } from "../chapter-title-bar";
import { LifeTypewriter } from "./life-typewriter";
import { MusicPlayer } from "./music-player";
import { PhotoStack, type StackPhoto } from "./photo-stack";

type LifeId = "football" | "record" | "ticket" | "cibao";

type LifeNote = {
  id: LifeId;
  artwork: string;
  alt: string;
  glow: string;
  title: string;
  copy: string;
  photos?: StackPhoto[];
};

const lifeNotes: LifeNote[] = [
  {
    id: "football",
    artwork: "/life-football-romantic-v2.png",
    alt: "手绘黑白足球",
    glow: "#d9c2d2",
    title: "把期待留到终场哨",
    copy: "主队是皇家马德里。喜欢足球，是因为终场哨响前，局面永远还没有被写死；那些补时、逆转和远征，把‘相信’变成一件很具体的事。",
    photos: [
      { src: "/life-notes/football-1.jpg", alt: "2024 年皇家马德里温布利巴士插画" },
      { src: "/life-notes/football-2.jpg", alt: "皇家马德里球员在球场庆祝" },
      { src: "/life-notes/football-3.jpg", alt: "克罗地亚球迷挥舞国旗" },
      { src: "/life-notes/football-4.jpg", alt: "写给皇家马德里的欧冠决赛寄语" },
    ],
  },
  {
    id: "record",
    artwork: "/life-record-romantic-v2.png",
    alt: "粉色唱片标签的手绘黑胶",
    glow: "#e3bcc6",
    title: "粤语歌替时间留声",
    copy: "粤语歌像一套私人时间坐标。杨千嬅的《火鸟》和《再见二丁目》总在歌单最前面，也把不同年份的心情重新送回耳边。",
    photos: [
      { src: "/life-notes/record-1.jpg", alt: "杨千嬅演唱会的深蓝色舞台" },
      { src: "/life-notes/record-2.jpg", alt: "夜晚的芬梨道" },
      { src: "/life-notes/record-3.jpg", alt: "杨千嬅演唱会现场" },
    ],
  },
  {
    id: "ticket",
    artwork: "/life-ticket-romantic-v2.png",
    alt: "带粉色蝴蝶结的手绘机票",
    glow: "#c7d8e3",
    title: "下一程，写在登机牌背面",
    copy: "喜欢旅行、摄影和记录。机票不是为了抵达一个更远的地方，而是提醒自己不断换一种视角，看天气、街道和陌生人的日常。",
  },
  {
    id: "cibao",
    artwork: "/life-cibao-romantic-v2.png",
    alt: "戴粉色蝴蝶结的手绘白色比熊",
    glow: "#f0c9cc",
    title: "瓷宝，五岁的生活主编",
    copy: "瓷宝是一只五岁的小比熊。她负责把忙碌切成散步、摸摸头和突然大笑的短句，也让每一天都保留一点柔软的版面。",
    photos: [
      { src: "/life-notes/cibao-1.jpg", alt: "坐在粉色推车里的瓷宝" },
      { src: "/life-notes/cibao-2.jpg", alt: "在绿色椅子上被摸鼻子的瓷宝" },
      { src: "/life-notes/cibao-3.jpg", alt: "被抱在怀里的瓷宝" },
      { src: "/life-notes/cibao-4.jpg", alt: "头顶红苹果的瓷宝" },
    ],
  },
];

function ObjectVisual({ note }: { note: LifeNote }) {
  return <span className="life-object__visual"><img src={note.artwork} alt={note.alt} /></span>;
}

export function LifeNotesExperience({ embedded = false }: { embedded?: boolean }) {
  const [hoveredId, setHoveredId] = useState<LifeId | null>(null);
  const [selectedId, setSelectedId] = useState<LifeId | null>(null);
  const [fitScale, setFitScale] = useState(1);
  const paperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const objectRefs = useRef<Partial<Record<LifeId, HTMLElement>>>({});

  useEffect(() => {
    const fitToScreen = () => {
      if (!paperRef.current || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const availableHeight = Math.max(620, window.innerHeight - 36);
      const availableWidth = Math.max(900, window.innerWidth - 20);
      setFitScale(Math.max(.52, Math.floor(Math.min(1, availableHeight / 900, availableWidth / 1680) * 1000) / 1000));
    };
    const frame = window.requestAnimationFrame(fitToScreen);
    window.addEventListener("resize", fitToScreen);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", fitToScreen);
    };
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

  const previewId = hoveredId ?? selectedId;
  const activeNote = lifeNotes.find((note) => note.id === previewId);

  return (
    <div className={`morii-root life-notes-root${embedded ? " chapter-embedded chapter-embedded--life" : ""}`}>
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>
          <main ref={paperRef} className="life-remix" style={{ "--life-glow": activeNote?.glow ?? "#ead5d1" } as React.CSSProperties}>
            {!embedded && <header className="life-remix__topbar">
              <Link href="/">← THE MORII EDITION</Link>
              <span>COLUMN III · LIFE NOTES</span>
              <span>ISSUE 01 · PERSONAL ARCHIVE</span>
            </header>}

            <ChapterTitleBar
              number="02"
              tone="life"
              eyebrow="LIFE NOTES"
              folio="THE SUNDAY INSERT · P.03"
              title="LIFE,"
              accentTitle="OFF THE CLOCK"
              titleId="life-remix-title"
              description="The softer evidence of a life being lived—hover to read, click to keep."
            />

            <section ref={stageRef} className="life-object-stage" aria-label="四件私藏物件的互动舞台">
              <div className="life-object-stage__objects">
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
                        <ObjectVisual note={note} />
                      </button>
                    </article>
                  );
                })}
              </div>

              <section className={`life-detail${activeNote ? ` life-detail--${activeNote.id}` : " is-empty"}`} aria-live="polite">
                {activeNote ? (
                  <>
                    <div className="life-detail__copy">
                      <p className="life-detail__kicker">{selectedId === activeNote.id ? "PINNED NOTE" : "FIELD NOTE"} · {activeNote.id.toUpperCase()}</p>
                      <h2>{activeNote.title}</h2>
                      <LifeTypewriter key={activeNote.id} text={activeNote.copy} instant={selectedId === activeNote.id} />
                    </div>
                    {activeNote.photos && <div className="life-detail__media"><PhotoStack key={activeNote.id} photos={activeNote.photos} /></div>}
                    {activeNote.id === "record" && <MusicPlayer />}
                  </>
                ) : (
                  <div className="life-detail__prompt"><span>01—04</span><p>把鼠标停在一件物品上，读一段生活旁注。<br />点击后，故事和照片会留在版面上。</p></div>
                )}
              </section>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
