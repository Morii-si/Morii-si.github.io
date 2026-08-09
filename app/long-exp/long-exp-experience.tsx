"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./long-exp.module.css";

const chapters = [
  { id: "cover", number: "00", short: "COVER", title: "THE MORII EDITION", kicker: "THE COMPLETE FRONT PAGE", src: "/layout-study?long-exp=1", standalone: "/layout-study", tone: "cover" },
  { id: "work", number: "01", short: "WORK", title: "WORK LOG", kicker: "THE PROFESSIONAL JOURNEY", src: "/work-log", standalone: "/work-log", tone: "work", folio: "SECOND EDITION · P.02", label: "CAREER SUPPLEMENT · FIVE EXPOSURES", lineOne: "Ambition,", lineTwo: "still developing." },
  { id: "life", number: "02", short: "LIFE", title: "LIFE NOTES", kicker: "THE THINGS THAT KEEP ME CURIOUS", src: "/life-notes", standalone: "/life-notes", tone: "life", folio: "THE SUNDAY INSERT · P.03", label: "AN INTERMISSION FOR THE THINGS WE LOVE", lineOne: "After hours,", lineTwo: "the world gets softer." },
  { id: "photo", number: "03", short: "PHOTO", title: "PHOTO DIARY", kicker: "COLLECTION OF MOMENTS", src: "/photo-diary?long-exp=1", standalone: "/photo-diary", tone: "photo", folio: "WEEKEND PICTURE PAPER · P.04", label: "A SMALL ARCHIVE OF LIGHT, WEATHER & MEMORY", lineOne: "What the day", lineTwo: "leaves behind." },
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
      <header className={styles.editionBanner}>
        <div className={styles.bannerMeta}>
          <span>THE MORII EDITION</span>
          <span>ISSUE 01 · 2026</span>
        </div>
        <p className={styles.bannerKicker}>A CONTINUOUS EDITORIAL SCROLL</p>
        <h1>THE LONG<br /><i>EDITION</i></h1>
        <div className={styles.bannerFooter}>
          <p>FOUR COMPLETE PAGES<br />ONE UNBROKEN ISSUE</p>
          <a href="#cover">READ FROM THE COVER ↓</a>
          <span>00—03</span>
        </div>
      </header>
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
                  <Link href={chapter.standalone}>OPEN STANDALONE ↗</Link>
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
