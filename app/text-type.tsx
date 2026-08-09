"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

type TextTypeProps = {
  text: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  cursorCharacter?: string;
  ariaLabel: string;
};

export function TextType({
  text,
  typingSpeed = 75,
  deletingSpeed = 38,
  pauseDuration = 1500,
  cursorCharacter = "_",
  ariaLabel,
}: TextTypeProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const textArray = useMemo(() => text.filter(Boolean), [text]);
  const longestText = useMemo(
    () => textArray.reduce((longest, item) => item.length > longest.length ? item : longest, ""),
    [textArray],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { opacity: 1 });
    if (reducedMotion) return;

    const blink = gsap.to(cursor, {
      opacity: 0,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
    return () => blink.kill();
  }, [reducedMotion]);

  useEffect(() => {
    if (!textArray.length) return;
    if (reducedMotion) {
      setDisplayedText(textArray[0]);
      setTextIndex(0);
      setIsDeleting(false);
      return;
    }

    const currentText = textArray[textIndex];
    let delay = typingSpeed;
    let nextText = displayedText;

    if (isDeleting) {
      delay = deletingSpeed;
      nextText = displayedText.slice(0, -1);
    } else if (displayedText.length < currentText.length) {
      nextText = currentText.slice(0, displayedText.length + 1);
    } else {
      delay = pauseDuration;
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting && displayedText === currentText) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setTextIndex((index) => (index + 1) % textArray.length);
      } else {
        setDisplayedText(nextText);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, displayedText, isDeleting, pauseDuration, reducedMotion, textArray, textIndex, typingSpeed]);

  return (
    <span className="text-type" role="text" aria-label={ariaLabel}>
      <span className="text-type__sizer" aria-hidden="true">{longestText}_</span>
      <span className="text-type__live" aria-hidden="true">
        <span>{displayedText}</span>
        <span ref={cursorRef} className="text-type__cursor">{cursorCharacter}</span>
      </span>
    </span>
  );
}
