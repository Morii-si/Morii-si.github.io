"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { defaultPhotos } from "../photo-data";

export function PhotoDiary() {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselAuto, setCarouselAuto] = useState(false);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});
  const [fitScale, setFitScale] = useState(1);
  const paperRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("morii-custom-photos");
    if (saved) {
      try { setCustomPhotos(JSON.parse(saved)); } catch { /* ignore malformed local data */ }
    }
  }, []);

  useEffect(() => {
    const fitToScreen = () => {
      if (!paperRef.current || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const availableHeight = Math.max(620, window.innerHeight - 36);
      const availableWidth = Math.max(900, window.innerWidth - 20);
      const next = Math.min(1, availableHeight / 900, availableWidth / 1680);
      setFitScale(Math.max(.52, Math.floor(next * 1000) / 1000));
    };
    const frame = window.requestAnimationFrame(fitToScreen);
    window.addEventListener("resize", fitToScreen);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", fitToScreen);
    };
  }, []);

  useEffect(() => {
    if (!carouselAuto) return;
    const timer = window.setInterval(() => setCarouselIndex((index) => (index + 1) % defaultPhotos.length), 2400);
    return () => window.clearInterval(timer);
  }, [carouselAuto]);

  const displayPhotos = useMemo(
    () => defaultPhotos.map((photo) => ({ ...photo, image: customPhotos[photo.id] || photo.image })),
    [customPhotos],
  );

  return (
    <div className="morii-root layout-wide-column-one photo-diary-root">
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>
          <main ref={paperRef} className="newspaper photo-diary-paper" aria-label="The Morii Edition Photo Diary">
            <header className="topbar">
              <p>THE MORII EDITION · PHOTO DIARY</p>
              <nav aria-label="照片日记功能">
                <Link className="topbar-link" href="/">← BACK TO FRONT PAGE</Link>
              </nav>
            </header>

            <section className="coverflow" aria-label="Photo Diary 3D photo wall">
              <div className="coverflow-heading"><span>THE MORII ARCHIVE · 3D EDITION</span><b>{String(carouselIndex + 1).padStart(2, "0")} / {String(displayPhotos.length).padStart(2, "0")}</b></div>
              <div className="coverflow-stage">
                {displayPhotos.map((photo, index) => {
                  let offset = index - carouselIndex;
                  if (offset > 2) offset -= displayPhotos.length;
                  if (offset < -2) offset += displayPhotos.length;
                  return <button key={photo.id} className="cover-card" aria-label={`查看 ${photo.title}`} onClick={() => setCarouselIndex(index)} style={{ "--offset": offset } as React.CSSProperties}><img src={photo.image} alt="" /><span>{photo.tag}</span><strong>{photo.title}</strong></button>;
                })}
              </div>
              <div className="coverflow-controls">
                <button onClick={() => setCarouselIndex((carouselIndex + displayPhotos.length - 1) % displayPhotos.length)}>← PREV</button>
                <button className={carouselAuto ? "active" : ""} onClick={() => setCarouselAuto((value) => !value)}>{carouselAuto ? "Ⅱ PAUSE" : "▶ AUTOPLAY"}</button>
                <button onClick={() => setCarouselIndex((carouselIndex + 1) % displayPhotos.length)}>NEXT →</button>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
