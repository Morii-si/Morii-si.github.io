import type { CSSProperties, Metadata } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./long-exp.module.css";

export const metadata: Metadata = {
  title: "The Morii Edition · Long Experiment",
  description: "The Morii Edition extended as one continuous romantic broadsheet.",
};

const stops = [
  ["01", "元象科技", "AI战略", "2025.6", "SPATIAL AI"],
  ["02", "阶跃星辰", "Chatbot AI产品", "2025.9", "AGENT EVALUATION"],
  ["03", "商汤科技", "战投", "2026.1", "STRATEGIC INVESTMENT"],
  ["04", "字节跳动", "飞书AI产品", "2026.4", "COPILOT WORKFLOW"],
  ["05", "阿里巴巴", "千问AI产品", "2026.6", "MEMORY & MULTIMODAL"],
];

const chapters = [
  ["00", "COVER", "cover"],
  ["01", "WORK", "work"],
  ["02", "LIFE", "life"],
  ["03", "PHOTO", "photo"],
];

function ChapterNav({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav className={mobile ? styles.mobileNav : styles.rail} aria-label="长页章节目录">
      {chapters.map(([number, label, id]) => (
        <a key={id} href={`#${id}`}>
          <b>{number}</b><span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

function TurnPage({ tone, folio, label, lineOne, lineTwo }: { tone: "work" | "life" | "photo"; folio: string; label: string; lineOne: string; lineTwo: string }) {
  return (
    <div className={`${styles.turnPage} ${styles[`turnPage_${tone}`]}`} aria-hidden="true">
      <span className={styles.folio}>{folio}<br />THE MORII EDITION</span>
      <div className={styles.turnCopy}><small>{label}</small><strong>{lineOne}<br /><i>{lineTwo}</i></strong></div>
      <i className={styles.register} />
    </div>
  );
}

function SectionHeading({ number, kicker, title, href }: { number: string; kicker: string; title: string; href: string }) {
  return (
    <header className={styles.sectionHeading}>
      <span>{number}</span>
      <div><small>{kicker}</small><h2>{title}</h2></div>
      <Link href={href}>OPEN STANDALONE ↗</Link>
    </header>
  );
}

export default function LongExpPage() {
  return (
    <main className={styles.page}>
      <ChapterNav mobile />
      <div className={styles.roll}>
        <div className={styles.chapters}>
          <section id="cover" className={styles.chapter} aria-labelledby="cover-title">
            <article className={`${styles.sheet} ${styles.coverSheet}`}>
              <header className={styles.topbar}><span>+ A DREAMER&apos;S AI NATIVE LOG +</span><span>ISSUE 01 · 2026</span></header>
              <div className={styles.masthead}><h1 id="cover-title">THE MORII EDITION</h1><p>Building AI-native products from model capabilities to everyday utility.</p></div>
              <div className={styles.coverGrid}>
                <div className={styles.coverPrimary}>
                  <header className={styles.columnHead}><b>COLUMN I</b><h2>AI-NATIVE PRODUCT BUILDER</h2><p>→ turning model capabilities into useful experiences</p></header>
                  <blockquote className={styles.principle}><small>✦ AI PRODUCT PRINCIPLES</small>“Reduce interaction cost. Automate the right workflow. Design for the scenario—not the demo.”</blockquote>
                  <div className={`${styles.coverCard} ${styles.coverWork}`}><Link href="/work-log">OPEN WORK LOG</Link><h3>FIVE STEPS ACROSS AI UNICORNS &amp; TECH GIANTS</h3><ol>{stops.map(([n, company, role, date]) => <li key={company}><i>{n}</i><span>{company} · {role}</span><time>{date}</time></li>)}</ol></div>
                </div>
                <div className={styles.coverSecondary}>
                  <div className={styles.coverUpper}>
                    <article><header className={styles.columnHead}><b>COLUMN II</b><h2>BUSINESS &amp; PRODUCT SENSE</h2><p>→ finance-trained, product-minded</p></header><div className={`${styles.coverCard} ${styles.finance}`}><h3>▤ SJTU FINANCE BACKGROUND</h3><p>上海交通大学金融本硕</p><p>投行 · 投资 · 商业分析</p></div></article>
                    <article><header className={styles.columnHead}><b>COLUMN III</b><h2>LIFE OUTSIDE THE DECK</h2><p>→ things I genuinely enjoy</p></header><div className={`${styles.coverCard} ${styles.lifeCard}`}><Link href="/life-notes">OPEN LIFE NOTES</Link><h3>◆ LIFE HIGHLIGHTS</h3><p>摄影 · 旅行 · 粤语歌 · 足球 · 瓷宝</p></div></article>
                  </div>
                  <div className={`${styles.coverCard} ${styles.gallery}`}>
                    <Link href="/photo-diary">OPEN PHOTO DIARY</Link><h3>▣ DYNAMIC SCENIC ROUTES &amp; CREATIVE RHYTHM</h3>
                    <div className={styles.coverPhotos}>
                      {["/photo-diary/temple-garden-original.jpg", "/life-travel.jpg", "/photo-diary/cat-tree-original.jpg"].map((src, index) => <figure key={src}><Image src={src} alt="" fill sizes="(max-width: 760px) 28vw, 18vw" /><figcaption>{["Golden Hour", "City Walk", "Quiet Garden"][index]}</figcaption></figure>)}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </section>

          <section id="work" className={styles.chapter} aria-labelledby="work-title">
            <TurnPage tone="work" folio="SECOND EDITION · P.02" label="CAREER SUPPLEMENT · FIVE EXPOSURES" lineOne="Ambition," lineTwo="still developing." />
            <SectionHeading number="01" kicker="THE PROFESSIONAL JOURNEY" title="WORK LOG" href="/work-log" />
            <article className={`${styles.sheet} ${styles.workSheet}`}>
              <header className={styles.sheetHeader}><div><small>THE MORII EDITION · COLUMN I</small><h2 id="work-title">AI NATIVE JOURNEY</h2></div><span>FIVE CHAPTERS · ONE CONTINUOUS ROLL</span></header>
              <div className={styles.filmStage}>
                <div className={styles.canister}><b>MORII<br /><strong>AI NATIVE</strong><br />400</b></div>
                <div className={styles.filmStrip}>{stops.slice(0, 4).map(([n, company, , date, tag], index) => <article key={company} className={index === 2 ? styles.inFocus : ""}><small>{n} · MORII 400</small><i style={{ "--frame": index } as CSSProperties} /><strong>{company}</strong><span>{tag} · {date}</span></article>)}</div>
                <div className={styles.focusFrame}><small>FRAME 03</small><b>商汤科技</b><span>2026.01</span></div>
              </div>
              <ol className={styles.workTimeline}>{stops.map(([n, company]) => <li key={company}><i />{n}<b>{company}</b></li>)}<li><i />06<b>TO BE CONTINUED</b></li></ol>
            </article>
          </section>

          <section id="life" className={`${styles.chapter} ${styles.lifeChapter}`} aria-labelledby="life-title">
            <TurnPage tone="life" folio="THE SUNDAY INSERT · P.03" label="AN INTERMISSION FOR THE THINGS WE LOVE" lineOne="After hours," lineTwo="the world gets softer." />
            <SectionHeading number="02" kicker="THE THINGS THAT KEEP ME CURIOUS" title="LIFE NOTES" href="/life-notes" />
            <article className={`${styles.sheet} ${styles.lifeSheet}`}>
              <header className={styles.sheetHeader}><div><small>THE MORII EDITION · COLUMN III</small><h2 id="life-title">LIFE, OFF THE CLOCK</h2></div><p>Four small objects, four ways of staying alive to the world.</p></header>
              <div className={styles.objectStage}>
                {[
                  ["/life-football-romantic-v2.png", "THE BEAUTIFUL GAME", "REAL MADRID"],
                  ["/life-record-romantic-v2.png", "NOW PLAYING", "杨千嬅 · 火鸟"],
                  ["/life-ticket-romantic-v2.png", "WINDOW SEAT", "KEEP MOVING"],
                  ["/life-cibao-romantic-v2.png", "HOME COMPANION", "瓷宝 · FIVE YEARS OLD"],
                ].map(([src, label, title], index) => <figure key={src} style={{ "--object-index": index } as CSSProperties}><div><Image src={src} alt={title} fill sizes="(max-width: 760px) 42vw, 18vw" /></div><figcaption><small>{label}</small><b>{title}</b></figcaption></figure>)}
              </div>
            </article>
          </section>

          <section id="photo" className={`${styles.chapter} ${styles.photoChapter}`} aria-labelledby="photo-title">
            <TurnPage tone="photo" folio="WEEKEND PICTURE PAPER · P.04" label="A SMALL ARCHIVE OF LIGHT, WEATHER & MEMORY" lineOne="What the day" lineTwo="leaves behind." />
            <SectionHeading number="03" kicker="COLLECTION OF MOMENTS" title="PHOTO DIARY" href="/photo-diary" />
            <article className={`${styles.sheet} ${styles.photoSheet}`}>
              <header className={styles.sheetHeader}><div><small>THE MORII EDITION · ARCHIVE</small><h2 id="photo-title">PHOTO DIARY</h2><p>一些生活的片段，记录和收藏。</p></div><span>ILLUSTRATION / ORIGINAL<br />ONE MEMORY, TWO WAYS OF SEEING</span></header>
              <div className={styles.contactSheet}>
                {["/photo-diary/temple-garden-illustration.jpg", "/photo-diary/cat-tree-illustration.jpg", "/life-travel.jpg", "/photo-diary/temple-garden-original.jpg", "/photo-diary/cat-tree-original.jpg"].map((src, index) => <figure key={`${src}-${index}`}><Image src={src} alt="" fill sizes="(max-width: 760px) 26vw, 13vw" /><figcaption>{String(index + 1).padStart(3, "0")}</figcaption></figure>)}
              </div>
              <div className={styles.featurePhoto}><span>001 <i>/ 005</i></span><figure><Image src="/photo-diary/temple-garden-original.jpg" alt="Temple garden in afternoon light" fill sizes="(max-width: 760px) 90vw, 60vw" /><figcaption>Temple garden · afternoon light</figcaption></figure><small>ORIGINAL FRAME<br />ARCHIVED 2026</small></div>
            </article>
          </section>
        </div>
        <ChapterNav />
      </div>
    </main>
  );
}
