"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ChapterTitleBar } from "../chapter-title-bar";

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

const originalArchive = "https://morii-edition-live.finches-breads4z.chatgpt.site/api/photo-diary/media";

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
  illustrationUrl: `${originalArchive}/${id}/illustration`,
  photoUrl: `${originalArchive}/${id}/photo`,
  title,
  position: featuredEntries.length + index + 1,
}));

const initialEntries: DiaryEntry[] = swapFirstAndFifteenth([...featuredEntries, ...migratedArchiveEntries]);

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const maxSourceFileSize = 50 * 1024 * 1024;
const maxEntries = 20;
const uploadTargetBytes = 600 * 1024;

function displayName(file: File) {
  return file.name.replace(/\.[^.]+$/, "");
}

async function optimiseForArchive(file: File) {
  if (file.size <= uploadTargetBytes) return file;
  const source = await createImageBitmap(file);
  const longestEdge = Math.max(source.width, source.height);
  let scale = Math.min(1, 3200 / longestEdge);

  try {
    for (const quality of [.92, .84, .76, .68, .6, .52]) {
      const width = Math.max(1, Math.round(source.width * scale));
      const height = Math.max(1, Math.round(source.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("浏览器无法处理该图片。");
      context.drawImage(source, 0, 0, width, height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality));
      if (blob && blob.size <= uploadTargetBytes) return new File([blob], `${displayName(file)}.webp`, { type: "image/webp" });
      scale *= .82;
    }
  } finally {
    source.close();
  }
  throw new Error(`「${file.name}」无法压缩至可上传体积，请换一张尺寸更小的图片。`);
}

async function readUploadResponse(response: Response) {
  const result = await response.json().catch(() => null) as { error?: string } | null;
  if (!response.ok) throw new Error(result?.error || (response.status === 413 ? "图片仍超过上传通道限制，请重试。" : "上传未完成，请稍后再试。"));
  return result;
}

async function stageForArchive(file: File, kind: "illustration" | "photo", accessToken: string) {
  const data = new FormData();
  data.append("kind", kind);
  data.append("file", file);
  const response = await fetch("/api/photo-diary?upload=stage", { method: "POST", headers: accessToken ? { "x-photo-diary-token": accessToken } : {}, body: data });
  const result = await readUploadResponse(response) as { key?: string } | null;
  if (!result?.key) throw new Error("图片暂存未完成，请稍后再试。");
  return result.key;
}

async function commitArchivePair(illustrationKey: string, photoKey: string, title: string, accessToken: string) {
  const response = await fetch("/api/photo-diary?upload=commit", {
    method: "POST",
    headers: { "content-type": "application/json", ...(accessToken ? { "x-photo-diary-token": accessToken } : {}) },
    body: JSON.stringify({ illustrationKey, photoKey, title }),
  });
  const result = await readUploadResponse(response) as { entry?: DiaryEntry } | null;
  if (!result?.entry) throw new Error("照片组归档未完成，请稍后再试。");
  return result.entry;
}

export function PhotoDiary({ embedded = false }: { embedded?: boolean }) {
  const [entries, setEntries] = useState<DiaryEntry[]>(initialEntries);
  const [selectedId, setSelectedId] = useState(initialEntries[0].id);
  const [fitScale, setFitScale] = useState(1);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [illustrations, setIllustrations] = useState<File[]>([]);
  const [photos, setPhotos] = useState<File[]>([]);
  const [accessToken, setAccessToken] = useState("");
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0);
  const paperRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const originalPhotoRef = useRef<HTMLImageElement>(null);
  const shouldScrollStripRef = useRef(false);

  useEffect(() => {
    const fitToScreen = () => {
      if (!paperRef.current || window.innerWidth < 900) {
        setFitScale(1);
        return;
      }
      const availableHeight = Math.max(620, window.innerHeight - 36);
      const availableWidth = Math.max(900, window.innerWidth - 20);
      setFitScale(Math.max(.52, Math.floor(Math.min(1, availableHeight / 900, availableWidth / 1680) * 1000) / 1000));
    };
    const frame = window.requestAnimationFrame(fitToScreen);
    window.addEventListener("resize", fitToScreen);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("resize", fitToScreen); };
  }, []);

  useEffect(() => {
    fetch("/api/photo-diary", { cache: "no-store" })
      .then(async (response) => response.ok ? response.json() : Promise.reject())
      .then((data: { entries?: DiaryEntry[] }) => {
        if (data.entries?.length) {
          const catalog = swapFirstAndFifteenth([...initialEntries, ...data.entries]);
          setEntries(catalog);
          setSelectedId(catalog[0].id);
        }
      })
      .catch(() => { /* The archive stays browseable with the editorial samples before storage is configured. */ });
  }, []);

  const selected = useMemo(() => entries.find((entry) => entry.id === selectedId) ?? entries[0], [entries, selectedId]);
  const persistentCount = useMemo(() => entries.filter((entry) => entry.persistent).length, [entries]);

  useEffect(() => {
    if (!shouldScrollStripRef.current) return;
    shouldScrollStripRef.current = false;
    const active = stripRef.current?.querySelector<HTMLButtonElement>(".diary-thumb.is-selected");
    active?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [selectedId]);

  useEffect(() => {
    const photo = originalPhotoRef.current;
    if (!photo) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const breath = gsap.fromTo(photo, {
        scale: .982,
        yPercent: .18,
        rotationX: .18,
        rotationY: -.45,
      }, {
        scale: 1,
        yPercent: -.18,
        rotationX: -.18,
        rotationY: .45,
        duration: 4.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        transformOrigin: "50% 50%",
        force3D: true,
      });
      const frame = photo.parentElement;
      let isInView = true;
      const visibilityObserver = frame && "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
          isInView = entry.isIntersecting;
          isInView && !document.hidden ? breath.resume() : breath.pause();
        }, { threshold: .05 })
        : null;
      if (frame) visibilityObserver?.observe(frame);
      const syncWithPageVisibility = () => !document.hidden && isInView ? breath.resume() : breath.pause();
      document.addEventListener("visibilitychange", syncWithPageVisibility);

      return () => {
        visibilityObserver?.disconnect();
        document.removeEventListener("visibilitychange", syncWithPageVisibility);
      };
    });

    return () => motion.revert();
  }, []);

  const scrollStrip = (direction: "previous" | "next") => {
    stripRef.current?.scrollBy({ left: direction === "next" ? 520 : -520, behavior: "smooth" });
  };

  const chooseFiles = (setFiles: (files: File[]) => void) => (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.some((file) => !imageTypes.has(file.type) || file.size > maxSourceFileSize)) {
      setStatus("请使用 JPG、PNG、WebP 或 AVIF，单张源文件不超过 50MB。");
      event.target.value = "";
      return;
    }
    setFiles(files);
    setStatus("");
  };

  const uploadPair = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!illustrations.length || !photos.length) { setStatus("请先选择手绘图和对应原片。"); return; }
    if (illustrations.length !== photos.length) { setStatus("手绘图与原片的数量需要相同，系统会按选择顺序配对。"); return; }
    if (persistentCount + illustrations.length > maxEntries) { setStatus(`照片目录最多保留 ${maxEntries} 组；目前只能再上传 ${maxEntries - persistentCount} 组。`); return; }
    setIsSaving(true);
    const archived: DiaryEntry[] = [];
    try {
      for (let index = 0; index < illustrations.length; index += 1) {
        setStatus(`正在整理并归档 ${index + 1} / ${illustrations.length} 组照片…`);
        const [illustration, photo] = await Promise.all([optimiseForArchive(illustrations[index]), optimiseForArchive(photos[index])]);
        const illustrationKey = await stageForArchive(illustration, "illustration", accessToken);
        const photoKey = await stageForArchive(photo, "photo", accessToken);
        const entry = await commitArchivePair(illustrationKey, photoKey, displayName(photos[index]), accessToken);
        archived.push(entry);
        setEntries((items) => swapFirstAndFifteenth([...featuredEntries, ...items.filter((item) => item.persistent), entry]));
        shouldScrollStripRef.current = true;
        setSelectedId(entry.id);
      }
      shouldScrollStripRef.current = true;
      setSelectedId(archived.at(-1)?.id ?? selectedId);
      setIllustrations([]);
      setPhotos([]);
      setFileInputKey((key) => key + 1);
      setStatus(`已永久归档 ${archived.length} 组照片。点击上方手绘图即可切换原片。`);
      window.setTimeout(() => setIsManagerOpen(false), 800);
    } catch (error) {
      const message = error instanceof Error ? error.message : "上传未完成，请稍后再试。";
      setStatus(archived.length ? `已归档 ${archived.length} 组；${message}` : message);
    } finally { setIsSaving(false); }
  };

  const deleteSelectedPair = async () => {
    const entry = selected;
    if (!entry?.persistent) return;
    if (!accessToken) {
      setStatus("请先输入上传口令，再删除当前照片组。");
      return;
    }
    if (!window.confirm(`确定删除「${entry.title}」这组插画和原片吗？此操作无法撤销。`)) return;

    setIsSaving(true);
    setStatus("正在删除这一组照片…");
    try {
      const response = await fetch(`/api/photo-diary?id=${encodeURIComponent(entry.id)}`, {
        method: "DELETE",
        headers: { "x-photo-diary-token": accessToken },
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(result?.error || "删除未完成，请稍后再试。");
      }
      const remaining = entries.filter((item) => item.id !== entry.id);
      const nextEntries = remaining.length ? swapFirstAndFifteenth([...featuredEntries, ...remaining]) : initialEntries;
      setEntries(nextEntries);
      shouldScrollStripRef.current = true;
      setSelectedId(nextEntries[0].id);
      setStatus("已删除当前照片组。");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "删除未完成，请稍后再试。");
    } finally { setIsSaving(false); }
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
                <button className="topbar-link" type="button" onClick={() => setIsManagerOpen(true)}>UPLOAD PAIR</button>
              </nav>
            </header>}

            <ChapterTitleBar
              number="03"
              tone="photo"
              eyebrow="PHOTO DIARY"
              folio="WEEKEND PICTURE PAPER · P.04"
              title="PHOTO"
              accentTitle="DIARY"
              titleId="photo-diary-title"
              description="A small archive of places, light and people. 点击任意插画查看原片。"
            />

            <section className="diary-strip" aria-label="手绘照片目录">
              <button className="diary-strip__arrow" type="button" onClick={() => scrollStrip("previous")} aria-label="向前浏览插画">←</button>
              <div ref={stripRef} className="diary-contact-sheet" role="list">
                {entries.map((entry, index) => <button key={entry.id} type="button" role="listitem" className={`diary-thumb ${entry.id === selected?.id ? "is-selected" : ""}`} onClick={() => { shouldScrollStripRef.current = true; setSelectedId(entry.id); }} aria-pressed={entry.id === selected?.id} aria-label={`打开第 ${String(index + 1).padStart(3, "0")} 张照片：${entry.title}`}>
                  <span className="diary-thumb__paper"><img src={entry.illustrationUrl} alt="" /></span><b>{String(index + 1).padStart(3, "0")}</b>
                </button>)}
              </div>
              <button className="diary-strip__arrow" type="button" onClick={() => scrollStrip("next")} aria-label="向后浏览插画">→</button>
            </section>

            {selected && <section className="diary-feature" aria-live="polite">
              <div className="diary-feature__index"><span>{String(entries.findIndex((entry) => entry.id === selected.id) + 1).padStart(3, "0")}</span><i> / {String(entries.length).padStart(3, "0")}</i></div>
              <div className="diary-feature__photo"><img ref={originalPhotoRef} src={selected.photoUrl} alt={selected.title || "Photo diary original"} /></div>
              <i className="diary-feature__balance" aria-hidden="true" />
            </section>}
          </main>
        </div>
      </div>

      {isManagerOpen && <div className="diary-upload-backdrop" role="presentation" onMouseDown={() => !isSaving && setIsManagerOpen(false)}>
        <form className="diary-upload-dialog" onSubmit={uploadPair} onMouseDown={(event) => event.stopPropagation()} aria-label="上传一组 Photo Diary 图片">
          <button className="diary-upload-dialog__close" type="button" onClick={() => setIsManagerOpen(false)} aria-label="关闭上传窗口">×</button>
          <span>PHOTO DIARY · ADMIN</span><h2>ARCHIVE PAIRS</h2><p>可一次选择多组；手绘图与原片会按选择顺序配对。</p>
          <label>手绘插画 <input key={`illustration-${fileInputKey}`} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" onChange={chooseFiles(setIllustrations)} required /></label>
          <label>对应原片 <input key={`photo-${fileInputKey}`} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" onChange={chooseFiles(setPhotos)} required /></label>
          <label>上传口令 <input type="password" value={accessToken} onChange={(event) => setAccessToken(event.target.value)} placeholder="仅管理者需要" autoComplete="current-password" /></label>
          <small>已选择：插画 {illustrations.length} 张 · 原片 {photos.length} 张。支持大图（单张源文件最大 50MB），上传时会保持比例并优化为网页展示尺寸。</small>
          <p className="diary-upload-status" aria-live="polite">{status}</p>
          <button className="diary-upload-submit" type="submit" disabled={isSaving}>{isSaving ? "ARCHIVING…" : `SAVE ${illustrations.length || ""} PAIR${illustrations.length === 1 ? "" : "S"} →`}</button>
          {selected?.persistent && <div className="diary-delete-pair">
            <span>CURRENT PAIR · {String(entries.findIndex((entry) => entry.id === selected.id) + 1).padStart(3, "0")}</span>
            <button className="diary-delete-pair__button" type="button" onClick={deleteSelectedPair} disabled={isSaving}>DELETE CURRENT PAIR</button>
          </div>}
        </form>
      </div>}
    </div>
  );
}
