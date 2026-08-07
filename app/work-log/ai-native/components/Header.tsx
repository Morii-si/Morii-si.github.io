import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="relative z-10 pt-2 px-4 sm:px-8 max-w-[1550px] w-full mx-auto">
      <div className="flex items-center justify-between">
        <div>
          {/* Pillar Badge */}
          <div className="inline-block bg-[#1c1917] text-white font-mono-tag text-[10px] sm:text-[11px] font-bold tracking-[0.18em] px-3.5 py-1 rounded-xs uppercase shadow-sm">
            COLUMN I · WORK LOG
          </div>

          {/* Main Serif Display Title */}
          <h1 className="worklog-title font-editorial text-[42px] sm:text-[58px] md:text-[68px] font-black text-[#1c1917] uppercase leading-[1.02] mt-1.5 italic">
            AI NATIVE JOURNEY
          </h1>
        </div>

        {/* Right Subtitle Quote in Header */}
        <div className="hidden lg:block text-right max-w-[560px] pb-1">
          <p className="font-chinese-serif text-[13px] font-bold text-[#1c1917] leading-snug">
            五段经历，反复追问同一个问题：模型能力，如何成为人们愿意持续使用的产品体验？
          </p>
          <p className="mt-1 font-editorial italic text-[13px] text-[#4b443f] leading-snug">
            Working across models, users and products—turning emerging capabilities into experiences people can understand, trust and keep using.
          </p>
          <span className="font-mono-tag text-[10px] text-[#D93829] font-bold mt-1 block">
            PORTFOLIO ARCHIVE · 2025 - 2026
          </span>
        </div>
      </div>

      {/* Double Divider Rules Across Full Canvas Width */}
      <div className="mt-2 w-full">
        <div className="h-[3px] bg-[#1c1917] w-full" />
        <div className="h-[1px] bg-[#1c1917] w-full mt-[3px]" />
      </div>

      {/* Mobile Subtitle Line */}
      <p className="block lg:hidden font-editorial italic text-sm sm:text-base text-[#333333] mt-2 tracking-normal">
        Five stops. One evolving question: how does intelligence become a product people choose to keep?
      </p>
    </div>
  );
};
