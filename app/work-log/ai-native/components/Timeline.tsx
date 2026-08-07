import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { WorkLogItem } from '../types';
import { soundFX } from '../utils/sound';

interface TimelineProps {
  items: WorkLogItem[];
  activeIndex: number;
  onSelectNode: (index: number) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ items, activeIndex, onSelectNode }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <nav
      className="relative z-20 mx-auto my-2 w-full max-w-[1580px] px-2 sm:px-4"
      aria-label="职业经历时间轴"
    >
      <div className="relative min-h-[108px] w-full px-7 py-4">
        {/* A barely-there film base: no container frame, only warm stock and faint perforations. */}
        <div className="pointer-events-none absolute inset-x-2 bottom-2 top-1 rounded-sm bg-[linear-gradient(90deg,rgba(151,67,41,0.07),rgba(177,76,43,0.17),rgba(151,67,41,0.07))]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-4 top-1 h-[5px] opacity-[0.2] bg-[repeating-linear-gradient(90deg,transparent_0_18px,#A9472C_18px_28px,transparent_28px_46px)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-4 bottom-2 h-[5px] opacity-[0.16] bg-[repeating-linear-gradient(90deg,transparent_0_18px,#A9472C_18px_28px,transparent_28px_46px)]" aria-hidden="true" />
        <div className="absolute left-[3%] right-[7%] top-[38px] z-0 border-t-2 border-dashed border-[#B94E30]/45" aria-hidden="true" />

        <div className="pointer-events-none absolute -left-1 top-[3px] z-[5] h-[72px] w-[112px] opacity-65" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 112 72" fill="none">
            <ellipse cx="50" cy="35" rx="46" ry="25" stroke="#7B4937" strokeWidth="0.8" strokeDasharray="3 3" />
            <ellipse cx="50" cy="35" rx="32" ry="17" stroke="#7B4937" strokeWidth="0.8" strokeDasharray="3 3" />
            <ellipse cx="50" cy="35" rx="18" ry="9" stroke="#7B4937" strokeWidth="0.8" strokeDasharray="2 2" />
            <line x1="4" y1="35" x2="101" y2="35" stroke="#7B4937" strokeWidth="0.7" strokeDasharray="2 2" />
            <line x1="50" y1="8" x2="50" y2="62" stroke="#7B4937" strokeWidth="0.7" strokeDasharray="2 2" />
            <circle cx="50" cy="35" r="3.5" fill="#D93829" />
            <circle cx="50" cy="35" r="7" stroke="#D93829" strokeWidth="1" />
            <path d="M50 35H104M98 31L105 35L98 39" stroke="#1c1917" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="relative z-10 grid w-[calc(100%+16px)] -translate-x-4 grid-cols-6 items-start gap-1">
          {items.map((item, index) => {
            const isActive = activeIndex === index;
            const nodeNum = item.no.replace('NO.', '');
            const companyName = item.companyEn ? `${item.company} | ${item.companyEn}` : item.company;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onSelectNode(index);
                }}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`${item.company}，${item.date}${isActive ? '，当前经历' : ''}`}
                className="group flex min-h-[76px] min-w-0 flex-col items-center rounded-sm px-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D93829] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4EFE6]"
              >
                <motion.span
                  key={`${item.id}-${isActive}`}
                  initial={false}
                  animate={isActive && !prefersReducedMotion
                    ? {
                        scale: [1, 1.36, 1.18],
                        opacity: [1, 0.68, 1],
                        boxShadow: [
                          '0 0 0 0 rgba(239,78,47,0)',
                          '0 0 0 9px rgba(239,78,47,0.24)',
                          '0 0 0 4px rgba(239,78,47,0.2)',
                        ],
                      }
                    : { scale: isActive ? 1.18 : 1, opacity: 1 }}
                  transition={{ duration: 0.68, times: [0, 0.42, 1], ease: 'easeOut' }}
                  whileHover={{ scale: isActive ? 1.22 : 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono-tag text-xs font-black transition-colors duration-200 ${
                    isActive
                      ? 'border-[#FFD1A1] bg-[#E84A2A] text-white shadow-[0_0_14px_rgba(232,74,42,0.78)]'
                      : 'border-[#1c1917] bg-[#1c1917] text-white group-hover:border-[#D93829] group-hover:bg-[#D93829]'
                  }`}
                >
                  {nodeNum}
                  {isActive && <i className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#FFE2BC] bg-[#FF4A36] shadow-[0_0_8px_#FF4A36]" aria-hidden="true" />}
                </motion.span>

                <span className={`mt-2 max-w-full truncate font-chinese-serif text-xs font-extrabold sm:text-sm ${isActive ? 'text-[#D93829]' : 'text-[#1c1917]'}`}>
                  {companyName}
                </span>
                <span className={`mt-0.5 font-mono-tag text-[10px] font-bold tracking-wide ${isActive ? 'text-[#D93829]' : 'text-[#6B625B]'}`}>
                  {item.date}
                </span>
              </button>
            );
          })}

          <div className="flex min-h-[76px] min-w-0 flex-col items-center px-1 text-center" aria-label="To be continued，未来时间节点">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-[#D93829] bg-[#FCFBF7] font-mono-tag text-xs font-black text-[#D93829] shadow-[0_0_8px_rgba(217,56,41,0.16)]">06</span>
            <span className="mt-2 max-w-full truncate font-mono-tag text-[11px] font-black tracking-[0.06em] text-[#D93829] sm:text-xs">TO BE CONTINUED</span>
            <span className="mt-0.5 font-mono-tag text-[10px] font-bold tracking-wide text-[#776D65]">NEXT CHAPTER</span>
          </div>
        </div>
      </div>
    </nav>
  );
};
