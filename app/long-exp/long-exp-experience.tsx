"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { TextType } from "../text-type";
import styles from "./long-exp.module.css";

const INTRO_TEXT = "Hi，I'm Morii.";
const KEY_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M", ",", "."],
] as const;

type OpeningStage = "typing" | "ready" | "opening" | "open";

function keyForCharacter(character: string) {
  if (character === "，" || character === ",") return ",";
  if (character === ".") return ".";
  if (character === "'") return "'";
  return character.toUpperCase();
}

function TypewriterOpening({
  stage,
  typedText,
  activeKey,
  overlayRef,
  machineRef,
  paperRef,
  carriageRef,
  typebarRef,
  onOpen,
}: {
  stage: OpeningStage;
  typedText: string;
  activeKey: string;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  machineRef: React.RefObject<HTMLDivElement | null>;
  paperRef: React.RefObject<HTMLDivElement | null>;
  carriageRef: React.RefObject<HTMLDivElement | null>;
  typebarRef: React.RefObject<HTMLElement | null>;
  onOpen: () => void;
}) {
  if (stage === "open") return null;

  return (
    <div ref={overlayRef} className={styles.opening} aria-label="Welcome to The Morii Edition">
      <div className={styles.openingGrain} aria-hidden="true" />
      <p className={styles.openingMeta}>THE MORII EDITION&nbsp;&nbsp;·&nbsp;&nbsp;LETTER NO. 01</p>
      <div ref={machineRef} className={styles.typewriterScene}>
        <div className={styles.deskShadow} aria-hidden="true" />
        <div className={styles.typewriter} aria-hidden="true">
          <div ref={carriageRef} className={styles.carriage}>
            <i className={`${styles.carriageKnob} ${styles.carriageKnobLeft}`} />
            <i className={`${styles.carriageKnob} ${styles.carriageKnobRight}`} />
            <div ref={paperRef} className={styles.typewriterPaper}>
              <span className={styles.paperHeader}>THE MORII EDITION / PERSONAL COPY</span>
              <p><span>{typedText}</span><i className={styles.typedCursor} /></p>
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
              {row.map((key) => <i key={key} data-active={activeKey === key ? "true" : "false"}><span>{key}</span></i>)}
            </div>)}
            <div className={styles.spaceRow}><i data-active={activeKey === "SPACE" ? "true" : "false"}><span /></i></div>
          </div>
          <div className={styles.machineLip} />
        </div>
      </div>
      <button className={styles.openingButton} type="button" disabled={stage !== "ready"} onClick={onOpen}>
        <span>OPEN MY EDITION</span><i aria-hidden="true">→</i>
      </button>
      <p className={styles.openingFooter}>TYPED IN SHANGHAI&nbsp;&nbsp;·&nbsp;&nbsp;EST. 2026</p>
      <span className={styles.srOnly} aria-live="polite">{typedText}</span>
    </div>
  );
}

const chapters = [
  { id: "cover", number: "00", short: "COVER", title: "THE MORII EDITION", kicker: "THE COMPLETE FRONT PAGE", src: "/layout-study?long-exp=1", tone: "cover" },
  { id: "work", number: "01", short: "WORK", title: "WORK LOG", kicker: "THE PROFESSIONAL JOURNEY", src: "/work-log?longExp=1", tone: "work", folio: "SECOND EDITION · P.02", lineOne: "Ambition,", lineTwo: "still developing." },
  { id: "life", number: "02", short: "LIFE", title: "LIFE NOTES", kicker: "THE THINGS THAT KEEP ME CURIOUS", src: "/life-notes?longExp=1", tone: "life", folio: "THE SUNDAY INSERT · P.03", lineOne: "Life,", lineTwo: "in the margins." },
  { id: "photo", number: "03", short: "PHOTO", title: "PHOTO DIARY", kicker: "COLLECTION OF MOMENTS", src: "/photo-diary?longExp=1", tone: "photo", folio: "WEEKEND PICTURE PAPER · P.04", lineOne: "Proof that", lineTwo: "we were here." },
] as const;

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
                <img src="/morii-cover-photo-v1.jpg" alt="Morii Tang 肖像" draggable={false} />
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
  const [typedIntroText, setTypedIntroText] = useState("");
  const [activeKey, setActiveKey] = useState("");
  const [workFrame, setWorkFrame] = useState<number | null>(null);
  const [activeChapter, setActiveChapter] = useState<(typeof chapters)[number]["id"]>("cover");
  const pageRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const machineRef = useRef<HTMLDivElement>(null);
  const typingPaperRef = useRef<HTMLDivElement>(null);
  const carriageRef = useRef<HTMLDivElement>(null);
  const typebarRef = useRef<HTMLElement>(null);
  const frontPageRef = useRef<HTMLDivElement>(null);
  const foldLeftRef = useRef<HTMLElement>(null);
  const foldRightRef = useRef<HTMLElement>(null);
  const foldBottomRef = useRef<HTMLElement>(null);
  const keyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const skipIntro = new URLSearchParams(window.location.search).get("intro") === "0";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skipIntro) {
      const frame = window.requestAnimationFrame(() => {
        setTypedIntroText(INTRO_TEXT);
        setOpeningStage("open");
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (reduceMotion) {
      const frame = window.requestAnimationFrame(() => {
        setTypedIntroText(INTRO_TEXT);
        setOpeningStage("ready");
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const machine = machineRef.current;
    const paper = typingPaperRef.current;
    const carriage = carriageRef.current;
    const typebar = typebarRef.current;
    if (!machine || !paper || !carriage || !typebar) return;

    let typeInterval: number | null = null;
    let readyTimer: number | null = null;
    let typedCharacters = 0;
    const context = gsap.context(() => {
      gsap.set(carriage, { x: 18 });
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(machine, { autoAlpha: 0, y: 38, scale: .96, duration: .4 })
        .fromTo(paper, { y: 164 }, { y: 0, duration: .48, ease: "power4.out" }, "-=.16");
    }, openingRef.current);

    const startTimer = window.setTimeout(() => {
      typeInterval = window.setInterval(() => {
        typedCharacters += 1;
        const nextText = INTRO_TEXT.slice(0, typedCharacters);
        const key = keyForCharacter(INTRO_TEXT[typedCharacters - 1] ?? "");
        setTypedIntroText(nextText);
        setActiveKey(key);
        gsap.to(carriage, { x: Math.max(-28, 18 - typedCharacters * 3.2), duration: .07, ease: "power2.out", overwrite: true });
        gsap.fromTo(typebar, { rotation: -18, y: 0 }, { rotation: 9, y: -5, duration: .046, repeat: 1, yoyo: true, ease: "power1.inOut", overwrite: true });
        if (keyTimerRef.current) window.clearTimeout(keyTimerRef.current);
        keyTimerRef.current = window.setTimeout(() => setActiveKey(""), 72);

        if (typedCharacters >= INTRO_TEXT.length) {
          if (typeInterval) window.clearInterval(typeInterval);
          readyTimer = window.setTimeout(() => setOpeningStage("ready"), 120);
        }
      }, 72);
    }, 540);

    return () => {
      context.revert();
      window.clearTimeout(startTimer);
      if (typeInterval) window.clearInterval(typeInterval);
      if (readyTimer) window.clearTimeout(readyTimer);
      if (keyTimerRef.current) window.clearTimeout(keyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (openingStage === "open") return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [openingStage]);

  useEffect(() => {
    if (openingStage !== "opening") return;
    const overlay = openingRef.current;
    const machine = machineRef.current;
    const typingPaper = typingPaperRef.current;
    const frontPage = frontPageRef.current;
    const foldLeft = foldLeftRef.current;
    const foldRight = foldRightRef.current;
    const foldBottom = foldBottomRef.current;
    if (!overlay || !machine || !typingPaper || !frontPage || !foldLeft || !foldRight || !foldBottom) return;

    window.scrollTo({ top: 0, behavior: "auto" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setOpeningStage("open"));
      return () => window.cancelAnimationFrame(frame);
    }

    const context = gsap.context(() => {
      gsap.set(frontPage, {
        autoAlpha: 0,
        clipPath: "inset(47% 46% 47% 46%)",
        scale: .82,
        rotationX: -76,
        y: 64,
        transformOrigin: "50% 50%",
        transformPerspective: 1700,
      });
      gsap.set([foldLeft, foldRight, foldBottom], { autoAlpha: 1 });
      gsap.set(foldLeft, { rotationY: 0, transformOrigin: "100% 50%" });
      gsap.set(foldRight, { rotationY: 0, transformOrigin: "0% 50%" });
      gsap.set(foldBottom, { rotationX: 0, transformOrigin: "50% 0%" });

      gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => setOpeningStage("open"),
      })
        .addLabel("release", 0)
        .to(`.${styles.openingButton}`, { autoAlpha: 0, y: 12, duration: .22, ease: "power2.in" }, "release")
        .to(machine, { y: 190, scale: .9, rotationX: 18, autoAlpha: 0, duration: .46, ease: "power3.in" }, "release+=.04")
        .to(typingPaper, { y: -170, scale: 1.18, rotationZ: -.7, autoAlpha: 0, duration: .48, ease: "power3.in" }, "release")
        .addLabel("firstFold", .26)
        .to(overlay, { autoAlpha: 0, duration: .32, ease: "power1.out" }, "firstFold")
        .to(frontPage, { autoAlpha: 1, clipPath: "inset(45% 3% 45% 3%)", scaleX: .96, scaleY: .18, rotationX: -62, y: 30, duration: .5, ease: "power4.inOut" }, "firstFold")
        .addLabel("sideFolds", "firstFold+=.38")
        .to(frontPage, { clipPath: "inset(16% 0 16% 0)", scaleX: 1, scaleY: .68, rotationX: -28, y: 10, duration: .52, ease: "power4.out" }, "sideFolds")
        .to(foldLeft, { rotationY: -172, xPercent: -9, autoAlpha: 0, duration: .48, ease: "power3.inOut" }, "sideFolds")
        .to(foldRight, { rotationY: 172, xPercent: 9, autoAlpha: 0, duration: .48, ease: "power3.inOut" }, "sideFolds")
        .addLabel("finalFold", "sideFolds+=.32")
        .to(frontPage, { clipPath: "inset(0% 0% 0% 0%)", scaleY: 1, rotationX: 0, y: 0, duration: .58, ease: "power4.out" }, "finalFold")
        .to(foldBottom, { rotationX: 176, yPercent: 8, autoAlpha: 0, duration: .52, ease: "power3.inOut" }, "finalFold");
    }, pageRef.current);

    return () => context.revert();
  }, [openingStage]);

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
    <main ref={pageRef} className={`${styles.page} ${styles[`page_${openingStage}`]}`}>
      <TypewriterOpening
        stage={openingStage}
        typedText={typedIntroText}
        activeKey={activeKey}
        overlayRef={openingRef}
        machineRef={machineRef}
        paperRef={typingPaperRef}
        carriageRef={carriageRef}
        typebarRef={typebarRef}
        onOpen={() => setOpeningStage("opening")}
      />
      <div ref={frontPageRef} className={styles.frontPageStage}>
        <EditionCover />
        <div className={styles.foldSheet} aria-hidden="true">
          <i ref={foldLeftRef} className={`${styles.foldPanel} ${styles.foldLeft}`} />
          <i ref={foldRightRef} className={`${styles.foldPanel} ${styles.foldRight}`} />
          <i ref={foldBottomRef} className={`${styles.foldPanel} ${styles.foldBottom}`} />
        </div>
      </div>
      <div className={styles.roll}>
        <RunningHeader activeId={activeChapter} />
        <div className={styles.chapters}>
          {chapters.map((chapter) => {
            const src = chapter.id === "work" && workFrame ? `${chapter.src}&frame=${workFrame}` : chapter.src;
            return (
              <section id={chapter.id} key={chapter.id} className={`${styles.chapter} ${styles[`chapter_${chapter.tone}`]}`} aria-labelledby={`${chapter.id}-title`}>
                <TurnPage chapter={chapter} />
                <h2 className={styles.srOnly} id={`${chapter.id}-title`}>{chapter.number} · {chapter.title} · {chapter.kicker}</h2>
                <div className={styles.frameShell}>
                  <iframe src={src} title={`${chapter.title} 完整页面`} loading="eager" allow="fullscreen" />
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
