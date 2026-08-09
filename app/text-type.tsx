"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

type TextTypeProps = {
  text: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  initialDelay?: number;
  cursorCharacter?: string;
  ariaLabel: string;
  className?: string;
  loop?: boolean;
  startOnVisible?: boolean;
};

export function TextType({
  text,
  typingSpeed = 75,
  deletingSpeed = 38,
  pauseDuration = 1500,
  initialDelay = 0,
  cursorCharacter = "_",
  ariaLabel,
  className = "",
  loop = true,
  startOnVisible = false,
}: TextTypeProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const containerRef = useRef<HTMLSpanElement>(null);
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
    if (!startOnVisible || !containerRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: .2 });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { opacity: isVisible || reducedMotion ? 1 : 0 });
    if (reducedMotion || !isVisible) return;

    const blink = gsap.to(cursor, {
      opacity: 0,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
    return () => {
      blink.kill();
    };
  }, [isVisible, reducedMotion]);

  useEffect(() => {
    if (!textArray.length) return;
    if (reducedMotion) return;
    if (!isVisible) return;

    const currentText = textArray[textIndex];
    let delay = displayedText === "" && !isDeleting ? initialDelay + typingSpeed : typingSpeed;
    let nextText = displayedText;

    if (isDeleting) {
      delay = deletingSpeed;
      nextText = displayedText.slice(0, -1);
    } else if (displayedText.length < currentText.length) {
      nextText = currentText.slice(0, displayedText.length + 1);
    } else {
      if (!loop && textIndex === textArray.length - 1) return;
      delay = pauseDuration;
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting && displayedText === currentText) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setTextIndex((index) => loop ? (index + 1) % textArray.length : Math.min(index + 1, textArray.length - 1));
      } else {
        setDisplayedText(nextText);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, displayedText, initialDelay, isDeleting, isVisible, loop, pauseDuration, reducedMotion, textArray, textIndex, typingSpeed]);

  const visibleText = reducedMotion ? textArray[0] ?? "" : displayedText;

  return (
    <span ref={containerRef} className={`text-type ${className}`.trim()} role="text" aria-label={ariaLabel}>
      <span className="text-type__sizer" aria-hidden="true">{longestText}_</span>
      <span className="text-type__live" aria-hidden="true">
        <span>{visibleText}</span>
        <span ref={cursorRef} className="text-type__cursor">{cursorCharacter}</span>
      </span>
    </span>
  );
}
