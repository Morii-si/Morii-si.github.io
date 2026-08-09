import type { ReactNode } from "react";

type ChapterTitleBarProps = {
  accentTitle: string;
  description: string;
  eyebrow: string;
  folio: string;
  number: "01" | "02" | "03";
  title: string;
  titleId: string;
  tone: "work" | "life" | "photo";
  utility?: ReactNode;
};

export function ChapterTitleBar({
  accentTitle,
  description,
  eyebrow,
  folio,
  number,
  title,
  titleId,
  tone,
  utility,
}: ChapterTitleBarProps) {
  return (
    <header className={`chapter-title-bar chapter-title-bar--${tone}`}>
      <div className="chapter-title-bar__meta">
        <span>{number} / {eyebrow}</span>
        <span>{folio}</span>
      </div>
      <div className="chapter-title-bar__main">
        <h1 id={titleId}><span>{title}</span> <em>{accentTitle}</em></h1>
        <p>{description}</p>
      </div>
      <div className="chapter-title-bar__footer">
        <span>THE MORII EDITION · SECOND EDITION</span>
        {utility}
      </div>
    </header>
  );
}
