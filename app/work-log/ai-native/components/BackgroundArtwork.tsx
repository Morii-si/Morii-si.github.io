import React from 'react';

export const BackgroundArtwork: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden rounded-[4px]">
      {/* Background paper texture & warm cream tint matching reference image */}
      <div className="absolute inset-0 bg-[#F6F3EB] bg-[radial-gradient(#C5C0B0_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-90" />

      {/* Double Frame Border in Deep Charcoal / Black */}
      <div className="absolute inset-3 border-2 border-[#1c1917] pointer-events-none z-10" />
      <div className="absolute inset-5 border border-[#1c1917]/30 pointer-events-none z-10" />

      {/* Pastel Watercolor Brush Strokes in Top-Right */}
      <div className="absolute top-10 right-10 w-[450px] h-[180px] opacity-35 filter blur-[1px]">
        {/* Coral/Orange stroke */}
        <svg viewBox="0 0 400 150" className="w-full h-full">
          <path
            d="M 20,40 Q 120,10 240,35 T 380,45 C 390,80 340,95 220,85 C 100,75 30,100 20,40 Z"
            fill="url(#orangeGradient)"
          />
          {/* Light Blue stroke */}
          <path
            d="M 60,65 Q 180,35 300,70 T 390,75 C 380,110 300,115 180,105 C 80,95 40,110 60,65 Z"
            fill="url(#blueGradient)"
          />
          <defs>
            <linearGradient id="orangeGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#FB923C" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3 Flying Birds in Top Right */}
      <div className="absolute top-12 right-24 text-[#1c1917]/75">
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
          <path d="M 10,25 Q 18,15 25,25 Q 32,15 40,25" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 45,15 Q 52,7 58,15 Q 64,7 70,15" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 80,28 Q 86,22 91,28 Q 96,22 102,28" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* Wavy Contour Lines across center background */}
      <div className="absolute top-[30%] left-0 right-0 h-[400px] opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 1200 400" preserveAspectRatio="none" fill="none">
          <path d="M -50,120 C 200,60 400,180 600,130 C 800,80 1000,170 1250,110" stroke="#93C5FD" strokeWidth="1.2" />
          <path d="M -50,150 C 220,90 420,210 620,160 C 820,110 1020,200 1250,140" stroke="#93C5FD" strokeWidth="1" />
          <path d="M -50,180 C 240,120 440,240 640,190 C 840,140 1040,230 1250,170" stroke="#93C5FD" strokeWidth="0.8" />
          <path d="M -50,210 C 260,150 460,270 660,220 C 860,170 1060,260 1250,200" stroke="#60A5FA" strokeWidth="0.8" />
          <path d="M -50,240 C 280,180 480,300 680,250 C 880,200 1080,290 1250,230" stroke="#60A5FA" strokeWidth="0.6" />
        </svg>
      </div>

    </div>
  );
};

