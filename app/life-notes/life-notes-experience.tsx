"use client";

import Link from "next/link";
import { useState } from "react";

type LifeNote = {
  id: "football" | "record" | "ticket" | "cibao";
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  alt: string;
};

const lifeNotes: LifeNote[] = [
  {
    id: "football",
    index: "01",
    eyebrow: "MATCH NIGHT · MADRID",
    title: "足球",
    subtitle: "Hala Madrid, y nada más.",
    body: "我喜欢足球里的速度、判断与默契。主队是皇家马德里——重要比赛值得认真熬夜，也值得为一次漂亮的配合反复回看。",
    image: "/life-football.jpg",
    alt: "草地上的足球与球鞋",
  },
  {
    id: "record",
    index: "02",
    eyebrow: "SIDE A · NOW PLAYING",
    title: "粤语歌",
    subtitle: "《火鸟》 / 《再见二丁目》",
    body: "最喜欢杨千嬅。粤语歌像一条私人时间线，把城市、旧朋友和没说完的话，一起收进唱片的纹路里。",
    image: "/life-music.jpg",
    alt: "唱片店里一排排黑胶唱片",
  },
  {
    id: "ticket",
    index: "03",
    eyebrow: "GATE OPEN · KEEP LOOKING",
    title: "机票",
    subtitle: "Window seat, scenic route.",
    body: "我喜欢旅行、摄影和绕远路。比起打卡，更想记住陌生城市的光、飞机落地前的云，以及计划之外遇见的小事。",
    image: "/life-travel.jpg",
    alt: "舷窗外穿过云层的飞机机翼",
  },
  {
    id: "cibao",
    index: "04",
    eyebrow: "EDITOR IN CHIEF · AGE 5",
    title: "瓷宝",
    subtitle: "Small dog, very big opinions.",
    body: "五岁的小比熊，也是家里最柔软、最有原则的主编。她负责提醒我：再忙，也要散步、晒太阳，并且认真欢迎每个回家的人。",
    image: "/life-cibao.png",
    alt: "一只白色比熊犬",
  },
];

function ObjectVisual({ id }: { id: LifeNote["id"] }) {
  if (id === "record") return <span className="life-object__visual life-record"><i /><b>千嬅</b></span>;
  if (id === "ticket") return <span className="life-object__visual life-ticket"><i>HKG</i><b>→</b><i>ANY</i><small>MORII AIR · 08A</small><em /></span>;
  if (id === "cibao") return <span className="life-object__visual life-dog"><img src="/life-cibao.png" alt="" /></span>;
  return <span className="life-object__visual life-football"><i /></span>;
}

export function LifeNotesExperience() {
  const [activeId, setActiveId] = useState<LifeNote["id"] | null>(null);
  const [pinnedId, setPinnedId] = useState<LifeNote["id"] | null>(null);

  const activate = (id: LifeNote["id"]) => setActiveId(id);
  const leave = () => setActiveId(pinnedId);
  const toggle = (id: LifeNote["id"]) => {
    const next = pinnedId === id ? null : id;
    setPinnedId(next);
    setActiveId(next);
  };

  return (
    <main className="life-remix">
      <header className="life-remix__topbar">
        <Link href="/">← THE MORII EDITION</Link>
        <span>COLUMN III · LIFE NOTES</span>
        <span>ISSUE 01 · PERSONAL ARCHIVE</span>
      </header>

      <section className="life-remix__masthead" aria-labelledby="life-remix-title">
        <div>
          <p>THE THINGS THAT KEEP ME CURIOUS</p>
          <h1 id="life-remix-title">LIFE, OFF THE CLOCK</h1>
        </div>
        <blockquote>
          工作之外，我把喜欢的东西留在手边。<br />
          <i>Four small objects, four ways of staying alive to the world.</i>
        </blockquote>
        <span aria-hidden="true">PRIVATE COLLECTION · 2026</span>
      </section>

      <section className="life-object-stage" aria-label="生活物件收藏：悬停、聚焦或点击查看手记">
        <div className="life-object-stage__legend">HOVER · FOCUS · TAP TO UNFOLD</div>
        <div className="life-object-stage__axis" aria-hidden="true"><i /><i /><i /><i /></div>

        {lifeNotes.map((note) => {
          const active = activeId === note.id;
          return (
            <article
              key={note.id}
              className={`life-object life-object--${note.id}${active ? " is-active" : ""}`}
              onMouseEnter={() => activate(note.id)}
              onMouseLeave={leave}
            >
              <button
                type="button"
                className="life-object__trigger"
                aria-expanded={active}
                aria-controls={`life-note-${note.id}`}
                onFocus={() => activate(note.id)}
                onBlur={leave}
                onClick={() => toggle(note.id)}
              >
                <span className="life-object__number">NO.{note.index}</span>
                <ObjectVisual id={note.id} />
                <span className="life-object__label">{note.title}<small>{note.eyebrow.split(" · ")[0]}</small></span>
              </button>

              <aside id={`life-note-${note.id}`} className="life-note-card" aria-hidden={!active}>
                <span>{note.eyebrow}</span>
                <img src={note.image} alt={note.alt} />
                <div><small>FIELD NOTE · {note.index}</small><h2>{note.title}</h2><em>{note.subtitle}</em><p>{note.body}</p></div>
              </aside>
            </article>
          );
        })}
      </section>

      <nav className="life-index" aria-label="生活手记物件索引">
        {lifeNotes.map((note) => (
          <button key={note.id} type="button" className={activeId === note.id ? "is-active" : ""} onMouseEnter={() => activate(note.id)} onMouseLeave={leave} onFocus={() => activate(note.id)} onClick={() => toggle(note.id)}>
            <i>{note.index}</i><span>{note.title}</span><small>{note.eyebrow}</small>
          </button>
        ))}
      </nav>
    </main>
  );
}
