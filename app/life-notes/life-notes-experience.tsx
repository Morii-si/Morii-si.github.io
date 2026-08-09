"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type LifeId = "football" | "record" | "ticket" | "cibao";

type LifeNote = {
  id: LifeId;
  artwork: string;
  alt: string;
  glow: string;
};

const lifeNotes: LifeNote[] = [
  {
    id: "football", artwork: "/life-football-romantic-v2.png", alt: "手绘黑白足球", glow: "#d9c2d2",
  },
  {
    id: "record", artwork: "/life-record-romantic-v2.png", alt: "粉色唱片标签的手绘黑胶", glow: "#e3bcc6",
  },
  {
    id: "ticket", artwork: "/life-ticket-romantic-v2.png", alt: "带粉色蝴蝶结的手绘机票", glow: "#c7d8e3",
  },
  {
    id: "cibao", artwork: "/life-cibao-romantic-v2.png", alt: "戴粉色蝴蝶结的手绘白色比熊", glow: "#f0c9cc",
  },
];

function ObjectVisual({ note }: { note: LifeNote }) {
  return <span className="life-object__visual"><img src={note.artwork} alt={note.alt} /></span>;
}

export function LifeNotesExperience() {
  const [activeId, setActiveId] = useState<LifeId | null>(null);
  const [orbitId, setOrbitId] = useState<LifeId | null>(null);
  const [pressingId, setPressingId] = useState<LifeId | null>(null);
  const [fitScale, setFitScale] = useState(1);
  const paperRef = useRef<HTMLElement>(null);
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
  const leave = () => {
    if (!orbitId) setActiveId(null);
  };
  const toggle = (id: LifeId) => {
    if (heldId.current === id) {
      heldId.current = null;
      return;
    }
    setActiveId((current) => current === id ? null : id);
  };
  const beginPress = (event: React.PointerEvent<HTMLButtonElement>, id: LifeId) => {
    if (event.button !== 0 || orbitId) return;
    try { event.currentTarget.setPointerCapture?.(event.pointerId); } catch { /* synthetic pointers have no capture target */ }
    activate(id);
    setPressingId(id);
    pressTimer.current = window.setTimeout(() => {
      heldId.current = id;
      setOrbitId(id);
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
    <div className="morii-root life-notes-root">
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>
    <main ref={paperRef} className={`life-remix${orbitId ? " is-orbit-mode" : ""}`} style={{ "--life-glow": activeNote?.glow ?? "#ead5d1" } as React.CSSProperties}>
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

      <section ref={stageRef} className="life-object-stage" aria-label="四件私藏物件的互动舞台">
        {orbitId && <button type="button" className="life-orbit-exit" onClick={leaveOrbit} aria-label="退出物件聚焦模式">×</button>}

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
              <button type="button" className="life-object__trigger" aria-pressed={active} aria-label={`聚焦${note.alt}`} onFocus={() => activate(note.id)} onBlur={leave} onClick={() => toggle(note.id)} onPointerDown={(event) => beginPress(event, note.id)} onPointerUp={clearPress} onPointerCancel={clearPress} onPointerLeave={clearPress}>
                <ObjectVisual note={note} />
                {pressingId === note.id && <span className="life-press-ring" aria-hidden="true" />}
              </button>
            </article>
          );
        })}
      </section>

    </main>
        </div>
      </div>
    </div>
  );
}
