"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./chapter-loading.module.css";

export function ChapterLoading({ label }: { label: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const copy = copyRef.current;
    const cursor = cursorRef.current;
    const root = rootRef.current;
    if (!copy || !cursor || !root) return;

    const message = "LOADING THIS PAGE…";
    const media = gsap.matchMedia();
    media.add({ reduceMotion: "(prefers-reduced-motion: reduce)", allowMotion: "(prefers-reduced-motion: no-preference)" }, (context) => {
      if (context.conditions?.reduceMotion) {
        copy.textContent = message;
        gsap.set(cursor, { autoAlpha: 0 });
        return;
      }

      const progress = { characters: 0 };
      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: .34 });
      timeline
        .set(cursor, { autoAlpha: 1 })
        .to(progress, {
          characters: message.length,
          duration: message.length * .068,
          ease: "none",
          snap: { characters: 1 },
          onUpdate: () => { copy.textContent = message.slice(0, progress.characters); },
        })
        .to(cursor, { autoAlpha: 0, duration: .16, repeat: 3, yoyo: true, ease: "power1.inOut" })
        .call(() => { progress.characters = 0; copy.textContent = ""; });
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) timeline.play();
        else timeline.pause();
      }, { rootMargin: "80px", threshold: 0 });
      observer.observe(root);
      return () => {
        observer.disconnect();
        timeline.kill();
      };
    });
    return () => media.revert();
  }, []);

  return <div ref={rootRef} className={styles.loading} role="status" aria-label={`${label} 正在加载`}>
    <span>{label}</span>
    <small aria-hidden="true"><b ref={copyRef} /><i ref={cursorRef} className={styles.cursor}>▍</i></small>
  </div>;
}
