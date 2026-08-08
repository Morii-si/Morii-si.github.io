"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type LifeId = "football" | "record" | "ticket" | "cibao";

type LifeNote = {
  id: LifeId;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  artwork: string;
  alt: string;
  glow: string;
};

const lifeNotes: LifeNote[] = [
  {
    id: "football", index: "01", eyebrow: "MATCH NIGHT · MADRID", title: "足球", subtitle: "Hala Madrid, y nada más.",
    body: "我喜欢足球里的速度、判断与默契。主队是皇家马德里——重要比赛值得认真熬夜，也值得为一次漂亮的配合反复回看。",
    image: "/life-football.jpg", artwork: "/life-football-romantic-v2.png", alt: "手绘黑白足球", glow: "#d9c2d2",
  },
  {
    id: "record", index: "02", eyebrow: "SIDE A · NOW PLAYING", title: "粤语歌", subtitle: "《火鸟》 / 《再见二丁目》",
    body: "最喜欢杨千嬅。粤语歌像一条私人时间线，把城市、旧朋友和没说完的话，一起收进唱片的纹路里。",
    image: "/life-music.jpg", artwork: "/life-record-romantic-v2.png", alt: "粉色唱片标签的手绘黑胶", glow: "#e3bcc6",
  },
  {
    id: "ticket", index: "03", eyebrow: "GATE OPEN · KEEP LOOKING", title: "机票", subtitle: "Window seat, scenic route.",
    body: "我喜欢旅行、摄影和绕远路。比起打卡，更想记住陌生城市的光、飞机落地前的云，以及计划之外遇见的小事。",
    image: "/life-travel.jpg", artwork: "/life-ticket-romantic-v2.png", alt: "带粉色蝴蝶结的手绘机票", glow: "#c7d8e3",
  },
  {
    id: "cibao", index: "04", eyebrow: "EDITOR IN CHIEF · AGE 5", title: "瓷宝", subtitle: "Small dog, very big opinions.",
    body: "五岁的小比熊，也是家里最柔软、最有原则的主编。她负责提醒我：再忙，也要散步、晒太阳，并且认真欢迎每个回家的人。",
    image: "/life-cibao.png", artwork: "/life-cibao-romantic-v2.png", alt: "戴粉色蝴蝶结的手绘白色比熊", glow: "#f0c9cc",
  },
];

function ObjectVisual({ note }: { note: LifeNote }) {
  return <span className="life-object__visual"><img src={note.artwork} alt={note.alt} /></span>;
}

export function LifeNotesExperience() {
  const [activeId, setActiveId] = useState<LifeId | null>(null);
  const [pinnedId, setPinnedId] = useState<LifeId | null>(null);
  const [orbitId, setOrbitId] = useState<LifeId | null>(null);
  const [pressingId, setPressingId] = useState<LifeId | null>(null);
  const stageRef = useRef<HTMLElement>(null);
  const objectRefs = useRef<Partial<Record<LifeId, HTMLElement>>>({});
  const pressTimer = useRef<number | null>(null);
  const heldId = useRef<LifeId | null>(null);
  const orbitRef = useRef<LifeId | null>(null);

  const clearPress = useCallback(() => {
    if (pressTimer.current !== null) window.clearTimeout(pressTimer.current);
    pressTimer.current = null;
    setPressingId(null);
  }, []);

  useEffect(() => {
    orbitRef.current = orbitId;
  }, [orbitId]);

  useEffect(() => () => clearPress(), [clearPress]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let stageRect: DOMRect | null = null;

    const setNeutral = () => {
      targetX = 0;
      targetY = 0;
    };
    const onPointerMove = (event: PointerEvent) => {
      stageRect = stage.getBoundingClientRect();
      targetX = ((event.clientX - stageRect.left) / stageRect.width - .5) * 2;
      targetY = ((event.clientY - stageRect.top) / stageRect.height - .5) * 2;
    };
    const onPointerLeave = setNeutral;
    const tick = () => {
      currentX += (targetX - currentX) * .1;
      currentY += (targetY - currentY) * .1;
      const orbit = Boolean(orbitRef.current);
      stage.style.setProperty("--stage-rx", `${orbit ? currentY * -8 : currentY * -3.2}deg`);
      stage.style.setProperty("--stage-ry", `${orbit ? currentX * 10 : currentX * 4.5}deg`);
      if (stageRect) {
        const stageWidth = Math.max(stage.clientWidth, 1);
        const stageHeight = Math.max(stage.clientHeight, 1);
        for (const [index, note] of lifeNotes.entries()) {
          const object = objectRefs.current[note.id];
          if (!object) continue;
          // Measure from the untransformed layout anchor. Reading the animated
          // screen rectangle here creates a feedback loop: each magnetic move
          // changes the next frame's input and makes the hover boundary wobble.
          const centerX = (object.offsetLeft + object.offsetWidth / 2) / stageWidth * 2 - 1;
          const centerY = (object.offsetTop + object.offsetHeight / 2) / stageHeight * 2 - 1;
          const dx = targetX - centerX;
          const dy = targetY - centerY;
          const distance = Math.hypot(dx, dy);
          const influence = orbit ? 0 : Math.max(0, 1 - distance / 1.3);
          const direction = index % 2 ? -1 : 1;
          object.style.setProperty("--magnet-x", `${dx * influence * 13 * direction}px`);
          object.style.setProperty("--magnet-y", `${dy * influence * 11}px`);
          object.style.setProperty("--magnet-rotate", `${(dy - dx) * influence * 2.6 * direction}deg`);
        }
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

  const activate = (id: LifeId) => setActiveId(id);
  const leave = () => setActiveId(pinnedId);
  const toggle = (id: LifeId) => {
    if (heldId.current === id) {
      heldId.current = null;
      return;
    }
    const next = pinnedId === id ? null : id;
    setPinnedId(next);
    setActiveId(next);
  };
  const beginPress = (event: React.PointerEvent<HTMLButtonElement>, id: LifeId) => {
    if (event.button !== 0 || orbitId) return;
    try { event.currentTarget.setPointerCapture?.(event.pointerId); } catch { /* synthetic pointers have no capture target */ }
    activate(id);
    setPressingId(id);
    pressTimer.current = window.setTimeout(() => {
      heldId.current = id;
      setOrbitId(id);
      setPinnedId(id);
      setActiveId(id);
      setPressingId(null);
      pressTimer.current = null;
    }, 800);
  };
  const leaveOrbit = () => {
    setOrbitId(null);
    setNeutralMotion();
  };
  const setNeutralMotion = () => {
    const stage = stageRef.current;
    stage?.style.setProperty("--stage-rx", "0deg");
    stage?.style.setProperty("--stage-ry", "0deg");
  };
  const activeNote = lifeNotes.find((note) => note.id === activeId);

  return (
    <main className={`life-remix${orbitId ? " is-orbit-mode" : ""}`} style={{ "--life-glow": activeNote?.glow ?? "#ead5d1" } as React.CSSProperties}>
      <header className="life-remix__topbar">
        <Link href="/">← THE MORII EDITION</Link>
        <span>COLUMN III · LIFE NOTES</span>
        <span>ISSUE 01 · PERSONAL ARCHIVE</span>
      </header>

      <section className="life-remix__masthead" aria-labelledby="life-remix-title">
        <div><p>THE THINGS THAT KEEP ME CURIOUS</p><h1 id="life-remix-title">LIFE, OFF THE CLOCK</h1></div>
        <blockquote>工作之外，我把喜欢的东西留在手边。<br /><i>Four small objects, four ways of staying alive to the world.</i></blockquote>
        <span aria-hidden="true">PRIVATE COLLECTION · 2026</span>
      </section>

      <section ref={stageRef} className="life-object-stage" aria-label="生活物件收藏：悬停、聚焦或点击查看手记">
        <div className="life-object-stage__legend">HOVER · FOCUS · HOLD TO ENTER FOCUS</div>
        <div className="life-object-stage__axis" aria-hidden="true"><i /><i /><i /><i /></div>
        {orbitId && <button type="button" className="life-orbit-exit" onClick={leaveOrbit}>× EXIT FOCUS</button>}

        {lifeNotes.map((note) => {
          const active = activeId === note.id;
          const dimmed = Boolean(activeId && !active);
          return (
            <article
              key={note.id}
              ref={(node) => { if (node) objectRefs.current[note.id] = node; }}
              className={`life-object life-object--${note.id}${active ? " is-active" : ""}${dimmed ? " is-dimmed" : ""}${orbitId === note.id ? " is-orbit-target" : ""}`}
              onMouseEnter={() => activate(note.id)}
              onMouseLeave={leave}
            >
              <button type="button" className="life-object__trigger" aria-expanded={active} aria-controls={`life-note-${note.id}`} onFocus={() => activate(note.id)} onBlur={leave} onClick={() => toggle(note.id)} onPointerDown={(event) => beginPress(event, note.id)} onPointerUp={clearPress} onPointerCancel={clearPress} onPointerLeave={clearPress}>
                <span className="life-object__number">NO.{note.index}</span>
                <ObjectVisual note={note} />
                {pressingId === note.id && <span className="life-press-ring" aria-hidden="true" />}
                <span className="life-object__label">{note.title}<small>{note.eyebrow.split(" · ")[0]}</small></span>
              </button>
              <aside id={`life-note-${note.id}`} className="life-note-card" aria-hidden={!active}>
                <span>{note.eyebrow}</span><img src={note.image} alt={note.alt} />
                <div><small>FIELD NOTE · {note.index}</small><h2>{note.title}</h2><em>{note.subtitle}</em><p>{note.body}</p></div>
              </aside>
            </article>
          );
        })}
      </section>

      <nav className="life-index" aria-label="生活手记物件索引">
        {lifeNotes.map((note) => <button key={note.id} type="button" className={activeId === note.id ? "is-active" : ""} onMouseEnter={() => activate(note.id)} onMouseLeave={leave} onFocus={() => activate(note.id)} onClick={() => toggle(note.id)}><i>{note.index}</i><span>{note.title}</span><small>{note.eyebrow}</small></button>)}
      </nav>
    </main>
  );
}
