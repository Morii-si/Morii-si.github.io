"use client";

import { useEffect, useState } from "react";

export function LifeTypewriter({ text, instant = false }: { text: string; instant?: boolean }) {
  const [visibleText, setVisibleText] = useState(instant ? text : "");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant || reducedMotion) {
      setVisibleText(text);
      return;
    }

    setVisibleText("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleText(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 34);

    return () => window.clearInterval(timer);
  }, [instant, text]);

  return (
    <p className="life-typewriter">
      <span className="life-typewriter__text">{visibleText}</span>
      <span className="life-typewriter__cursor" aria-hidden="true">_</span>
    </p>
  );
}
