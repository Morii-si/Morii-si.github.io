"use client";

import { ChangeEvent, PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";

type BlockType = "text" | "image";
type Block = {
  id: string;
  type: BlockType;
  x: number;
  y: number;
  w: number;
  h: number;
  text?: string;
  image?: string;
  variant?: "headline" | "label" | "body";
};

const starterBlocks: Block[] = [
  { id: "left-image", type: "image", x: 4, y: 9, w: 29, h: 15 },
  { id: "left-label", type: "text", x: 4, y: 25, w: 29, h: 5, text: "PRODUCT NOTES", variant: "label" },
  { id: "left-copy", type: "text", x: 4, y: 30, w: 29, h: 7, text: "Building useful AI products from fuzzy ideas to shipped experiences.", variant: "body" },
  { id: "center-title", type: "text", x: 35, y: 10, w: 30, h: 10, text: "ALL WORK!", variant: "label" },
  { id: "center-copy", type: "text", x: 36, y: 20, w: 28, h: 14, text: "Selected experiments,\nproducts & ideas.", variant: "headline" },
  { id: "right-image", type: "image", x: 68, y: 9, w: 28, h: 15 },
  { id: "right-label", type: "text", x: 68, y: 25, w: 28, h: 5, text: "CURRENTLY EXPLORING", variant: "label" },
  { id: "right-copy", type: "text", x: 68, y: 30, w: 28, h: 7, text: "Interfaces where people and intelligent systems think together.", variant: "body" },
];

const STORAGE_KEY = "morii-editor-v1";

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function Home() {
  const [blocks, setBlocks] = useState<Block[]>(starterBlocks);
  const [selected, setSelected] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [panel, setPanel] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string; dx: number; dy: number } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setBlocks(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(blocks));
  }, [blocks, ready]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!editing || !selected || (event.target as HTMLElement)?.isContentEditable) return;
      const amount = event.shiftKey ? 2 : 0.4;
      const moves: Record<string, [number, number]> = {
        ArrowLeft: [-amount, 0], ArrowRight: [amount, 0], ArrowUp: [0, -amount], ArrowDown: [0, amount],
      };
      if (moves[event.key]) {
        event.preventDefault();
        const [mx, my] = moves[event.key];
        setBlocks((items) => items.map((b) => b.id === selected ? { ...b, x: b.x + mx, y: b.y + my } : b));
      }
      if (event.key === "Backspace" || event.key === "Delete") {
        setBlocks((items) => items.filter((b) => b.id !== selected));
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing, selected]);

  const replay = () => {
    setEditing(false);
    setSelected(null);
    setPlaying(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPlaying(true)));
  };

  const beginDrag = (event: ReactPointerEvent, block: Block) => {
    if (!editing || !canvasRef.current) return;
    event.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    dragRef.current = { id: block.id, dx: event.clientX - rect.left - block.x * rect.width / 100, dy: event.clientY - rect.top - block.y * rect.height / 100 };
    setSelected(block.id);
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  };

  const drag = (event: ReactPointerEvent) => {
    if (!dragRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(98, (event.clientX - rect.left - dragRef.current.dx) / rect.width * 100));
    const y = Math.max(0, Math.min(96, (event.clientY - rect.top - dragRef.current.dy) / rect.height * 100));
    const id = dragRef.current.id;
    setBlocks((items) => items.map((b) => b.id === id ? { ...b, x, y } : b));
  };

  const upload = (event: ChangeEvent<HTMLInputElement>, id: string) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setBlocks((items) => items.map((b) => b.id === id ? { ...b, image: String(reader.result) } : b));
    reader.readAsDataURL(file);
  };

  const addBlock = (type: BlockType) => {
    const id = uid();
    setBlocks((items) => [...items, type === "text"
      ? { id, type, x: 37, y: 39, w: 26, h: 8, text: "DOUBLE-CLICK TO EDIT", variant: "label" }
      : { id, type, x: 37, y: 39, w: 26, h: 16 }]);
    setSelected(id);
  };

  const selectedBlock = blocks.find((b) => b.id === selected);

  return (
    <main className={`app-shell ${editing ? "is-editing" : ""}`}>
      <div className="ambient" />
      <div className={`camera ${playing ? "play-intro" : "intro-end"}`}>
        <section className="paper" aria-label="Morii Tang portfolio opening canvas">
          <header className="masthead">
            <span>Shanghai, CN</span><strong>THE MORII EDITION</strong><button aria-label="Open menu"><i /><i /></button>
          </header>
          <div
            className="composition"
            ref={canvasRef}
            onPointerMove={drag}
            onPointerUp={() => { dragRef.current = null; }}
            onPointerLeave={() => { dragRef.current = null; }}
          >
            {blocks.map((block, index) => (
              <div
                key={block.id}
                className={`block block-${block.type} ${block.variant ?? ""} ${selected === block.id ? "selected" : ""}`}
                style={{ left: `${block.x}%`, top: `${block.y}%`, width: `${block.w}%`, height: `${block.h}%`, zIndex: index + 1 }}
                onPointerDown={(event) => beginDrag(event, block)}
                onClick={() => editing && setSelected(block.id)}
              >
                {block.type === "text" ? (
                  <div
                    contentEditable={editing}
                    suppressContentEditableWarning
                    onPointerDown={(event) => editing && event.detail > 1 && event.stopPropagation()}
                    onBlur={(event) => setBlocks((items) => items.map((b) => b.id === block.id ? { ...b, text: event.currentTarget.innerText } : b))}
                  >{block.text}</div>
                ) : (
                  <>
                    {block.image ? <img src={block.image} alt="Uploaded portfolio visual" /> : <div className={`placeholder placeholder-${index % 3}`}><span>DROP IN<br />YOUR IMAGE</span></div>}
                    {editing && <label className="upload">Replace<input type="file" accept="image/*" onChange={(event) => upload(event, block.id)} /></label>}
                  </>
                )}
                {editing && <span className="drag-handle">MOVE</span>}
              </div>
            ))}
            <div className="nameplate" aria-label="Morii Tang"><span>MORII</span><span>TANG</span></div>
            <div className="below-fold">
              <p>AI PRODUCT<br />MANAGER!</p>
              <div className="portrait-placeholder">YOUR PORTRAIT</div>
              <h2>PRODUCT STRATEGY<br />INTERACTION DESIGN<br />CREATIVE TECHNOLOGY</h2>
            </div>
          </div>
        </section>
      </div>

      <nav className="top-actions" aria-label="Canvas actions">
        <button onClick={replay}>↻ Replay intro</button>
        <button className={editing ? "active" : ""} onClick={() => { setEditing((value) => !value); setPlaying(true); }}>{editing ? "Done editing" : "Edit canvas"}</button>
        {editing && <button onClick={() => setPanel((value) => !value)}>{panel ? "Hide tools" : "Show tools"}</button>}
      </nav>

      {editing && panel && (
        <aside className="editor-panel">
          <div><small>MORII CANVAS / 01</small><button aria-label="Close tools" onClick={() => setPanel(false)}>×</button></div>
          <h1>Compose your opening.</h1>
          <p>Drag any block. Double-click its words to rewrite. Your layout saves automatically on this device.</p>
          <div className="tool-row"><button onClick={() => addBlock("text")}>+ Text</button><button onClick={() => addBlock("image")}>+ Image</button></div>
          {selectedBlock ? (
            <section className="selection-tools">
              <small>SELECTED / {selectedBlock.type.toUpperCase()}</small>
              <label>Width <input type="range" min="8" max="70" value={selectedBlock.w} onChange={(e) => setBlocks((items) => items.map((b) => b.id === selected ? { ...b, w: Number(e.target.value) } : b))} /></label>
              <label>Height <input type="range" min="4" max="40" value={selectedBlock.h} onChange={(e) => setBlocks((items) => items.map((b) => b.id === selected ? { ...b, h: Number(e.target.value) } : b))} /></label>
              {selectedBlock.type === "text" && <label>Style <select value={selectedBlock.variant} onChange={(e) => setBlocks((items) => items.map((b) => b.id === selected ? { ...b, variant: e.target.value as Block["variant"] } : b))}><option value="label">Condensed</option><option value="headline">Editorial</option><option value="body">Body</option></select></label>}
              <button className="danger" onClick={() => { setBlocks((items) => items.filter((b) => b.id !== selected)); setSelected(null); }}>Delete block</button>
            </section>
          ) : <div className="empty-selection">Select a block to resize it.</div>}
          <button className="reset" onClick={() => { setBlocks(starterBlocks); setSelected(null); }}>Reset starter layout</button>
        </aside>
      )}

      {!editing && <div className="intro-hint">SCROLL OR CLICK EDIT TO MAKE IT YOURS <span>↓</span></div>}
    </main>
  );
}
