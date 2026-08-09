"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./long-exp.module.css";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { id: "cover", number: "00", short: "COVER", title: "THE MORII EDITION", kicker: "THE COMPLETE FRONT PAGE", src: "/layout-study?long-exp=1", tone: "cover" },
  { id: "work", number: "01", short: "WORK", title: "WORK LOG", kicker: "THE PROFESSIONAL JOURNEY", src: "/work-log", tone: "work", folio: "SECOND EDITION · P.02", label: "CAREER SUPPLEMENT · FIVE EXPOSURES", lineOne: "Ambition,", lineTwo: "still developing." },
  { id: "life", number: "02", short: "LIFE", title: "LIFE NOTES", kicker: "THE THINGS THAT KEEP ME CURIOUS", src: "/life-notes", tone: "life", folio: "THE SUNDAY INSERT · P.03", label: "AN INTERMISSION FOR THE THINGS WE LOVE", lineOne: "After hours,", lineTwo: "the world gets softer." },
  { id: "photo", number: "03", short: "PHOTO", title: "PHOTO DIARY", kicker: "COLLECTION OF MOMENTS", src: "/photo-diary?long-exp=1", tone: "photo", folio: "WEEKEND PICTURE PAPER · P.04", label: "A SMALL ARCHIVE OF LIGHT, WEATHER & MEMORY", lineOne: "What the day", lineTwo: "leaves behind." },
] as const;

function ChapterNav({ mobile = false, activeId }: { mobile?: boolean; activeId: (typeof chapters)[number]["id"] }) {
  return (
    <nav className={mobile ? styles.mobileNav : styles.rail} aria-label="长页章节目录">
      {chapters.map((chapter) => <a key={chapter.id} href={`#${chapter.id}`} className={activeId === chapter.id ? styles.navActive : undefined} aria-current={activeId === chapter.id ? "page" : undefined}><b>{chapter.number}</b><span>{chapter.short}</span></a>)}
    </nav>
  );
}

function TurnPage({ chapter }: { chapter: (typeof chapters)[number] }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !("folio" in chapter)) return;

    const words = gsap.utils.toArray<HTMLElement>(`.${styles.fallingWord}`, page);
    if (!words.length) return;

    const media = gsap.matchMedia();
    media.add(
      {
        animate: "(prefers-reduced-motion: no-preference)",
        compact: "(max-width: 900px)",
      },
      ({ conditions }) => {
        if (!conditions?.animate) {
          gsap.set(words, { clearProps: "all" });
          return;
        }

        const pageRect = page.getBoundingClientRect();
        const drops = words.map((word) => Math.max(18, pageRect.bottom - word.getBoundingClientRect().bottom - (conditions.compact ? 18 : 26)));
        const driftUnit = conditions.compact ? 4 : 8;
        const drifts = words.map((_, index) => (((index * 17 + chapter.number.charCodeAt(1)) % 9) - 4) * driftUnit);
        const rotations = drifts.map((drift, index) => drift * .18 + (index % 2 ? 2.2 : -1.6));

        const fall = gsap.timeline({ paused: true });
        fall
          .set(words, { x: 0, y: 0, rotation: 0, scale: 1, transformOrigin: "50% 85%", willChange: "transform" })
          .addLabel("release", .34)
          .to(words, {
            y: -4,
            rotation: (index) => index % 2 ? 1.2 : -1,
            duration: .16,
            ease: "power1.out",
            stagger: { each: .018, from: "center" },
          }, "release")
          .to(words, {
            x: (index) => drifts[index],
            y: (index) => drops[index] - 6,
            rotation: (index) => rotations[index],
            scale: .99,
            duration: .68,
            ease: "power2.in",
            stagger: { each: .04, from: "random" },
          }, ">-.03")
          .to(words, {
            y: (index) => drops[index],
            rotation: (index) => rotations[index] * .82,
            duration: .18,
            ease: "bounce.out",
            stagger: { each: .025, from: "random" },
          }, ">-.06")
          .set(words, { willChange: "auto" });

        const reset = () => fall.pause(0);
        const replay = () => fall.restart();
        const trigger = ScrollTrigger.create({
          trigger: page,
          start: "top 72%",
          end: "bottom 18%",
          onEnter: replay,
          onEnterBack: replay,
          onLeaveBack: reset,
        });

        return () => {
          trigger.kill();
          fall.kill();
        };
      },
    );

    return () => media.revert();
  }, [chapter]);

  if (!("folio" in chapter)) return null;
  const splitWords = (line: string) => line.split(" ").map((word, index) => <span key={`${word}-${index}`} className={styles.fallingWord}>{word}</span>);

  return (
    <div ref={pageRef} className={`${styles.turnPage} ${styles[`turnPage_${chapter.tone}`]}`}>
      <span className={styles.folio}>{chapter.folio}<br />THE MORII EDITION</span>
      <div className={styles.turnCopy}>
        <small>{chapter.label}</small>
        <strong className={styles.fallingHeadline} data-falling-text="newspaper-type">
          <span className={styles.srOnly}>{chapter.lineOne} {chapter.lineTwo}</span>
          <span className={styles.fallingLine} aria-hidden="true">{splitWords(chapter.lineOne)}</span>
          <i className={styles.fallingLine} aria-hidden="true">{splitWords(chapter.lineTwo)}</i>
        </strong>
      </div>
      <span className={styles.typeGutter} aria-hidden="true" />
      <i className={styles.register} aria-hidden="true" />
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
    const tick = (time: number) => {
      const drag = dragRef.current;
      const spring = drag.active ? .15 : .085;
      const damping = drag.active ? .72 : .78;
      drag.vx = (drag.vx + (drag.targetX - drag.x) * spring) * damping;
      drag.vy = (drag.vy + (drag.targetY - drag.y) * spring) * damping;
      drag.x += drag.vx;
      drag.y += drag.vy;
      const idleX = drag.active ? 0 : Math.sin(time * .00072) * 7;
      const idleY = drag.active ? 0 : Math.cos(time * .00056) * 3;
      const renderedX = drag.x + idleX;
      const renderedY = drag.y + idleY;
      const rotation = Math.max(-10, Math.min(10, drag.vx * .42 + drag.x * .018 + (drag.active ? 0 : Math.sin(time * .00066) * 1.6)));
      card.style.transform = `translate3d(${renderedX}px,${renderedY}px,0) rotate(${rotation}deg)`;
      cord.setAttribute("d", `M 155 -12 C 155 78, ${155 + renderedX * .16} ${148 + renderedY * .18}, ${155 + renderedX} ${210 + renderedY}`);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const beginDrag = (event: React.PointerEvent<HTMLDivElement>) => {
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

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    drag.targetX = Math.max(-rect.width * .28, Math.min(rect.width * .28, event.clientX - rect.left - rect.width * .5));
    drag.targetY = Math.max(-45, Math.min(rect.height * .22, event.clientY - rect.top - rect.height * .51));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    drag.active = false;
    drag.pointerId = -1;
    drag.targetX = 0;
    drag.targetY = 0;
    if (stageRef.current) stageRef.current.dataset.dragging = "false";
  };

  const demonstrateMotion = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!(event.key === "Enter" || event.key === " ")) return;
    event.preventDefault();
    const drag = dragRef.current;
    drag.targetX = drag.targetX === 0 ? 72 : -drag.targetX;
    drag.targetY = 22;
    window.setTimeout(() => {
      drag.targetX = 0;
      drag.targetY = 0;
    }, 320);
  };

  return (
    <header className={styles.editionBanner}>
      <div className={styles.bannerMeta}>
        <span>THE MORII EDITION · EST. 2026</span>
        <span>SHANGHAI / ISSUE 01</span>
      </div>
      <div className={styles.coverGrid}>
        <div className={styles.coverCopy}>
          <p className={styles.bannerKicker}>A PERSONAL EDITION · WRITTEN IN MOTION</p>
          <h1>MORII’S<br /><i>EDITION</i></h1>
          <div className={styles.coverDek}>
            <strong><span>AI PRODUCT BUILDER</span><span><i>FINANCE MIND</i><em>LIFE COLLECTOR</em></span></strong>
          </div>
        </div>
        <div ref={stageRef} className={styles.lanyardStage} data-dragging="false">
          <svg className={styles.lanyardCord} viewBox="0 0 310 590" aria-hidden="true">
            <path className={styles.lanyardShadow} d="M 155 -12 C 155 78,155 148,155 210" />
            <path ref={cordRef} d="M 155 -12 C 155 78,155 148,155 210" />
          </svg>
          <div ref={cardRef} className={styles.lanyardCard} role="button" tabIndex={0} onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onKeyDown={demonstrateMotion} aria-label="拖动整张 Morii 编辑证件；按空格键查看弹性摆动">
            <div className={styles.passSheet}>
              <div className={styles.dragHandle} aria-hidden="true">
                <span /><small>THE MORII EDITION / FIELD PASS</small>
              </div>
              <div className={styles.portraitFrame}>
                <img src="/morii-cover-photo-v1.jpg" alt="Morii Tang 肖像" draggable={false} />
                <span>EDITORIAL PORTRAIT · 01</span>
              </div>
              <div className={styles.passIdentity}>
                <p><small>EDITOR</small><strong>MORII<br />TANG</strong></p>
                <p><small>NOTES ON</small><b>AI × PRODUCT<br />LIFE × MEMORY</b></p>
              </div>
              <div className={styles.passFooter}><span>SHANGHAI · ISSUE 01</span><i>MT</i></div>
            </div>
          </div>
          <p className={styles.dragNote}>GRAB ANYWHERE · PULL · LET GO</p>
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
  const [activeChapter, setActiveChapter] = useState<(typeof chapters)[number]["id"]>("cover");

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

  useEffect(() => {
    const sections = chapters.map((chapter) => document.getElementById(chapter.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveChapter(visible.target.id as (typeof chapters)[number]["id"]);
    }, { rootMargin: "-18% 0px -56%", threshold: [0, .12, .35, .6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className={styles.page}>
      <ChapterNav mobile activeId={activeChapter} />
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
        <ChapterNav activeId={activeChapter} />
      </div>
    </main>
  );
}
