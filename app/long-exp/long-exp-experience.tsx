"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./long-exp.module.css";

const chapters = [
  { id: "cover", number: "00", short: "COVER", title: "THE MORII EDITION", kicker: "THE COMPLETE FRONT PAGE", src: "/layout-study?long-exp=1", tone: "cover" },
  { id: "work", number: "01", short: "WORK", title: "WORK LOG", kicker: "THE PROFESSIONAL JOURNEY", src: "/work-log", tone: "work", folio: "SECOND EDITION · P.02", label: "CAREER SUPPLEMENT · FIVE EXPOSURES", lineOne: "Ambition,", lineTwo: "still developing." },
  { id: "life", number: "02", short: "LIFE", title: "LIFE NOTES", kicker: "THE THINGS THAT KEEP ME CURIOUS", src: "/life-notes", tone: "life", folio: "THE SUNDAY INSERT · P.03", label: "AN INTERMISSION FOR THE THINGS WE LOVE", lineOne: "After hours,", lineTwo: "the world gets softer." },
  { id: "photo", number: "03", short: "PHOTO", title: "PHOTO DIARY", kicker: "COLLECTION OF MOMENTS", src: "/photo-diary?long-exp=1", tone: "photo", folio: "WEEKEND PICTURE PAPER · P.04", label: "A SMALL ARCHIVE OF LIGHT, WEATHER & MEMORY", lineOne: "What the day", lineTwo: "leaves behind." },
] as const;

function ChapterNav({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav className={mobile ? styles.mobileNav : styles.rail} aria-label="长页章节目录">
      {chapters.map((chapter) => <a key={chapter.id} href={`#${chapter.id}`}><b>{chapter.number}</b><span>{chapter.short}</span></a>)}
    </nav>
  );
}

function TurnPage({ chapter }: { chapter: (typeof chapters)[number] }) {
  if (!("folio" in chapter)) return null;
  return (
    <div className={`${styles.turnPage} ${styles[`turnPage_${chapter.tone}`]}`} aria-hidden="true">
      <span className={styles.folio}>{chapter.folio}<br />THE MORII EDITION</span>
      <div className={styles.turnCopy}><small>{chapter.label}</small><strong>{chapter.lineOne}<br /><i>{chapter.lineTwo}</i></strong></div>
      <i className={styles.register} />
    </div>
  );
}

function LanyardCover() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cordRef = useRef<SVGPathElement>(null);
  const dragRef = useRef({ active: false, pointerId: -1, targetX: 0, targetY: 0, x: 0, y: 0, vx: 0, vy: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    const cord = cordRef.current;
    if (!stage || !card || !cord || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const tick = () => {
      const drag = dragRef.current;
      const spring = drag.active ? .15 : .085;
      const damping = drag.active ? .72 : .78;
      drag.vx = (drag.vx + (drag.targetX - drag.x) * spring) * damping;
      drag.vy = (drag.vy + (drag.targetY - drag.y) * spring) * damping;
      drag.x += drag.vx;
      drag.y += drag.vy;
      const rotation = Math.max(-9, Math.min(9, drag.vx * .42 + drag.x * .018));
      card.style.transform = `translate3d(${drag.x}px,${drag.y}px,0) rotate(${rotation}deg)`;
      cord.setAttribute("d", `M 155 -12 C 155 62, ${155 + drag.x * .16} ${102 + drag.y * .18}, ${155 + drag.x} ${154 + drag.y}`);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const beginDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const drag = dragRef.current;
    drag.active = true;
    drag.pointerId = event.pointerId;
    drag.targetX = drag.x;
    drag.targetY = drag.y;
    stage.dataset.dragging = "true";
  };

  const moveDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    drag.targetX = Math.max(-rect.width * .28, Math.min(rect.width * .28, event.clientX - rect.left - rect.width * .5));
    drag.targetY = Math.max(-45, Math.min(rect.height * .22, event.clientY - rect.top - rect.height * .51));
  };

  const endDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    drag.active = false;
    drag.pointerId = -1;
    drag.targetX = 0;
    drag.targetY = 0;
    if (stageRef.current) stageRef.current.dataset.dragging = "false";
  };

  return (
    <header className={styles.editionBanner}>
      <div className={styles.bannerMeta}>
        <span>THE MORII EDITION · EST. 2026</span>
        <span>SHANGHAI / ISSUE 01</span>
      </div>
      <div className={styles.coverGrid}>
        <div className={styles.coverCopy}>
          <p className={styles.bannerKicker}>A PERSONAL EDITION BY MORII TANG</p>
          <h1>THE LONG<br /><i>EDITION</i></h1>
          <div className={styles.coverDek}>
            <strong>AI PRODUCT BUILDER<br />FINANCE MIND · LIFE COLLECTOR</strong>
            <p>Model capabilities, business instinct, and all the small things worth keeping.</p>
          </div>
        </div>
        <div ref={stageRef} className={styles.lanyardStage} data-dragging="false">
          <svg className={styles.lanyardCord} viewBox="0 0 310 590" aria-hidden="true">
            <path className={styles.lanyardShadow} d="M 155 -12 C 155 62,155 102,155 154" />
            <path ref={cordRef} d="M 155 -12 C 155 62,155 102,155 154" />
          </svg>
          <div ref={cardRef} className={styles.lanyardCard}>
            <button className={styles.dragHandle} type="button" onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} aria-label="拖动 Morii 的编辑证件">
              <span /><small>DRAG THE PASS</small>
            </button>
            <div className={styles.portraitFrame}>
              <img src="/morii-cover-photo-v1.jpg" alt="Morii Tang 肖像" draggable={false} />
              <span>EDITOR IN MOTION</span>
            </div>
            <div className={styles.passIdentity}>
              <p><small>NAME</small><strong>MORII<br />TANG</strong></p>
              <p><small>FIELD NOTES</small><b>AI × PRODUCT<br />× BUSINESS</b></p>
            </div>
            <div className={styles.passFooter}><span>ACCESS · ALL AREAS</span><i>MT</i></div>
          </div>
          <p className={styles.dragNote}>GRAB · PULL · LET GO</p>
        </div>
      </div>
      <div className={styles.bannerFooter}>
        <p>FOUR COMPLETE PAGES<br />ONE UNBROKEN ISSUE</p>
        <a href="#cover">OPEN THE EDITION <span aria-hidden="true">↓</span></a>
        <span>00—03</span>
      </div>
    </header>
  );
}

export function LongExpExperience() {
  const [workFrame, setWorkFrame] = useState<number | null>(null);

  useEffect(() => {
    const navigateFromCover = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.data?.type !== "morii-long-exp:navigate") return;
      const chapter = event.data.chapter;
      if (!(["work", "life", "photo"] as const).includes(chapter)) return;
      if (chapter === "work" && Number.isInteger(event.data.frame)) setWorkFrame(event.data.frame);
      document.getElementById(chapter)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    };
    window.addEventListener("message", navigateFromCover);
    return () => window.removeEventListener("message", navigateFromCover);
  }, []);

  return (
    <main className={styles.page}>
      <ChapterNav mobile />
      <LanyardCover />
      <div className={styles.roll}>
        <div className={styles.chapters}>
          {chapters.map((chapter) => {
            const src = chapter.id === "work" && workFrame ? `${chapter.src}?frame=${workFrame}` : chapter.src;
            return (
              <section id={chapter.id} key={chapter.id} className={`${styles.chapter} ${styles[`chapter_${chapter.tone}`]}`} aria-labelledby={`${chapter.id}-title`}>
                <TurnPage chapter={chapter} />
                <header className={styles.sectionHeading}>
                  <span>{chapter.number}</span>
                  <div><small>{chapter.kicker}</small><h1 id={`${chapter.id}-title`}>{chapter.title}</h1></div>
                </header>
                <div className={styles.frameShell}>
                  <iframe src={src} title={`${chapter.title} 完整页面`} loading="eager" allow="fullscreen" />
                </div>
              </section>
            );
          })}
        </div>
        <ChapterNav />
      </div>
    </main>
  );
}
