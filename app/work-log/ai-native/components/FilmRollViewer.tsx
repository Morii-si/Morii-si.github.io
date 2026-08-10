import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import type { MotionValue } from 'motion/react';
import { WorkLogItem } from '../types';
import { soundFX } from '../utils/sound';

interface FilmRollViewerProps {
  items: WorkLogItem[];
  activeIndex: number;
  onSelectCard: (index: number) => void;
  onOpenDetail: (item: WorkLogItem) => void;
  futureImageUrl: string;
}

function FutureFilmFrame({ imageUrl }: { imageUrl: string }) {
  return (
    <article
      style={{ width: FRAME_WIDTH }}
      className="relative shrink-0 overflow-hidden rounded-[2px] border-y-[16px] border-[#0b0908] bg-[#140e0c] shadow-[0_14px_26px_rgba(27,11,5,0.28)]"
      aria-label="To be continued，未来经历占位胶片"
    >
      <div className="absolute -top-[14px] left-2 right-2 flex justify-between" aria-hidden="true">
        {Array.from({ length: 8 }, (_, hole) => <i key={hole} className="h-2.5 w-3.5 rounded-[1px] border border-black/80 bg-[#F6F3EB]" />)}
      </div>
      <div className="flex items-center justify-between px-3 py-1 font-mono-tag text-[9px] font-black text-[#A0AEB7]"><span>06</span><span>UNEXPOSED</span></div>
      <div className="relative flex h-[220px] items-center justify-center overflow-hidden border border-[#4b1d13] bg-[#100d0b]">
        {imageUrl ? (
          <img src={imageUrl} alt="未来经历" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#33231b_0%,#17100d_48%,#080706_100%)]" />
        )}
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(7,5,4,0.34),rgba(7,5,4,0.58))] backdrop-saturate-[0.78]" />
        <div className="relative z-10 mx-5 w-full border-y border-white/55 bg-black/10 px-3 py-5 text-center font-mono-tag text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
          <p className="text-[19px] font-black tracking-[0.26em]">TO BE</p>
          <p className="mt-1 text-[19px] font-black tracking-[0.2em]">CONTINUED</p>
          <p className="mt-3 text-[8px] font-bold tracking-[0.2em] text-white/80">THE NEXT CHAPTER</p>
        </div>
      </div>
      <div className="flex items-center justify-between px-3 py-1 font-mono-tag text-[9px] font-black text-[#A0AEB7]"><span>→ 6A</span><span className="text-[8px] opacity-70">NEXT CHAPTER</span></div>
      <div className="absolute -bottom-[14px] left-2 right-2 flex justify-between" aria-hidden="true">
        {Array.from({ length: 8 }, (_, hole) => <i key={hole} className="h-2.5 w-3.5 rounded-[1px] border border-black/80 bg-[#F6F3EB]" />)}
      </div>
    </article>
  );
}

const FRAME_WIDTH = 300;
const FRAME_GAP = 18;
const FRAME_STEP = FRAME_WIDTH + FRAME_GAP;

function FilmCanister3D({ trackX }: { trackX: MotionValue<number> }) {
  const prefersReducedMotion = useReducedMotion();
  const spindleRotation = useTransform(trackX, (latest) => latest * -0.34);

  return (
    <div className="relative z-30 w-[202px] shrink-0 -mr-12 select-none" aria-label="Morii 35mm 胶卷筒">
      <div className="[perspective:900px]">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { rotateY: -7, scale: 1.025 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="relative mx-auto h-[378px] w-[174px] [transform-style:preserve-3d] drop-shadow-[18px_24px_22px_rgba(30,15,8,0.35)]"
        >
          <div className="absolute left-1/2 top-[11px] h-8 w-[162px] -translate-x-1/2 rounded-[50%] border-[3px] border-black bg-gradient-to-b from-[#4a443e] via-[#12100e] to-[#050505] shadow-[inset_0_4px_5px_rgba(255,255,255,0.16)]" />
          <motion.div
            style={{ rotate: spindleRotation }}
            className="absolute left-1/2 top-[3px] z-20 h-[48px] w-[100px] -translate-x-1/2 rounded-[50%] border-[3px] border-[#575049] bg-[#0c0b09] shadow-[inset_0_0_0_12px_#1d1a17]"
          >
            <div className="absolute inset-[15px] rounded-full border-2 border-[#71675e] bg-[#050505]" />
          </motion.div>

          <div className="absolute left-1/2 top-[29px] h-[326px] w-[158px] -translate-x-1/2 overflow-hidden rounded-[10px] border-[3px] border-black bg-[linear-gradient(90deg,#080706_0%,#302821_18%,#0b0908_48%,#3a3028_78%,#070605_100%)] shadow-[inset_13px_0_16px_rgba(255,255,255,0.07),inset_-16px_0_20px_rgba(0,0,0,0.65)]">
            <div className="absolute inset-x-0 top-[58px] h-[214px] border-y-2 border-[#4f160e] bg-[linear-gradient(90deg,#8f2418_0%,#ed5935_28%,#c43a24_61%,#7b190f_100%)] shadow-[inset_18px_0_22px_rgba(255,196,155,0.16),inset_-19px_0_22px_rgba(54,7,3,0.28)]">
              <div className="absolute left-4 top-0 h-full w-[10px] bg-white/10 blur-[2px]" />
              <div className="border-b border-[#36130e]/60 px-5 pb-3 pt-5 font-mono-tag text-[18px] font-black tracking-[0.18em] text-[#17110e]">
                MORII
              </div>
              <div className="px-5 pt-4 font-editorial text-[34px] font-black leading-[0.88] text-[#17110e]">
                AI NATIVE
                <span className="mt-1 block text-[50px]">400</span>
              </div>
              <div className="absolute inset-x-5 bottom-4 flex justify-between font-mono-tag text-[9px] font-black text-[#24110d]">
                <span>36 EXP.</span><span>ISO 400</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[1px] left-1/2 h-8 w-[164px] -translate-x-1/2 rounded-[50%] border-[3px] border-black bg-gradient-to-b from-[#25211d] via-[#070605] to-[#37312b]" />
          <div className="absolute -right-[4px] top-[137px] z-30 h-[116px] w-[17px] rounded-r-[5px] border border-[#49423b] bg-gradient-to-r from-[#050505] to-[#28231f] shadow-[6px_5px_9px_rgba(0,0,0,0.3)]">
            <div className="absolute bottom-2 left-[4px] top-2 w-[3px] bg-[#a3361f]/70" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FilmLeader() {
  return (
    <div
      className="absolute right-full top-1/2 h-[104px] w-[352px] -translate-y-1/2 overflow-hidden border-y-[12px] border-[#0a0807] bg-[linear-gradient(90deg,#090706,#2a1510_48%,#120d0b)] shadow-[0_10px_18px_rgba(24,10,5,0.24)]"
      style={{ clipPath: 'polygon(0 18%, 15% 8%, 100% 0, 100% 100%, 15% 92%, 0 82%)' }}
      aria-hidden="true"
    >
      <div className="absolute top-[2px] left-4 right-1 flex justify-between">
        {Array.from({ length: 11 }, (_, index) => <i key={index} className="h-[7px] w-3 rounded-[1px] bg-[#F6F3EB]" />)}
      </div>
      <div className="absolute bottom-[2px] left-4 right-1 flex justify-between">
        {Array.from({ length: 11 }, (_, index) => <i key={index} className="h-[7px] w-3 rounded-[1px] bg-[#F6F3EB]" />)}
      </div>
      <span className="absolute right-5 top-1/2 -translate-y-1/2 font-mono-tag text-[9px] font-black tracking-[0.18em] text-[#E36B3F]/75">
        ROLL 01 · LEADER
      </span>
    </div>
  );
}

function FilmFrame({
  item,
  index,
  active,
  onSelect,
  onOpenDetail,
}: {
  item: WorkLogItem;
  index: number;
  active: boolean;
  onSelect: () => void;
  onOpenDetail: () => void;
}) {
  return (
    <article
      onClick={onSelect}
      onDoubleClick={onOpenDetail}
      style={{ width: FRAME_WIDTH }}
      className="relative shrink-0 cursor-grab rounded-[2px] border-y-[16px] border-[#0b0908] bg-[#140e0c] shadow-[0_14px_26px_rgba(27,11,5,0.28)] active:cursor-grabbing"
      aria-label={`${item.company}，${item.date}`}
    >
      <div className="absolute -top-[14px] left-2 right-2 flex justify-between" aria-hidden="true">
        {Array.from({ length: 8 }, (_, hole) => <i key={hole} className="h-2.5 w-3.5 rounded-[1px] border border-black/80 bg-[#F6F3EB]" />)}
      </div>
      <div className="flex items-center justify-between px-3 py-1 font-mono-tag text-[9px] font-black text-[#A0AEB7]">
        <span>{String(index + 1).padStart(2, '0')}</span><span>MORII 400</span>
      </div>
      <div className="relative h-[220px] overflow-hidden border border-[#4b1d13] bg-[#170b08]">
        <img
          src={item.imageUrl}
          alt=""
          referrerPolicy="no-referrer"
          draggable={false}
          className={`h-full w-full object-cover transition-[filter,opacity] duration-300 ${active ? 'brightness-100 contrast-100 saturate-100' : 'sepia-[0.38] saturate-[1.22] hue-rotate-[-12deg] contrast-[1.06] brightness-[0.82]'}`}
        />
        {!active && <div className="absolute inset-0 bg-[#C94524]/14 mix-blend-color" />}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_52%,rgba(0,0,0,0.4)_100%)]" />
      </div>
      <div className="flex items-center justify-between px-3 py-1 font-mono-tag text-[9px] font-black text-[#A0AEB7]">
        <span>→ {index + 1}A</span><span className="text-[8px] opacity-70">SAFETY FILM</span>
      </div>
      <div className="absolute -bottom-[14px] left-2 right-2 flex justify-between" aria-hidden="true">
        {Array.from({ length: 8 }, (_, hole) => <i key={hole} className="h-2.5 w-3.5 rounded-[1px] border border-black/80 bg-[#F6F3EB]" />)}
      </div>
    </article>
  );
}

function DevelopmentViewer({ item, activeIndex }: { item: WorkLogItem; activeIndex: number }) {
  return (
    <div className="pointer-events-none absolute left-1/2 z-40 h-[382px] w-[360px] -translate-x-1/2" aria-hidden="true">
      <svg viewBox="0 0 360 380" className="h-full w-full drop-shadow-[0_20px_38px_rgba(20,9,5,0.58)]">
        <defs>
          <linearGradient id="metalBody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3b3732"/><stop offset=".32" stopColor="#171513"/><stop offset="1" stopColor="#080706"/></linearGradient>
          <mask id="windowMask"><rect width="360" height="380" fill="white"/><rect x="34" y="48" width="292" height="244" rx="3" fill="black"/></mask>
          <filter id="ledGlow" x="-80%" y="-80%" width="260%" height="260%"><feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#ef4444" floodOpacity=".85"/></filter>
        </defs>
        <rect x="10" y="10" width="340" height="360" rx="9" fill="url(#metalBody)" stroke="#5b554d" strokeWidth="4" mask="url(#windowMask)"/>
        <rect x="109" y="1" width="142" height="29" rx="4" fill="#11100e" stroke="#050505" strokeWidth="2"/>
        <text x="180" y="20" textAnchor="middle" fill="#e2a852" fontFamily="monospace" fontSize="13" fontWeight="900" letterSpacing="2">FRAME {String(activeIndex + 1).padStart(2, '0')}</text>
        <rect x="30" y="44" width="300" height="252" rx="5" fill="none" stroke="#090807" strokeWidth="9"/>
        <rect x="35" y="49" width="290" height="242" rx="3" fill="none" stroke="#6b635a" strokeWidth="3"/>
        <rect x="24" y="310" width="312" height="46" rx="4" fill="#11100e" stroke="#050505" strokeWidth="2"/>
        <text x="180" y="332" textAnchor="middle" fill="#fff" fontFamily="monospace" fontSize="13" fontWeight="900" letterSpacing="2">{(item.companyEn || item.company).toUpperCase()}</text>
        <text x="180" y="349" textAnchor="middle" fill="#e2a852" fontFamily="monospace" fontSize="11" fontWeight="800">{item.date}</text>
        <circle cx="316" cy="333" r="6" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" filter="url(#ledGlow)"/>
      </svg>
    </div>
  );
}

function CareerDetailCard({ item, onOpenDetail }: { item: WorkLogItem; onOpenDetail: () => void }) {
  return (
    <article
      onDoubleClick={onOpenDetail}
      className="relative z-30 -ml-8 min-h-[414px] w-[404px] shrink-0 rotate-[1.4deg] select-none border-2 border-[#1c1917] bg-[#FCFBF7] p-5 shadow-[10px_16px_28px_rgba(25,12,7,0.22)]"
    >
      <span className="absolute -top-3 left-6 border border-[#1c1917] bg-[#607A89] px-3 py-0.5 font-mono-tag text-[10px] font-black text-white">{item.era}</span>
      <span className="absolute -top-3 right-8 border border-[#1c1917] bg-[#EFECE3] px-2.5 py-0.5 font-mono-tag text-[10px] font-black">{item.no}</span>
      <i className="absolute -right-3 top-14 h-10 w-3.5 border border-[#1c1917] bg-[#2563EB]" />
      <i className="absolute -bottom-2 left-1/2 h-3.5 w-16 -translate-x-1/2 border border-[#1c1917] bg-[#D97706]" />

      <header className="mt-2 border-b-2 border-[#1c1917] pb-2.5">
        <h2 className="company-name flex items-baseline gap-2 text-[29px] font-extrabold text-[#1c1917]">
          {item.company}
          {item.companyEn && <em className="font-editorial text-[17px] font-normal text-[#555]">| {item.companyEn}</em>}
        </h2>
        <p className="mt-1 font-chinese-serif text-[15px] font-bold leading-snug text-[#607A89]">{item.role}</p>
      </header>

      <section className="my-3">
        <h3 className="mb-2 font-mono-tag text-[10px] font-black tracking-widest text-[#607A89]">PROJECTS &amp; IMPACT</h3>
        <blockquote className="border-l-2 border-[#607A89] bg-[#FFFBEB] p-2 font-chinese-serif text-[15px] italic leading-[1.45] text-[#333]">“{item.quote.replace(/\n/g, '')}”</blockquote>
        <ul className="mt-2 space-y-2 font-chinese-serif text-[15px] leading-[1.4] text-[#222]">
          {(item.responsibilities || []).slice(0, 2).map((responsibility) => <li key={responsibility} className="flex gap-2"><b className="text-[#607A89]">•</b><span>{responsibility}</span></li>)}
        </ul>
      </section>

      <section className="absolute inset-x-5 bottom-5 border-t border-[#1c1917]/15 pt-3">
        <h3 className="mb-2 font-mono-tag text-[10px] font-black tracking-widest text-[#607A89]">INSIGHTS</h3>
        <div className="flex flex-wrap gap-1.5">
          {(item.techStack || []).slice(0, 4).map((skill) => <span key={skill} className="border border-[#777] px-2 py-1 font-mono-tag text-[11px] font-bold">{skill}</span>)}
        </div>
      </section>
    </article>
  );
}

export const FilmRollViewer: React.FC<FilmRollViewerProps> = ({
  items,
  activeIndex,
  onSelectCard,
  onOpenDetail,
  futureImageUrl,
}) => {
  const activeItem = items[activeIndex] || items[0];
  const prefersReducedMotion = useReducedMotion();
  const dragControls = useDragControls();
  const trackX = useMotionValue(-activeIndex * FRAME_STEP);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const dragDistance = useRef(0);

  const settle = useCallback((index: number) => {
    const target = -index * FRAME_STEP;
    if (prefersReducedMotion) {
      trackX.set(target);
      return;
    }
    animate(trackX, target, { type: 'spring', stiffness: 250, damping: 31, mass: 0.72 });
  }, [prefersReducedMotion, trackX]);

  useEffect(() => {
    if (!isDragging) settle(activeIndex);
  }, [activeIndex, isDragging, settle]);

  const selectIndex = useCallback((index: number) => {
    const bounded = Math.max(0, Math.min(items.length - 1, index));
    if (bounded !== activeIndex) setHasInteracted(true);
    if (bounded !== activeIndex) soundFX.playFilmCrank();
    onSelectCard(bounded);
    settle(bounded);
  }, [activeIndex, items.length, onSelectCard, settle]);

  const handleWheel = useCallback((event: React.WheelEvent) => {
    // A vertical page scroll can cross this full-width iframe at high speed.
    // Only an intentional horizontal gesture should operate the film strip.
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.2) return;
    event.preventDefault();
    const delta = event.deltaX;
    if (Math.abs(delta) < 18) return;
    setHasInteracted(true);
    selectIndex(activeIndex + (delta > 0 ? 1 : -1));
  }, [activeIndex, selectIndex]);

  const handleDragEnd = (_: unknown, info: { velocity: { x: number } }) => {
    setIsDragging(false);
    let targetIndex = Math.round(-trackX.get() / FRAME_STEP);
    if (info.velocity.x < -420) targetIndex += 1;
    if (info.velocity.x > 420) targetIndex -= 1;
    selectIndex(targetIndex);
    window.setTimeout(() => { dragDistance.current = 0; }, 0);
  };

  if (!activeItem) return null;

  return (
    <section className="relative z-20 mx-auto my-1 flex w-full max-w-[1620px] flex-col justify-center px-2 sm:px-4" aria-label="35毫米职业经历显影浏览器">
      <div className="mb-1 flex items-center justify-between">
        <p className="font-mono-tag text-xs font-bold uppercase tracking-widest text-[#607A89] sm:text-sm">ROLL 01 · 2025—2026</p>
        <p className="font-mono-tag text-[10px] font-bold tracking-widest text-[#5f5750]">HOVER · HOLD · DRAG · RELEASE TO DEVELOP</p>
      </div>

      <div className="relative flex min-h-[440px] w-full items-center">
        <FilmCanister3D trackX={trackX} />

        <div
          onPointerDown={(event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) return;
            setHasInteracted(true);
            dragDistance.current = 0;
            dragControls.start(event);
          }}
          onWheel={handleWheel}
          data-dragging={isDragging}
          className="relative flex h-[410px] min-w-0 flex-1 touch-pan-y items-center justify-center overflow-hidden bg-transparent select-none cursor-grab data-[dragging=true]:cursor-grabbing"
          aria-label="按住并左右拖动胶片"
        >
          {!hasInteracted && activeIndex === 0 && (
            <motion.div
              initial={false}
              animate={prefersReducedMotion ? { opacity: 0.9 } : { x: [0, 22, 22], opacity: [0.35, 1, 0] }}
              transition={prefersReducedMotion ? undefined : { duration: 1.35, times: [0, 0.58, 1], ease: 'easeOut', repeat: Infinity, repeatDelay: 1.15 }}
              className="pointer-events-none absolute right-8 top-12 z-50 flex items-center gap-2 rounded-full border border-[#A0AEB7]/55 bg-[#17100E]/78 px-4 py-2 font-mono-tag text-[10px] font-black tracking-[0.16em] text-[#FFD39A] shadow-[0_5px_18px_rgba(34,14,8,0.28)] backdrop-blur-[2px]"
              aria-hidden="true"
            >
              <span>向右浏览</span>
              <span className="text-base leading-none tracking-[-0.16em]">›››</span>
            </motion.div>
          )}
          <motion.div
            drag="x"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ left: -(items.length - 1) * FRAME_STEP, right: 0 }}
            dragElastic={0.08}
            dragMomentum={false}
            style={{ x: trackX }}
            onDragStart={() => setIsDragging(true)}
            onDrag={(_, info) => { dragDistance.current = Math.max(dragDistance.current, Math.abs(info.offset.x)); }}
            onDragEnd={handleDragEnd}
            className="absolute left-1/2 z-10 flex -ml-[150px] items-center gap-[18px] bg-transparent"
          >
            <FilmLeader />
            {items.map((item, index) => (
              <FilmFrame
                key={item.id}
                item={item}
                index={index}
                active={index === activeIndex}
                onSelect={() => { if (dragDistance.current < 6) selectIndex(index); }}
                onOpenDetail={() => onOpenDetail(item)}
              />
            ))}
            <FutureFilmFrame imageUrl={futureImageUrl} />
          </motion.div>
          <DevelopmentViewer item={activeItem} activeIndex={activeIndex} />
        </div>

        <CareerDetailCard item={activeItem} onOpenDetail={() => onOpenDetail(activeItem)} />
      </div>
    </section>
  );
};
