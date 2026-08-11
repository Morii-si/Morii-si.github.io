"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChapterTitleBar } from "../chapter-title-bar";
import { useLongExpEmbedded } from "../use-long-exp-embedded";

type DiaryEntry = {
  id: string;
  illustrationUrl: string;
  photoUrl: string;
  title: string;
  position: number;
  persistent?: boolean;
};

const featuredEntries: DiaryEntry[] = [
  { id: "temple-garden", illustrationUrl: "/photo-diary/temple-garden-illustration.jpg", photoUrl: "/photo-diary/temple-garden-original.jpg", title: "Temple garden", position: 1 },
  { id: "cat-under-the-tree", illustrationUrl: "/photo-diary/cat-tree-illustration.jpg", photoUrl: "/photo-diary/cat-tree-original.jpg", title: "Cat under the tree", position: 2 },
];

function swapFirstAndFifteenth<T>(items: T[]) {
  const ordered = [...items];
  if (ordered.length >= 15) [ordered[0], ordered[14]] = [ordered[14], ordered[0]];
  return ordered;
}

const migratedArchiveEntries: DiaryEntry[] = [
  ["defd3bd3-587e-4faf-b77f-166190b59c67", "微信图片_20260808214354_1879_2"],
  ["6cc81a32-a50a-4430-9157-94e40312ac07", "微信图片_20260808181940_1855_2"],
  ["270c9d57-2a5c-4500-b88f-bb84e9d9fee8", "微信图片_20260808181943_1856_2"],
  ["c631953f-8f0a-42dd-9f6c-7d1527b2c676", "微信图片_20260808181947_1857_2"],
  ["e8d604d2-4e5f-4678-a0bb-cebc12d536cc", "微信图片_20260808182009_1858_2"],
  ["779a4a64-ed90-482f-873e-f5819d56c41d", "微信图片_20260808182122_1863_2"],
  ["230e6479-d4ec-4387-8f19-82e554a6cc4f", "微信图片_20260808182155_1864_2"],
  ["ac167c55-a6a5-4667-89e7-09db12ddee9a", "微信图片_20260808182217_1865_2"],
  ["141e3ec0-aac3-4d0d-bc06-ff028fc005de", "微信图片_20260808182237_1868_2"],
  ["22c2e3cb-397f-40d0-9dc0-d1899db42b54", "微信图片_20260808182255_1869_2"],
  ["00c81a4f-f442-4947-a1d0-451074bdb2aa", "微信图片_20260808182303_1870_2"],
  ["d3289d41-158d-45a9-9b6b-f1ffe8078fb0", "微信图片_20260808182310_1871_2"],
  ["23436661-7379-4fc4-9cfa-0f2214798818", "微信图片_20260808182428_1873_2"],
  ["feea5ab0-1600-4005-a6b9-2df25288eaab", "微信图片_20260808182606_1878_2"],
  ["0509d499-8746-47bf-bcc6-b5ff0de8fe55", "微信图片_20260808181920_124_60"],
  ["33aa4e68-2755-401e-b637-be860885c7f0", "微信图片_20260808214503_1882_2"],
  ["ed223125-275b-44ce-b60a-9df336ebd5af", "微信图片_20260808214510_1883_2"],
  ["35b39c48-de73-47ca-8206-05b872ca974d", "微信图片_20260808214610_1884_2"],
].map(([id, title], index) => ({
  id: `migrated-${id}`,
  illustrationUrl: `/photo-diary/archive/${id}-illustration.webp`,
  photoUrl: `/photo-diary/archive/${id}-photo.jpg`,
  title,
  position: featuredEntries.length + index + 1,
}));

const initialEntries: DiaryEntry[] = swapFirstAndFifteenth([...featuredEntries, ...migratedArchiveEntries]);

export function PhotoDiary({ embedded: initialEmbedded = false }: { embedded?: boolean }) {
  const embedded = useLongExpEmbedded(initialEmbedded);
  const entries = initialEntries;
  const [selectedId, setSelectedId] = useState(initialEntries[0].id);
  const [fitScale, setFitScale] = useState(1);
  const paperRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const shouldScrollStripRef = useRef(false);

  useLayoutEffect(() => {
    const fitToScreen = () => {
      if (!paperRef.current || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const container = embedded ? paperRef.current.closest<HTMLElement>(".reading-canvas") : null;
      const availableHeight = embedded && container ? container.clientHeight : Math.max(620, window.innerHeight - 36);
      const availableWidth = embedded && container ? container.clientWidth : Math.max(900, window.innerWidth - 20);
      setFitScale(Math.max(.52, Math.floor(Math.min(1, availableHeight / 900, availableWidth / 1680) * 1000) / 1000));
    };
    const frame = window.requestAnimationFrame(fitToScreen);
    const container = embedded ? paperRef.current?.closest<HTMLElement>(".reading-canvas") : null;
    const observer = container ? new ResizeObserver(fitToScreen) : null;
    if (container) observer?.observe(container);
    window.addEventListener("resize", fitToScreen);
    return () => { window.cancelAnimationFrame(frame); observer?.disconnect(); window.removeEventListener("resize", fitToScreen); };
  }, [embedded]);

  const selected = useMemo(() => entries.find((entry) => entry.id === selectedId) ?? entries[0], [entries, selectedId]);

  useEffect(() => {
    if (!shouldScrollStripRef.current) return;
    shouldScrollStripRef.current = false;
    const active = stripRef.current?.querySelector<HTMLButtonElement>(".diary-thumb.is-selected");
    active?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [selectedId]);

  const scrollStrip = (direction: "previous" | "next") => {
    stripRef.current?.scrollBy({ left: direction === "next" ? 520 : -520, behavior: "smooth" });
  };

  return (
    <div className={`morii-root layout-wide-column-one photo-diary-root${embedded ? " chapter-embedded chapter-embedded--photo" : ""}`}>
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>
          <main ref={paperRef} className="newspaper photo-diary-paper" aria-label="The Morii Edition Photo Diary">
            {!embedded && <header className="topbar photo-diary-topbar">
              <p>THE MORII EDITION</p>
              <nav aria-label="Photo Diary navigation">
                <Link className="topbar-link" href="/">← HOME</Link>
              </nav>
            </header>}

            <ChapterTitleBar
              number="03"
              tone="photo"
              eyebrow="PHOTO DIARY"
              folio="THE MORII EDITION · PAGE 04"
              title="PHOTO"
              accentTitle="DIARY"
              titleId="photo-diary-title"
              description="A small archive of places, light and people. 点击任意插画查看原片。"
            />

            <section className="diary-strip" aria-label="手绘照片目录">
              <button className="diary-strip__arrow" type="button" onClick={() => scrollStrip("previous")} aria-label="向前浏览插画">←</button>
              <div ref={stripRef} className="diary-contact-sheet" role="list">
                {entries.map((entry, index) => <button key={entry.id} type="button" role="listitem" className={`diary-thumb ${entry.id === selected?.id ? "is-selected" : ""}`} onClick={() => { shouldScrollStripRef.current = true; setSelectedId(entry.id); }} aria-pressed={entry.id === selected?.id} aria-label={`打开第 ${String(index + 1).padStart(3, "0")} 张照片：${entry.title}`}>
                  <span className="diary-thumb__paper"><img src={entry.illustrationUrl} alt="" loading={index < 7 ? "eager" : "lazy"} fetchPriority={index < 3 ? "high" : "auto"} decoding="async" /></span><b>{String(index + 1).padStart(3, "0")}</b>
                </button>)}
              </div>
              <button className="diary-strip__arrow" type="button" onClick={() => scrollStrip("next")} aria-label="向后浏览插画">→</button>
            </section>

            {selected && <section className="diary-feature" aria-live="polite">
              <div className="diary-feature__index"><span>{String(entries.findIndex((entry) => entry.id === selected.id) + 1).padStart(3, "0")}</span><i> / {String(entries.length).padStart(3, "0")}</i></div>
              <div className="diary-feature__photo"><img src={selected.photoUrl} alt={selected.title || "Photo diary original"} loading="eager" fetchPriority="high" decoding="async" /></div>
              <i className="diary-feature__balance" aria-hidden="true" />
            </section>}
          </main>
        </div>
      </div>

    </div>
  );
}
