import React from 'react';
import { ChapterTitleBar } from '../../../chapter-title-bar';

export const Header: React.FC = () => {
  return (
    <div className="chapter-title-bar-wrap chapter-title-bar-wrap--work relative z-10 w-full">
      <ChapterTitleBar
        number="01"
        tone="work"
        eyebrow="WORK LOG"
        folio="THE MORII EDITION · PAGE 02"
        title="AI NATIVE"
        accentTitle="JOURNEY"
        titleId="work-log-title"
        description="Working across models, users and products—turning emerging capabilities into experiences people can understand, trust and keep using."
      />
    </div>
  );
};
