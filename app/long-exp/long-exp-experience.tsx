"use client";

import { useEffect, useState } from "react";
import { TextType } from "../text-type";
import styles from "./long-exp.module.css";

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
            loop={false}
            startOnVisible
          />
      </div>
      <span className={styles.folio}>{chapter.folio}<br />THE MORII EDITION</span>
    </div>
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
      </div>
    </main>
  );
}
