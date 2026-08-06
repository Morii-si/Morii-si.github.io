"use client";

import { ChangeEvent, MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import OriginalApp from "../src/App";

type Mode = "view" | "edit" | "arrange" | "comment";
type Note = {
  id: string;
  target: string;
  text: string;
  relX: number;
  relY: number;
  resolved: boolean;
  createdAt: string;
};
type Draft = {
  texts: Record<string, string>;
  images: Record<string, string>;
  sectionOrder: string[];
  notes: Note[];
};

const STORAGE_KEY = "morii-studio-draft-v1";
const emptyDraft: Draft = { texts: {}, images: {}, sectionOrder: [], notes: [] };

function safeLoad(): Draft {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...emptyDraft, ...JSON.parse(stored) } : emptyDraft;
  } catch {
    return emptyDraft;
  }
}

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export function MoriiEditor() {
  const [mode, setMode] = useState<Mode>("view");
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [ready, setReady] = useState(false);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [composer, setComposer] = useState<{ target: string; relX: number; relY: number } | null>(null);
  const [commentText, setCommentText] = useState("");
  const [panelOpen, setPanelOpen] = useState(true);
  const [saved, setSaved] = useState(true);
  const siteRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const imageTargetRef = useRef<string | null>(null);
  const draggedSection = useRef<string | null>(null);

  useEffect(() => {
    setDraft(safeLoad());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    setSaved(false);
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
        setSaved(true);
      } catch {
        setSaved(false);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [draft, ready]);

  const indexElements = useCallback(() => {
    const root = siteRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("main > section"));
    sections.forEach((section, sectionIndex) => {
      const sectionId = section.id || `section-${sectionIndex + 1}`;
      section.dataset.moriiSection = sectionId;
      const leaves = Array.from(section.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,li,blockquote,span"))
        .filter((el) => el.children.length === 0 && Boolean(el.textContent?.trim()));
      leaves.forEach((el, index) => {
        const key = `${sectionId}:text:${index}`;
        el.dataset.moriiEditId = key;
        if (draft.texts[key] !== undefined && el.textContent !== draft.texts[key]) el.textContent = draft.texts[key];
        el.contentEditable = mode === "edit" ? "true" : "false";
        el.spellcheck = mode === "edit";
      });
      Array.from(section.querySelectorAll<HTMLImageElement>("img")).forEach((img, index) => {
        const key = `${sectionId}:image:${index}`;
        img.dataset.moriiImageId = key;
        if (draft.images[key] && img.src !== draft.images[key]) img.src = draft.images[key];
      });
      section.draggable = mode === "arrange";
    });

    const main = root.querySelector("main");
    if (main && draft.sectionOrder.length) {
      draft.sectionOrder.forEach((id) => {
        const section = main.querySelector<HTMLElement>(`[data-morii-section="${id}"]`);
        if (section) main.appendChild(section);
      });
    }
  }, [draft.images, draft.sectionOrder, draft.texts, mode]);

  useEffect(() => {
    indexElements();
    const root = siteRef.current;
    if (!root) return;
    const observer = new MutationObserver(() => window.requestAnimationFrame(indexElements));
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [indexElements]);

  useEffect(() => {
    const root = siteRef.current;
    if (!root) return;

    const blur = (event: FocusEvent) => {
      if (mode !== "edit") return;
      const target = event.target as HTMLElement;
      const key = target.dataset.moriiEditId;
      if (!key) return;
      setDraft((current) => ({ ...current, texts: { ...current.texts, [key]: target.innerText } }));
    };
    const click = (event: globalThis.MouseEvent) => {
      const target = event.target as HTMLElement;
      if (mode === "edit" && target instanceof HTMLImageElement && target.dataset.moriiImageId) {
        event.preventDefault();
        event.stopPropagation();
        imageTargetRef.current = target.dataset.moriiImageId;
        fileRef.current?.click();
      }
      if (mode === "comment") {
        const commentTarget = target.closest<HTMLElement>("[data-morii-edit-id],[data-morii-image-id],[data-morii-section]");
        if (!commentTarget) return;
        event.preventDefault();
        event.stopPropagation();
        const key = commentTarget.dataset.moriiEditId || commentTarget.dataset.moriiImageId || commentTarget.dataset.moriiSection;
        if (!key) return;
        const rect = commentTarget.getBoundingClientRect();
        setComposer({
          target: key,
          relX: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)),
          relY: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)),
        });
        setPanelOpen(true);
      }
    };
    root.addEventListener("focusout", blur, true);
    root.addEventListener("click", click, true);
    return () => {
      root.removeEventListener("focusout", blur, true);
      root.removeEventListener("click", click, true);
    };
  }, [mode]);

  const changeImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const key = imageTargetRef.current;
    if (!file || !key) return;
    const image = new Image();
    image.onload = () => {
      const max = 1400;
      const scale = Math.min(1, max / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL("image/jpeg", 0.82);
      setDraft((current) => ({ ...current, images: { ...current.images, [key]: data } }));
      URL.revokeObjectURL(image.src);
    };
    image.src = URL.createObjectURL(file);
    event.target.value = "";
  };

  const sectionDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    if (mode !== "arrange") return;
    const section = (event.target as HTMLElement).closest<HTMLElement>("[data-morii-section]");
    if (!section?.dataset.moriiSection) return;
    draggedSection.current = section.dataset.moriiSection;
    event.dataTransfer.effectAllowed = "move";
  };

  const sectionDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    if (mode !== "arrange" || !draggedSection.current) return;
    const over = (event.target as HTMLElement).closest<HTMLElement>("[data-morii-section]");
    const main = siteRef.current?.querySelector("main");
    const dragged = main?.querySelector<HTMLElement>(`[data-morii-section="${draggedSection.current}"]`);
    if (!over || !dragged || over === dragged || !main) return;
    event.preventDefault();
    const before = event.clientY < over.getBoundingClientRect().top + over.getBoundingClientRect().height / 2;
    main.insertBefore(dragged, before ? over : over.nextSibling);
  };

  const sectionDragEnd = () => {
    const order = Array.from(siteRef.current?.querySelectorAll<HTMLElement>("main > section") ?? [])
      .map((el) => el.dataset.moriiSection).filter(Boolean) as string[];
    setDraft((current) => ({ ...current, sectionOrder: order }));
    draggedSection.current = null;
  };

  const addNote = () => {
    if (!composer || !commentText.trim()) return;
    const note: Note = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      target: composer.target,
      text: commentText.trim(),
      relX: composer.relX,
      relY: composer.relY,
      resolved: false,
      createdAt: new Date().toISOString(),
    };
    setDraft((current) => ({ ...current, notes: [...current.notes, note] }));
    setCommentText("");
    setComposer(null);
  };

  const selectMode = (next: Mode) => {
    setMode(next);
    setComposer(null);
    setSelectedSection(null);
    if (next !== "view") setPanelOpen(true);
  };

  const exportReview = () => {
    const active = draft.notes.filter((note) => !note.resolved);
    const markdown = [
      "# Morii 网站修改清单",
      "",
      `导出时间：${new Date().toLocaleString("zh-CN")}`,
      "",
      ...active.flatMap((note, index) => [`## ${index + 1}. ${note.target}`, "", note.text, ""]),
      `已修改文字：${Object.keys(draft.texts).length} 处`,
      `已替换图片：${Object.keys(draft.images).length} 张`,
    ].join("\n");
    download("morii-review.md", markdown, "text/markdown");
  };

  const resetDraft = () => {
    if (!window.confirm("清除本机的文字、图片、排序和批注修改？")) return;
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  return (
    <div className={`morii-studio mode-${mode}`}>
      <div
        className="morii-site"
        ref={siteRef}
        onDragStart={sectionDragStart}
        onDragOver={sectionDragOver}
        onDragEnd={sectionDragEnd}
        onClick={(event: MouseEvent<HTMLDivElement>) => {
          if (mode !== "arrange") return;
          const section = (event.target as HTMLElement).closest<HTMLElement>("[data-morii-section]");
          if (section?.dataset.moriiSection) setSelectedSection(section.dataset.moriiSection);
        }}
      >
        {ready && <OriginalApp />}
      </div>

      <input ref={fileRef} hidden type="file" accept="image/*" onChange={changeImage} />

      <header className="studio-toolbar">
        <div className="studio-brand"><span>M</span><div><strong>Morii Studio</strong><small>{saved ? "已保存到本机" : "保存中…"}</small></div></div>
        <div className="mode-switch" role="group" aria-label="编辑模式">
          {(["view", "edit", "arrange", "comment"] as Mode[]).map((item) => (
            <button key={item} className={mode === item ? "active" : ""} onClick={() => selectMode(item)}>
              {{ view: "浏览", edit: "编辑", arrange: "排版", comment: "批注" }[item]}
            </button>
          ))}
        </div>
        <div className="studio-actions">
          <button onClick={exportReview}>导出修改清单</button>
          {mode !== "view" && <button onClick={() => setPanelOpen((open) => !open)}>{panelOpen ? "收起面板" : "打开面板"}</button>}
        </div>
      </header>

      {mode !== "view" && panelOpen && (
        <aside className="studio-panel">
          <div className="panel-heading"><small>THE MORII EDITION / STUDIO</small><button onClick={() => setPanelOpen(false)}>×</button></div>
          {mode === "edit" && <>
            <h2>直接改内容</h2>
            <p>点击页面里的文字即可输入。点击任意图片即可替换；图片会自动压缩后保存到当前浏览器。</p>
            <div className="instruction"><b>提示</b><span>双击文字可快速选词。离开文字框后自动保存。</span></div>
          </>}
          {mode === "arrange" && <>
            <h2>重新编排章节</h2>
            <p>按住整块章节上下拖动。当前只允许章节级排序，避免破坏手机端布局。</p>
            {selectedSection && <div className="selection-chip">已选择：{selectedSection}</div>}
          </>}
          {mode === "comment" && <>
            <h2>把想法钉在页面上</h2>
            <p>点击任何文字、图片或章节，写下你的修改意见。</p>
            {composer && <div className="comment-composer">
              <small>批注对象</small><b>{composer.target}</b>
              <textarea autoFocus value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="例如：这里太像简历，希望更像产品故事……" />
              <div><button onClick={() => setComposer(null)}>取消</button><button className="primary" onClick={addNote}>添加批注</button></div>
            </div>}
            <div className="note-list">
              {draft.notes.length === 0 && <div className="empty-notes">还没有批注。去页面上点一下试试。</div>}
              {draft.notes.map((note, index) => <article className={note.resolved ? "resolved" : ""} key={note.id}>
                <button className="note-index" onClick={() => document.querySelector<HTMLElement>(`[data-morii-edit-id="${note.target}"],[data-morii-image-id="${note.target}"],[data-morii-section="${note.target}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" })}>{index + 1}</button>
                <div><small>{note.target}</small><p>{note.text}</p><button onClick={() => setDraft((current) => ({ ...current, notes: current.notes.map((item) => item.id === note.id ? { ...item, resolved: !item.resolved } : item) }))}>{note.resolved ? "重新打开" : "标记完成"}</button></div>
              </article>)}
            </div>
          </>}
          <div className="panel-footer"><button onClick={() => download("morii-draft.json", JSON.stringify(draft, null, 2), "application/json")}>备份编辑数据</button><button className="danger" onClick={resetDraft}>恢复原稿</button></div>
        </aside>
      )}
    </div>
  );
}
