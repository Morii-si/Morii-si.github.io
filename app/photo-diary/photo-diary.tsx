"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { defaultPhotos } from "../photo-data";

type DiaryEntry = {
  id: string;
  illustrationUrl: string;
  photoUrl: string;
  title: string;
  position: number;
  persistent?: boolean;
};

const seedEntries: DiaryEntry[] = Array.from({ length: 20 }, (_, index) => {
  const photo = defaultPhotos[index % defaultPhotos.length];
  return {
    id: `sample-${index + 1}`,
    illustrationUrl: photo.image,
    photoUrl: photo.image,
    title: photo.title,
    position: index + 1,
  };
});

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

export function PhotoDiary() {
  const [entries, setEntries] = useState<DiaryEntry[]>(seedEntries);
  const [selectedId, setSelectedId] = useState(seedEntries[0].id);
  const [fitScale, setFitScale] = useState(1);
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [illustration, setIllustration] = useState<File | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [accessToken, setAccessToken] = useState("");
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const paperRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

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
          setEntries(data.entries);
          setSelectedId(data.entries[0].id);
        }
      })
      .catch(() => { /* The archive stays browseable with the editorial samples before storage is configured. */ });
  }, []);

  const selected = useMemo(() => entries.find((entry) => entry.id === selectedId) ?? entries[0], [entries, selectedId]);

  useEffect(() => {
    const active = stripRef.current?.querySelector<HTMLButtonElement>(".diary-thumb.is-selected");
    active?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [selectedId]);

  const scrollStrip = (direction: "previous" | "next") => {
    stripRef.current?.scrollBy({ left: direction === "next" ? 520 : -520, behavior: "smooth" });
  };

  const chooseFile = (setFile: (file: File | null) => void) => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (file && (!imageTypes.has(file.type) || file.size > 12 * 1024 * 1024)) {
      setStatus("请使用 JPG、PNG、WebP 或 AVIF，单张不超过 12MB。");
      event.target.value = "";
      return;
    }
    setFile(file);
    setStatus("");
  };

  const uploadPair = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!illustration || !photo) { setStatus("请先选择一张手绘图和一张对应原片。"); return; }
    setIsSaving(true);
    setStatus("正在归档这一组照片…");
    const data = new FormData();
    data.append("illustration", illustration);
    data.append("photo", photo);
    data.append("title", photo.name.replace(/\.[^.]+$/, ""));
    try {
      const response = await fetch("/api/photo-diary", { method: "POST", headers: accessToken ? { "x-photo-diary-token": accessToken } : {}, body: data });
      const result = await response.json() as { entry?: DiaryEntry; error?: string };
      if (!response.ok || !result.entry) throw new Error(result.error || "上传未完成，请稍后再试。");
      setEntries((items) => [...items, result.entry!]);
      setSelectedId(result.entry.id);
      setIllustration(null);
      setPhoto(null);
      setStatus("已永久归档。点击上方手绘图即可切换原片。");
      window.setTimeout(() => setIsManagerOpen(false), 800);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "上传未完成，请稍后再试。");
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
      const nextEntries = remaining.length ? remaining : seedEntries;
      setEntries(nextEntries);
      setSelectedId(nextEntries[0].id);
      setStatus("已删除当前照片组。");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "删除未完成，请稍后再试。");
    } finally { setIsSaving(false); }
  };

  return (
    <div className="morii-root layout-wide-column-one photo-diary-root">
      <div className="reading-canvas">
        <div className="reading-paper" style={{ "--fit-scale": fitScale } as React.CSSProperties}>
          <main ref={paperRef} className="newspaper photo-diary-paper" aria-label="The Morii Edition Photo Diary">
            <header className="topbar photo-diary-topbar">
              <p>THE MORII EDITION</p>
              <nav aria-label="Photo Diary navigation">
                <Link className="topbar-link" href="/">← HOME</Link>
                <button className="topbar-link" type="button" onClick={() => setIsManagerOpen(true)}>UPLOAD PAIR</button>
              </nav>
            </header>

            <section className="diary-intro" aria-labelledby="photo-diary-title">
              <div><span>COLLECTION OF MOMENTS</span><h1 id="photo-diary-title">PHOTO DIARY</h1><p>一些生活的片段，记录和收藏。</p></div>
              <p className="diary-instruction">点击任意插画<br />查看原片 ↗</p>
            </section>

            <section className="diary-strip" aria-label="手绘照片目录">
              <button className="diary-strip__arrow" type="button" onClick={() => scrollStrip("previous")} aria-label="向前浏览插画">←</button>
              <div ref={stripRef} className="diary-contact-sheet" role="list">
                {entries.map((entry, index) => <button key={entry.id} type="button" role="listitem" className={`diary-thumb ${entry.id === selected?.id ? "is-selected" : ""}`} onClick={() => setSelectedId(entry.id)} aria-pressed={entry.id === selected?.id} aria-label={`打开第 ${String(index + 1).padStart(3, "0")} 张照片：${entry.title}`}>
                  <span className="diary-thumb__paper"><img src={entry.illustrationUrl} alt="" /></span><b>{String(index + 1).padStart(3, "0")}</b>
                </button>)}
              </div>
              <button className="diary-strip__arrow" type="button" onClick={() => scrollStrip("next")} aria-label="向后浏览插画">→</button>
            </section>

            {selected && <section className="diary-feature" aria-live="polite">
              <div className="diary-feature__index"><span>{String(entries.findIndex((entry) => entry.id === selected.id) + 1).padStart(3, "0")}</span><i> / {String(entries.length).padStart(3, "0")}</i></div>
              <div className="diary-feature__photo"><img src={selected.photoUrl} alt={selected.title || "Photo diary original"} /></div>
              <i className="diary-feature__balance" aria-hidden="true" />
            </section>}
          </main>
        </div>
      </div>

      {isManagerOpen && <div className="diary-upload-backdrop" role="presentation" onMouseDown={() => !isSaving && setIsManagerOpen(false)}>
        <form className="diary-upload-dialog" onSubmit={uploadPair} onMouseDown={(event) => event.stopPropagation()} aria-label="上传一组 Photo Diary 图片">
          <button className="diary-upload-dialog__close" type="button" onClick={() => setIsManagerOpen(false)} aria-label="关闭上传窗口">×</button>
          <span>PHOTO DIARY · ADMIN</span><h2>ARCHIVE A PAIR</h2><p>每次上传一张手绘插画和一张对应原片。</p>
          <label>手绘插画 <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={chooseFile(setIllustration)} required /></label>
          <label>对应原片 <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={chooseFile(setPhoto)} required /></label>
          <label>上传口令 <input type="password" value={accessToken} onChange={(event) => setAccessToken(event.target.value)} placeholder="仅管理者需要" autoComplete="current-password" /></label>
          <small>支持 JPG / PNG / WebP / AVIF，单张最大 12MB。</small>
          <p className="diary-upload-status" aria-live="polite">{status}</p>
          <button className="diary-upload-submit" type="submit" disabled={isSaving}>{isSaving ? "ARCHIVING…" : "SAVE PAIR →"}</button>
          {selected?.persistent && <div className="diary-delete-pair">
            <span>CURRENT PAIR · {String(entries.findIndex((entry) => entry.id === selected.id) + 1).padStart(3, "0")}</span>
            <button className="diary-delete-pair__button" type="button" onClick={deleteSelectedPair} disabled={isSaving}>DELETE CURRENT PAIR</button>
          </div>}
        </form>
      </div>}
    </div>
  );
}
