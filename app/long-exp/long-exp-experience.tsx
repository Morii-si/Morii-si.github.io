"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ChapterLoading } from "../chapter-loading";
import { MoriiHome } from "../morii-home";
import { TextType } from "../text-type";
import styles from "./long-exp.module.css";
import { PhysicalStamp3D, type PhysicalStamp3DHandle } from "./physical-stamp-3d";

const INTRO_LINES = ["I'm Morii.", "Open the edition —", "there's more between the lines."] as const;
const INTRO_TEXT = INTRO_LINES.join("\n");
const TYPE_INTERVAL = .072;
const LIFE_ARTWORK_SOURCES = [
  "/life-football-romantic-v2.webp",
  "/life-record-romantic-v2.webp",
  "/life-ticket-romantic-v2.webp",
  "/life-cibao-romantic-v2.webp",
] as const;
const PHOTO_EARLY_SOURCES = [
  "/photo-diary/archive/23436661-7379-4fc4-9cfa-0f2214798818-illustration.webp",
  "/photo-diary/archive/23436661-7379-4fc4-9cfa-0f2214798818-photo.jpg",
  "/photo-diary/cat-tree-illustration.jpg",
  "/photo-diary/archive/defd3bd3-587e-4faf-b77f-166190b59c67-illustration.webp",
  "/photo-diary/archive/6cc81a32-a50a-4430-9157-94e40312ac07-illustration.webp",
  "/photo-diary/archive/270c9d57-2a5c-4500-b88f-bb84e9d9fee8-illustration.webp",
  "/photo-diary/archive/c631953f-8f0a-42dd-9f6c-7d1527b2c676-illustration.webp",
  "/photo-diary/archive/e8d604d2-4e5f-4678-a0bb-cebc12d536cc-illustration.webp",
] as const;
const PHOTO_THUMBNAILS_15_TO_20 = [
  "/photo-diary/temple-garden-illustration.jpg",
  "/photo-diary/archive/feea5ab0-1600-4005-a6b9-2df25288eaab-illustration.webp",
  "/photo-diary/archive/0509d499-8746-47bf-bcc6-b5ff0de8fe55-illustration.webp",
  "/photo-diary/archive/33aa4e68-2755-401e-b637-be860885c7f0-illustration.webp",
  "/photo-diary/archive/ed223125-275b-44ce-b60a-9df336ebd5af-illustration.webp",
  "/photo-diary/archive/35b39c48-de73-47ca-8206-05b872ca974d-illustration.webp",
] as const;
const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M", "'", ",", "."],
] as const;

type OpeningStage = "typing" | "ready" | "unfolding" | "settled";

function createTypewriterSound() {
  const AudioContextClass = window.AudioContext;
  if (!AudioContextClass) return null;

  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = .18;
  master.connect(context.destination);
  let enabled = false;

  const strike = (character: string) => {
    if (!enabled || context.state !== "running") return;
    const now = context.currentTime;
    const duration = character === " " ? .085 : .055;
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) samples[index] = (Math.random() * 2 - 1) * Math.exp(-index / (context.sampleRate * .014));
    const noise = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    noise.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = character === " " ? 140 : 280 + Math.random() * 110;
    filter.Q.value = 1.15;
    gain.gain.setValueAtTime(character === " " ? .09 : .17, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    noise.connect(filter).connect(gain).connect(master);
    noise.start(now);

    const metal = context.createOscillator();
    const metalGain = context.createGain();
    metal.type = "triangle";
    metal.frequency.value = character === " " ? 92 : 148 + Math.random() * 22;
    metalGain.gain.setValueAtTime(character === " " ? .012 : .035, now);
    metalGain.gain.exponentialRampToValueAtTime(.001, now + .05);
    metal.connect(metalGain).connect(master);
    metal.start(now);
    metal.stop(now + .055);
  };

  const carriageReturn = () => {
    if (!enabled || context.state !== "running") return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(820, now);
    oscillator.frequency.exponentialRampToValueAtTime(560, now + .18);
    gain.gain.setValueAtTime(.045, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + .24);
    oscillator.connect(gain).connect(master);
    oscillator.start(now);
    oscillator.stop(now + .25);
  };

  return {
    strike,
    carriageReturn,
    enable: async () => {
      await context.resume();
      enabled = context.state === "running";
      return enabled;
    },
    disable: () => { enabled = false; },
    dispose: () => {
      enabled = false;
      if (context.state !== "closed") void context.close();
    },
  };
}

function keyForCharacter(character: string) {
  if (character === "，" || character === ",") return ",";
  if (character === ".") return ".";
  if (character === "'") return "'";
  if (character === " ") return "SPACE";
  const key = character.toUpperCase();
  return KEY_ROWS.some((row) => row.some((rowKey) => rowKey === key)) ? key : null;
}

function CibaoWalk() {
  const trackRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLButtonElement>(null);
  const routeRef = useRef<gsap.core.Timeline | null>(null);
  const reactionRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const walker = walkerRef.current;
    if (!track || !walker) return;

    const media = gsap.matchMedia();
    media.add({
      reduceMotion: "(prefers-reduced-motion: reduce)",
      allowMotion: "(prefers-reduced-motion: no-preference)",
    }, (context) => {
      if (context.conditions?.reduceMotion) {
        gsap.set(walker, { x: () => (track.clientWidth - walker.offsetWidth) / 2, scaleX: 1 });
        return;
      }

      const edgeLeft = () => -walker.offsetWidth;
      const edgeRight = () => track.clientWidth;
      const route = gsap.timeline({ repeat: -1, repeatDelay: .4, repeatRefresh: true });
      routeRef.current = route;
      route
        .addLabel("walk-right", 0)
        .set(walker, { x: edgeLeft, scaleX: 1 }, "walk-right")
        .to(walker, { x: edgeRight, duration: 14, ease: "none" }, "walk-right")
        .addLabel("walk-left", ">+=.35")
        .set(walker, { x: edgeRight, scaleX: -1 }, "walk-left")
        .to(walker, { x: edgeLeft, duration: 14, ease: "none" }, "walk-left");

      return () => {
        reactionRef.current?.kill();
        reactionRef.current = null;
        routeRef.current = null;
        route.kill();
      };
    }, track);

    return () => media.revert();
  }, []);

  const greetCibao = () => {
    const walker = walkerRef.current;
    const route = routeRef.current;
    if (!walker || !route || reactionRef.current?.isActive()) return;
    route.pause();
    const facing = Number(gsap.getProperty(walker, "scaleX")) < 0 ? -1 : 1;
    const reaction = gsap.timeline({
      onComplete: () => {
        gsap.set(walker, { y: 0, rotation: 0, scaleX: facing, scaleY: 1 });
        reactionRef.current = null;
        route.resume();
      },
    });
    reactionRef.current = reaction;
    reaction
      .to(walker, { y: -13, rotation: facing * -5, scaleX: facing * 1.08, scaleY: 1.08, duration: .2, ease: "back.out(2.4)" })
      .to(walker, { rotation: facing * 6, duration: .16, repeat: 3, yoyo: true, ease: "power1.inOut" })
      .to(walker, { y: 0, rotation: 0, scaleX: facing, scaleY: 1, duration: .28, ease: "bounce.out" });
  };

  return (
    <div ref={trackRef} className={styles.cibaoTrack} data-cibao-walk="true" data-cibao-track="viewport-inner" data-walk-duration="14">
      <button ref={walkerRef} className={styles.cibaoWalker} type="button" onClick={greetCibao} aria-label="和瓷宝打招呼" data-cibao-interactive="greet">
        <img className={styles.cibaoMotion} src="/design-assets/cibao-walk-v1/cibao-walk-cycle.webp" alt="" draggable={false} />
        <img className={styles.cibaoStill} src="/design-assets/cibao-walk-v1/frame-01.png" alt="" draggable={false} />
      </button>
    </div>
  );
}

function TypewriterOpening({
  stage,
  overlayRef,
  machineRef,
  paperRef,
  carriageRef,
  typebarRef,
  lineOneRef,
  lineTwoRef,
  lineThreeRef,
  cursorOneRef,
  cursorTwoRef,
  cursorThreeRef,
  physicalStampRef,
  soundEnabled,
  onSoundToggle,
  onOpen,
}: {
  stage: OpeningStage;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  machineRef: React.RefObject<HTMLDivElement | null>;
  paperRef: React.RefObject<HTMLDivElement | null>;
  carriageRef: React.RefObject<HTMLDivElement | null>;
  typebarRef: React.RefObject<HTMLElement | null>;
  lineOneRef: React.RefObject<HTMLSpanElement | null>;
  lineTwoRef: React.RefObject<HTMLSpanElement | null>;
  lineThreeRef: React.RefObject<HTMLSpanElement | null>;
  cursorOneRef: React.RefObject<HTMLElement | null>;
  cursorTwoRef: React.RefObject<HTMLElement | null>;
  cursorThreeRef: React.RefObject<HTMLElement | null>;
  physicalStampRef: React.RefObject<PhysicalStamp3DHandle | null>;
  soundEnabled: boolean;
  onSoundToggle: () => void;
  onOpen: () => void;
}) {
  if (stage === "settled") return null;

  return (
    <div ref={overlayRef} className={styles.opening} aria-label="Welcome to The Morii Edition" data-typewriter-sound="mechanical-soft">
      <div className={styles.openingGrain} aria-hidden="true" />
      <p className={styles.openingMeta}>THE MORII EDITION&nbsp;&nbsp;·&nbsp;&nbsp;LETTER NO. 01</p>
      {stage === "typing" && <button className={styles.soundToggle} type="button" aria-pressed={soundEnabled} onClick={onSoundToggle} data-sound-toggle="explicit">
        <span aria-hidden="true">{soundEnabled ? "●" : "○"}</span> SOUND {soundEnabled ? "ON" : "OFF"}
      </button>}
      <div ref={machineRef} className={styles.typewriterScene}>
        <div className={styles.deskShadow} aria-hidden="true" />
        <div className={styles.typewriter} aria-hidden="true">
          <div ref={carriageRef} className={styles.carriage}>
            <i className={`${styles.carriageKnob} ${styles.carriageKnobLeft}`} />
            <i className={`${styles.carriageKnob} ${styles.carriageKnobRight}`} />
            <div ref={paperRef} className={styles.typewriterPaper}>
              <span className={styles.paperHeader}>THE MORII EDITION / PERSONAL COPY</span>
              <div className={styles.typedCopy} data-line-one={INTRO_LINES[0]} data-line-two={INTRO_LINES[1]} data-line-three={INTRO_LINES[2]}>
                <p><span ref={lineOneRef} /><i ref={cursorOneRef} className={styles.typedCursor} /></p>
                <p><span ref={lineTwoRef} /><i ref={cursorTwoRef} className={styles.typedCursor} /></p>
                <p><span ref={lineThreeRef} /><i ref={cursorThreeRef} className={styles.typedCursor} /></p>
              </div>
            </div>
            <div className={styles.paperBail}><i /><i /></div>
            <div className={styles.platen} />
          </div>

          <div className={styles.typeBasket}>
            {Array.from({ length: 13 }, (_, index) => <i key={index} style={{ "--bar-index": index } as React.CSSProperties} />)}
            <b ref={typebarRef} />
          </div>
          <div className={styles.ribbon}><i /><i /><span /></div>
          <strong className={styles.typewriterBrand}>MORII</strong>
          <div className={styles.keyboard}>
            {KEY_ROWS.map((row, rowIndex) => <div key={rowIndex} className={styles.keyRow}>
              {row.map((key) => <i key={key} data-key={key} data-active="false"><span>{key}</span></i>)}
            </div>)}
            <div className={styles.spaceRow}><i data-key="SPACE" data-active="false"><span /></i></div>
          </div>
          <div className={styles.machineLip} />
        </div>
        <CibaoWalk />
      </div>
      <PhysicalStamp3D ref={physicalStampRef} />
      <button className={styles.openingButton} type="button" disabled={stage !== "ready"} onClick={onOpen} aria-label="Open The Morii Edition" data-opening-stamp="open" data-stamp-asset="open-round-stamp-v1">
        <span>OPEN</span>
        <small aria-hidden="true">PRESS TO OPEN</small>
      </button>
      <p className={styles.openingFooter}>TYPED IN SHANGHAI&nbsp;&nbsp;·&nbsp;&nbsp;EST. 2026</p>
      <span className={styles.srOnly} aria-live="polite">{stage === "typing" ? "Typing introduction" : INTRO_TEXT}</span>
    </div>
  );
}

const chapters = [
  { id: "cover", number: "00", short: "COVER", title: "THE MORII EDITION", kicker: "THE COMPLETE FRONT PAGE", src: "/layout-study?long-exp=1", tone: "cover" },
  { id: "work", number: "01", short: "WORK", title: "WORK LOG", kicker: "THE PROFESSIONAL JOURNEY", src: "/work-log?longExp=1", tone: "work", folio: "PAGE 02", lineOne: "Ambition,", lineTwo: "still developing." },
  { id: "life", number: "02", short: "LIFE", title: "LIFE NOTES", kicker: "THE THINGS THAT KEEP ME CURIOUS", src: "/life-notes?longExp=1", tone: "life", folio: "PAGE 03", lineOne: "Life,", lineTwo: "in the margins." },
  { id: "photo", number: "03", short: "PHOTO", title: "PHOTO DIARY", kicker: "COLLECTION OF MOMENTS", src: "/photo-diary?longExp=1", tone: "photo", folio: "PAGE 04", lineOne: "Proof that", lineTwo: "we were here." },
] as const;

const WorkChapter = dynamic(() => import("../work-log/ai-native/WorkLogExperience"), {
  loading: () => <ChapterLoading label="01 / WORK" />,
});
const LifeChapter = dynamic(() => import("../life-notes/life-notes-experience").then((module) => module.LifeNotesExperience), {
  loading: () => <ChapterLoading label="02 / LIFE" />,
});
const PhotoChapter = dynamic(() => import("../photo-diary/photo-diary").then((module) => module.PhotoDiary), {
  loading: () => <ChapterLoading label="03 / PHOTO" />,
});

function RunningHeader({ activeId }: { activeId: (typeof chapters)[number]["id"] }) {
  const activeChapter = chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];
  return (
    <nav className={`${styles.runningHeader} ${styles[`runningHeader_${activeChapter.tone}`]}`} aria-label="长页章节目录">
      <a className={styles.runningBrand} href="#cover">THE MORII EDITION</a>
      <span className={styles.runningCurrent}>{activeChapter.number} / {activeChapter.short}</span>
      <span className={styles.runningChapters}>
        {chapters.map((chapter) => <a key={chapter.id} href={`#${chapter.id}`} className={activeId === chapter.id ? styles.navActive : undefined} aria-current={activeId === chapter.id ? "page" : undefined}><b>{chapter.number}</b><span>{chapter.short}</span></a>)}
      </span>
    </nav>
  );
}

function TurnPage({ chapter }: { chapter: (typeof chapters)[number] }) {
  if (!("folio" in chapter)) return null;
  const typedSentence = `${chapter.lineOne} ${chapter.lineTwo}`;

  return (
    <div className={`${styles.turnPage} ${styles[`turnPage_${chapter.tone}`]}`} aria-label={`章节过渡：下一章 ${chapter.title}`}>
      <span className={styles.turnLabel}>{chapter.number} / {chapter.title}<br />THE MORII EDITION</span>
      <div className={styles.typedHeadline} data-text-type="chapter-transition">
          <TextType
            text={[typedSentence]}
            typingSpeed={58}
            deletingSpeed={30}
            pauseDuration={1800}
            initialDelay={180}
            cursorCharacter="▍"
            ariaLabel={`${chapter.lineOne} ${chapter.lineTwo}`}
            className={styles.chapterType}
            loop
            startOnVisible
          />
      </div>
      <span className={styles.folio}>{chapter.folio}<br />THE MORII EDITION</span>
    </div>
  );
}

function EditionCover() {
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
      frame = 0;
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
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) frame = window.requestAnimationFrame(tick);
      if (!entry.isIntersecting && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { rootMargin: "100px" });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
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
    <header className={styles.editionBanner} aria-labelledby="edition-cover-title">
      <div className={styles.bannerMeta}>
        <span>THE MORII EDITION · EST. 2026</span>
        <span>SHANGHAI / ISSUE 01</span>
      </div>
      <div className={styles.coverGrid}>
        <div className={styles.coverCopy}>
          <p className={styles.bannerKicker}>FROM MODEL CAPABILITIES TO EXPERIENCES PEOPLE CAN FEEL</p>
          <h1 id="edition-cover-title">MORII’S<br /><i>EDITION</i></h1>
          <div className={styles.coverDek}>
            <strong><span>AI-NATIVE PRODUCT BUILDER</span><span><i>A FINANCE MIND</i><em>A COLLECTOR OF LIFE</em></span></strong>
          </div>
        </div>
        <div ref={stageRef} className={styles.lanyardStage} data-dragging="false">
          <svg className={styles.lanyardCord} viewBox="0 0 310 590" aria-hidden="true">
            <path className={styles.lanyardShadow} d="M 155 -12 C 155 78,155 148,155 210" />
            <path ref={cordRef} d="M 155 -12 C 155 78,155 148,155 210" />
          </svg>
          <div ref={cardRef} className={styles.lanyardCard} role="button" tabIndex={0} onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onKeyDown={demonstrateMotion} aria-label="拖动整张 Morii 编辑证件；按空格键查看弹性摆动">
            <div className={styles.passSheet}>
              <div className={styles.dragHandle} aria-hidden="true"><span /></div>
              <div className={styles.portraitFrame}>
                <img src="/morii-id-photo.webp" alt="Morii Tang 肖像" draggable={false} />
                <span>EDITORIAL PORTRAIT · 01</span>
              </div>
              <div className={styles.passIdentity}>
                <p><small>EDITOR</small><strong>MORII<br />TANG</strong></p>
                <p><small>NOTES ON</small><b>AI × PRODUCT<br />BUSINESS × LIFE</b></p>
              </div>
              <div className={styles.passFooter}><span>SHANGHAI · ISSUE 01</span><i>AI</i></div>
            </div>
          </div>
          <p className={styles.dragNote}>GRAB ANYWHERE · PULL · LET GO</p>
        </div>
      </div>
      <div className={styles.bannerFooter}>
        <div className={styles.coverOpen}>
          <p>FOUR PAGES</p>
          <a href="#cover">OPEN THE EDITION <span aria-hidden="true">↓</span></a>
        </div>
        <span>00—03</span>
      </div>
    </header>
  );
}

function IssueFooter() {
  return (
    <footer className={styles.issueFooter} aria-labelledby="issue-footer-title">
      <div className={styles.issueFooterRule} aria-hidden="true"><i /><i /><i /></div>
      <div className={styles.issueFooterMeta}>
        <span>THE MORII EDITION · ISSUE 01</span>
        <span>SHANGHAI · 2026</span>
      </div>
      <div className={styles.issueFooterMain}>
        <p>END OF<br />THE ISSUE</p>
        <h2 id="issue-footer-title">Some things are built.<br /><em>Some things are kept.</em></h2>
        <a href="#edition-cover-title">BACK TO FRONT PAGE <span aria-hidden="true">↑</span></a>
      </div>
      <div className={styles.issueFooterColophon}>
        <span>EDITED &amp; COLLECTED BY MORII TANG</span>
        <span>AI · PRODUCT · LIFE · MEMORY</span>
        <span>THANK YOU FOR READING</span>
      </div>
    </footer>
  );
}

export function LongExpExperience() {
  const [openingStage, setOpeningStage] = useState<OpeningStage>("typing");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [loadedChapters, setLoadedChapters] = useState<Set<(typeof chapters)[number]["id"]>>(new Set(["cover"]));
  const [workFrame, setWorkFrame] = useState<number | null>(null);
  const [activeChapter, setActiveChapter] = useState<(typeof chapters)[number]["id"]>("cover");
  const pageRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const machineRef = useRef<HTMLDivElement>(null);
  const typingPaperRef = useRef<HTMLDivElement>(null);
  const carriageRef = useRef<HTMLDivElement>(null);
  const typebarRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);
  const lineThreeRef = useRef<HTMLSpanElement>(null);
  const cursorOneRef = useRef<HTMLElement>(null);
  const cursorTwoRef = useRef<HTMLElement>(null);
  const cursorThreeRef = useRef<HTMLElement>(null);
  const physicalStampRef = useRef<PhysicalStamp3DHandle>(null);
  const frontPageRef = useRef<HTMLDivElement>(null);
  const foldSheetRef = useRef<HTMLDivElement>(null);
  const foldBaseRef = useRef<HTMLElement>(null);
  const foldLeftRef = useRef<HTMLElement>(null);
  const foldRightRef = useRef<HTMLElement>(null);
  const foldBottomRef = useRef<HTMLElement>(null);
  const motionProfileRef = useRef({ mobile: false, reduceMotion: false });
  const typingSoundRef = useRef<ReturnType<typeof createTypewriterSound>>(null);
  const earlyAssetPreloadsRef = useRef<HTMLImageElement[]>([]);

  const toggleTypingSound = async () => {
    const sound = typingSoundRef.current;
    if (!sound) return;
    if (soundEnabled) {
      sound.disable();
      setSoundEnabled(false);
      return;
    }
    setSoundEnabled(await sound.enable());
  };

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add({
      mobile: "(max-width: 900px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      motionProfileRef.current = {
        mobile: Boolean(context.conditions?.mobile),
        reduceMotion: Boolean(context.conditions?.reduceMotion),
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    const cover = frontPageRef.current;
    if (!cover) return;

    let cancelled = false;
    let idleId: number | null = null;
    let fallbackId: ReturnType<typeof setTimeout> | null = null;
    const warmCoverImages = () => {
      const images = Array.from(cover.querySelectorAll<HTMLImageElement>("img"));
      const decodes = images.map((image) => {
        image.loading = "eager";
        return image.decode().catch(() => undefined);
      });
      void Promise.allSettled(decodes).then(() => {
        if (!cancelled) cover.dataset.assetsReady = "true";
      });
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(warmCoverImages, { timeout: 1200 });
    } else {
      fallbackId = setTimeout(warmCoverImages, 180);
    }

    return () => {
      cancelled = true;
      if (idleId !== null) window.cancelIdleCallback(idleId);
      if (fallbackId !== null) clearTimeout(fallbackId);
    };
  }, []);

  useEffect(() => {
    const skipIntro = new URLSearchParams(window.location.search).get("intro") === "0";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skipIntro) {
      const frame = window.requestAnimationFrame(() => {
        setOpeningStage("settled");
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (reduceMotion) {
      const frame = window.requestAnimationFrame(() => {
        if (lineOneRef.current) lineOneRef.current.textContent = INTRO_LINES[0];
        if (lineTwoRef.current) lineTwoRef.current.textContent = INTRO_LINES[1];
        if (lineThreeRef.current) lineThreeRef.current.textContent = INTRO_LINES[2];
        if (cursorOneRef.current) cursorOneRef.current.style.visibility = "hidden";
        if (cursorTwoRef.current) cursorTwoRef.current.style.visibility = "hidden";
        if (cursorThreeRef.current) cursorThreeRef.current.style.visibility = "visible";
        setOpeningStage("ready");
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const machine = machineRef.current;
    const paper = typingPaperRef.current;
    const carriage = carriageRef.current;
    const typebar = typebarRef.current;
    const opening = openingRef.current;
    const lineOne = lineOneRef.current;
    const lineTwo = lineTwoRef.current;
    const lineThree = lineThreeRef.current;
    const cursorOne = cursorOneRef.current;
    const cursorTwo = cursorTwoRef.current;
    const cursorThree = cursorThreeRef.current;
    const physicalStamp = physicalStampRef.current?.root;
    const stampImpression = opening?.querySelector<HTMLElement>("[data-opening-stamp]");
    if (!machine || !paper || !carriage || !typebar || !opening || !lineOne || !lineTwo || !lineThree || !cursorOne || !cursorTwo || !cursorThree || !physicalStamp || !stampImpression) return;

    lineOne.textContent = "";
    lineTwo.textContent = "";
    lineThree.textContent = "";
    const typewriterSound = createTypewriterSound();
    typingSoundRef.current = typewriterSound;
    const keys = Array.from(opening.querySelectorAll<HTMLElement>("[data-key]"));
    const keyElements = new Map(keys.map((element) => [element.dataset.key, element]));
    const setKeyActive = (key: string | null, active: boolean) => {
      if (!key) return;
      const element = keyElements.get(key);
      if (element) element.dataset.active = active ? "true" : "false";
    };
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    const stampPose = { lift: 1.7, tiltX: -.12, tiltZ: -.18, turnY: -.34, press: 0 };
    const renderStamp = () => physicalStampRef.current?.setPose(stampPose);
    gsap.set(carriage, { x: 18 });
    gsap.set(cursorOne, { autoAlpha: 1 });
    gsap.set(cursorTwo, { autoAlpha: 0 });
    gsap.set(cursorThree, { autoAlpha: 0 });
    gsap.set(physicalStamp, { autoAlpha: 0, x: 112, y: -122, rotation: 7, scale: 1.04 });
    renderStamp();
    gsap.set(stampImpression, { autoAlpha: 0 });
    timeline
      .from(machine, { autoAlpha: 0, y: 38, scale: .96, duration: .4 })
      .fromTo(paper, { y: 164 }, { y: 0, duration: .48, ease: "power4.out" }, "-=.16");

    let cursor = .82;
    const typeLine = (text: string, target: HTMLSpanElement) => {
      Array.from(text).forEach((character, index) => {
        const at = cursor;
        const key = keyForCharacter(character);
        timeline
          .call(() => {
            target.textContent += character;
            setKeyActive(key, true);
            typewriterSound?.strike(character);
          }, undefined, at)
          .to(carriage, { x: Math.max(-56, 18 - (index + 1) * 3.2), duration: .075, ease: "power2.out", overwrite: "auto" }, at)
          .fromTo(typebar, { rotation: -18, y: 0 }, { rotation: 9, y: -5, duration: .046, repeat: 1, yoyo: true, ease: "power1.inOut", immediateRender: false }, at)
          .call(() => setKeyActive(key, false), undefined, at + .052);
        cursor += TYPE_INTERVAL + (/[，,.]/.test(character) ? .11 : 0);
      });
    };

    typeLine(INTRO_LINES[0], lineOne);
    timeline
      .call(() => typewriterSound?.carriageReturn(), undefined, cursor)
      .to(carriage, { x: 18, duration: .24, ease: "power4.inOut" }, cursor)
      .set(cursorOne, { autoAlpha: 0 }, cursor + .2)
      .set(cursorTwo, { autoAlpha: 1 }, cursor + .2);
    cursor += .46;
    typeLine(INTRO_LINES[1], lineTwo);
    timeline
      .call(() => typewriterSound?.carriageReturn(), undefined, cursor)
      .to(carriage, { x: 18, duration: .24, ease: "power4.inOut" }, cursor)
      .set(cursorTwo, { autoAlpha: 0 }, cursor + .2)
      .set(cursorThree, { autoAlpha: 1 }, cursor + .2);
    cursor += .46;
    typeLine(INTRO_LINES[2], lineThree);
    timeline.to(carriage, { x: 0, duration: .36, ease: "power3.inOut" }, cursor + .04);
    const stampAt = cursor + .44;
    timeline
      .addLabel("stamp", stampAt)
      .set(cursorThree, { autoAlpha: 0 }, "stamp")
      .set(physicalStamp, { autoAlpha: 1 }, "stamp")
      .to(physicalStamp, { x: 14, y: -26, rotation: 1.8, duration: .36, ease: "power2.in" }, "stamp")
      .to(stampPose, { lift: .34, tiltX: -.035, tiltZ: -.045, turnY: -.12, duration: .36, ease: "power2.in", onUpdate: renderStamp }, "stamp")
      .to(physicalStamp, { x: 0, y: 0, rotation: 0, scaleX: 1.012, scaleY: .988, duration: .12, ease: "power4.in" }, "stamp+=.36")
      .to(stampPose, { lift: 0, tiltX: 0, tiltZ: 0, turnY: -.035, press: 1, duration: .12, ease: "power4.in", onUpdate: renderStamp }, "stamp+=.36")
      .fromTo(paper, { y: 0 }, { y: 3, duration: .055, repeat: 1, yoyo: true, ease: "power1.inOut", immediateRender: false }, "stamp+=.455")
      .fromTo(stampImpression, { autoAlpha: 0, scale: .82, rotation: -9 }, { autoAlpha: .9, scale: 1, rotation: -6, duration: .18, ease: "power3.out", immediateRender: false }, "stamp+=.47")
      .to(stampPose, { lift: .72, tiltX: -.045, tiltZ: .035, turnY: .08, press: 0, duration: .23, ease: "power2.out", onUpdate: renderStamp }, "stamp+=.57")
      .to(physicalStamp, { x: 19, y: -45, rotation: 2.6, scaleX: 1, scaleY: 1, duration: .23, ease: "power2.out" }, "stamp+=.57")
      .to(stampPose, { lift: 1.9, tiltX: -.14, tiltZ: -.16, turnY: -.32, duration: .34, ease: "power3.in", onUpdate: renderStamp }, "stamp+=.77")
      .to(physicalStamp, { x: 124, y: -177, rotation: 9, autoAlpha: 0, duration: .34, ease: "power3.in" }, "stamp+=.77")
      .call(() => {
        gsap.set(stampImpression, { clearProps: "transform" });
        typewriterSound?.dispose();
        typingSoundRef.current = null;
        setSoundEnabled(false);
        setOpeningStage("ready");
      }, undefined, "stamp+=1.08");

    return () => {
      timeline.kill();
      typingSoundRef.current = null;
      typewriterSound?.dispose();
      keys.forEach((element) => { element.dataset.active = "false"; });
    };
  }, []);

  useEffect(() => {
    if (openingStage !== "settled") return;
    const sections = chapters
      .filter((chapter) => chapter.id === "work")
      .map((chapter) => document.getElementById(chapter.id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const approaching = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target.id as (typeof chapters)[number]["id"]);
      if (!approaching.length) return;
      setLoadedChapters((current) => {
        const next = new Set(current);
        approaching.forEach((chapter) => next.add(chapter));
        return next.size === current.size ? current : next;
      });
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => observer.unobserve(entry.target));
    }, { rootMargin: "30% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [openingStage]);

  useEffect(() => {
    if (openingStage !== "settled") return;
    const sections = ["life", "photo"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const approaching = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target.id as "life" | "photo");
      if (!approaching.length) return;
      setLoadedChapters((current) => {
        const next = new Set(current);
        approaching.forEach((chapter) => next.add(chapter));
        return next.size === current.size ? current : next;
      });
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => observer.unobserve(entry.target));
    }, { rootMargin: "90% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [openingStage]);

  useEffect(() => {
    if (openingStage !== "settled") return;
    const targets = [
      { id: "life", margin: "155% 0px", sources: LIFE_ARTWORK_SOURCES },
      { id: "photo", margin: "185% 0px", sources: PHOTO_EARLY_SOURCES },
    ] as const;
    const observers = targets.map(({ id, margin, sources }) => {
      const section = document.getElementById(id);
      if (!section) return null;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        earlyAssetPreloadsRef.current.push(...sources.map((source) => {
          const image = new Image();
          image.decoding = "async";
          image.fetchPriority = "auto";
          image.src = source;
          return image;
        }));
        observer.disconnect();
      }, { rootMargin: margin, threshold: 0 });
      observer.observe(section);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, [openingStage]);

  useEffect(() => {
    if (openingStage !== "settled") return;
    const photoSection = document.getElementById("photo");
    if (!photoSection) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      earlyAssetPreloadsRef.current.push(...PHOTO_THUMBNAILS_15_TO_20.map((source) => {
        const image = new Image();
        image.decoding = "async";
        image.fetchPriority = "auto";
        image.src = source;
        return image;
      }));
      observer.disconnect();
    }, { rootMargin: "140% 0px", threshold: 0 });
    observer.observe(photoSection);
    return () => observer.disconnect();
  }, [openingStage]);

  useEffect(() => {
    if (openingStage === "settled") return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [openingStage]);

  useLayoutEffect(() => {
    if (openingStage !== "unfolding") return;
    const overlay = openingRef.current;
    const machine = machineRef.current;
    const typingPaper = typingPaperRef.current;
    const frontPage = frontPageRef.current;
    const foldSheet = foldSheetRef.current;
    if (!overlay || !machine || !typingPaper || !frontPage || !foldSheet) return;

    window.scrollTo({ top: 0, behavior: "auto" });
    if (motionProfileRef.current.reduceMotion) {
      const frame = window.requestAnimationFrame(() => setOpeningStage("settled"));
      return () => window.cancelAnimationFrame(frame);
    }

    const mobile = motionProfileRef.current.mobile;
    let settleFrame = 0;
    gsap.set(frontPage, {
      autoAlpha: 0,
      scale: mobile ? .992 : .985,
      y: mobile ? 4 : 10,
      force3D: true,
      willChange: "transform,opacity",
    });
    gsap.set(foldSheet, { display: "none" });

    const timeline = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        gsap.set(frontPage, { clearProps: "transform,opacity,willChange" });
        settleFrame = window.requestAnimationFrame(() => setOpeningStage("settled"));
      },
    });

    timeline
      .addLabel("release", 0)
      .to(`.${styles.openingButton}`, { autoAlpha: 0, y: 12, duration: .16, ease: "power2.in" }, "release")
      .to(machine, { y: 180, scale: .91, rotationX: mobile ? 8 : 16, autoAlpha: 0, duration: .38, ease: "power3.in" }, "release+=.02")
      .to(typingPaper, { y: -160, scale: 1.15, rotationZ: -.7, autoAlpha: 0, duration: .4, ease: "power3.in" }, "release")
      .to(frontPage, { autoAlpha: 1, scale: 1, y: 0, duration: .68, ease: "power2.out" }, .12)
      .to(overlay, { autoAlpha: 0, duration: .64, ease: "power2.inOut" }, .16);

    return () => {
      timeline.kill();
      window.cancelAnimationFrame(settleFrame);
    };
  }, [openingStage]);

  const navigateFromCover = useCallback((chapter: "work" | "life" | "photo", frame?: number) => {
    setLoadedChapters((current) => current.has(chapter) ? current : new Set(current).add(chapter));
    if (chapter === "work" && Number.isInteger(frame)) setWorkFrame(frame ?? null);
    window.requestAnimationFrame(() => {
      document.getElementById(chapter)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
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
    <main ref={pageRef} className={`${styles.page} ${styles[`page_${openingStage}`]}`}>
      <TypewriterOpening
        stage={openingStage}
        overlayRef={openingRef}
        machineRef={machineRef}
        paperRef={typingPaperRef}
        carriageRef={carriageRef}
        typebarRef={typebarRef}
        lineOneRef={lineOneRef}
        lineTwoRef={lineTwoRef}
        lineThreeRef={lineThreeRef}
        cursorOneRef={cursorOneRef}
        cursorTwoRef={cursorTwoRef}
        cursorThreeRef={cursorThreeRef}
        physicalStampRef={physicalStampRef}
        soundEnabled={soundEnabled}
        onSoundToggle={toggleTypingSound}
        onOpen={() => setOpeningStage("unfolding")}
      />
      <div ref={frontPageRef} className={styles.frontPageStage}>
        <EditionCover />
      </div>
      <div ref={foldSheetRef} className={styles.foldSheet} aria-hidden="true">
        <i ref={foldBaseRef} className={`${styles.foldPanel} ${styles.foldBase}`} />
        <i ref={foldLeftRef} className={`${styles.foldPanel} ${styles.foldLeft}`} />
        <i ref={foldRightRef} className={`${styles.foldPanel} ${styles.foldRight}`} />
        <i ref={foldBottomRef} className={`${styles.foldPanel} ${styles.foldBottom}`} />
      </div>
      <div className={styles.roll}>
        <RunningHeader activeId={activeChapter} />
        <div className={styles.chapters}>
          {chapters.map((chapter) => {
            return (
              <section id={chapter.id} key={chapter.id} data-native-chapter={chapter.id} className={`${styles.chapter} ${styles[`chapter_${chapter.tone}`]}`} aria-labelledby={`${chapter.id}-title`}>
                <TurnPage chapter={chapter} />
                <h2 className={styles.srOnly} id={`${chapter.id}-title`}>{chapter.number} · {chapter.title} · {chapter.kicker}</h2>
                <div className={styles.frameShell}>
                  {chapter.id === "cover" && <MoriiHome layoutVariant="wide-column-one" embedded onNavigate={navigateFromCover} />}
                  {chapter.id === "work" && (loadedChapters.has("work") ? <WorkChapter embedded initialFrame={workFrame ?? undefined} /> : <ChapterLoading label="01 / WORK" />)}
                  {chapter.id === "life" && (loadedChapters.has("life") ? <LifeChapter embedded /> : <ChapterLoading label="02 / LIFE" />)}
                  {chapter.id === "photo" && (loadedChapters.has("photo") ? <PhotoChapter embedded /> : <ChapterLoading label="03 / PHOTO" />)}
                </div>
              </section>
            );
          })}
        </div>
        <IssueFooter />
      </div>
    </main>
  );
}
