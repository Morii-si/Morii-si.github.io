import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { ArrowDown, Sparkles, Compass, Landmark, Building2, Heart, Camera, Activity, Dog, Calendar, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Act1NewspaperIntroProps {
  lang: Language;
  onEnterNext: () => void;
}

// Cute Virtual Avatar Icon replacing drop-cap letters
const VirtualAvatar: React.FC<{ className?: string }> = ({ className = "w-9 h-9" }) => (
  <div className={`relative inline-block ${className}`}>
    <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#9E2A2B] via-[#C59B27] to-[#4B8B67] p-0.5 shadow-xs">
      <div className="w-full h-full rounded-full bg-[#FFFDF9] flex items-center justify-center overflow-hidden border border-white">
        <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
          {/* Background circle */}
          <circle cx="18" cy="18" r="18" fill="#F4EFE6" />
          {/* Hair back */}
          <path d="M7 24C7 16 11 9 18 9C25 9 29 16 29 24C29 28 26 31 18 31C10 31 7 28 7 24Z" fill="#2B2621" />
          {/* Body / Top outfit */}
          <path d="M10 32C10 27 13.5 24 18 24C22.5 24 26 27 26 32V36H10V32Z" fill="#9E2A2B" />
          {/* Face */}
          <ellipse cx="18" cy="19" rx="6.5" ry="7" fill="#FDE3D0" />
          {/* Hair front */}
          <path d="M11.5 16C12.5 13 15 12 18 12C21 12 23.5 13 24.5 16C23 15 20.5 15.2 18 16C15.5 15.2 13 15 11.5 16Z" fill="#2B2621" />
          {/* Cute eyes */}
          <circle cx="15.5" cy="19" r="0.9" fill="#1A1815" />
          <circle cx="20.5" cy="19" r="0.9" fill="#1A1815" />
          {/* Blush */}
          <circle cx="14" cy="20.5" r="1.2" fill="#F8A49D" opacity="0.6" />
          <circle cx="22" cy="20.5" r="1.2" fill="#F8A49D" opacity="0.6" />
          {/* Smile */}
          <path d="M16.5 21.8C17.2 22.4 18.8 22.4 19.5 21.8" stroke="#8C4A3E" strokeWidth="0.8" strokeLinecap="round" />
          {/* Small Sparkle */}
          <path d="M25 10L25.8 11.7L27.5 12.5L25.8 13.3L25 15L24.2 13.3L22.5 12.5L24.2 11.7L25 10Z" fill="#C59B27" />
        </svg>
      </div>
    </div>
  </div>
);

// Cibao Animated Dog Interactive Card Component
const CibaoAnimatedDog: React.FC<{ lang: Language }> = ({ lang }) => {
  const [petCount, setPetCount] = useState<number>(520);
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [showBarkBubble, setShowBarkBubble] = useState<boolean>(false);
  const [barkText, setBarkText] = useState<string>('汪！汪！🐾');
  
  // Real Photo Upload & View Mode State
  const [customPhoto, setCustomPhoto] = useState<string | null>(() => {
    return localStorage.getItem('cibao_real_photo') || null;
  });
  const [viewMode, setViewMode] = useState<'anim' | 'photo'>(() => {
    return localStorage.getItem('cibao_real_photo') ? 'photo' : 'anim';
  });
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const barksZh = ['汪！汪！🐾', '瓷宝蹭了蹭你 ❤️', '摇尾巴 🐾', '好开心！🐕', '主宠默契 +100'];
  const barksEn = ['Woof! Woof! 🐾', 'Cibao nuzzled you ❤️', 'Wagging tail! 🐾', 'So happy! 🐕', 'Bond +100'];

  const handlePet = () => {
    setPetCount((prev) => prev + 1);
    setIsJumping(true);
    const barks = lang === 'zh' ? barksZh : barksEn;
    const randomBark = barks[Math.floor(Math.random() * barks.length)];
    setBarkText(randomBark);
    setShowBarkBubble(true);

    setTimeout(() => setIsJumping(false), 500);
    setTimeout(() => setShowBarkBubble(false), 2200);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setCustomPhoto(base64);
        localStorage.setItem('cibao_real_photo', base64);
        setViewMode('photo');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomPhoto(null);
    localStorage.removeItem('cibao_real_photo');
    setViewMode('anim');
  };

  return (
    <div className="bg-[#FAF7F2] p-3 rounded-lg border border-[#E0D7C9] space-y-2 relative overflow-hidden shadow-xs my-1">
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />

      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-1.5">
        <div className="flex items-center space-x-1.5">
          <Dog className="w-4 h-4 text-[#9E2A2B]" />
          <span className="font-serif-display font-bold text-xs text-[#1C1814]">
            {lang === 'zh' ? '瓷宝 Cibao 🐶 互动名片' : 'Cibao 🐶 Interactive Pet'}
          </span>
        </div>

        {/* View Mode Switcher / Upload Button */}
        <div className="flex items-center space-x-1">
          {customPhoto && (
            <div className="flex bg-[#EFE9DF] p-0.5 rounded border border-[#DFD6C8] text-[9px] font-mono">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                  viewMode === 'photo'
                    ? 'bg-[#9E2A2B] text-white font-bold shadow-2xs'
                    : 'text-[#6C5F4D] hover:text-[#1C1814]'
                }`}
              >
                📸 照片
              </button>
              <button
                type="button"
                onClick={() => setViewMode('anim')}
                className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                  viewMode === 'anim'
                    ? 'bg-[#9E2A2B] text-white font-bold shadow-2xs'
                    : 'text-[#6C5F4D] hover:text-[#1C1814]'
                }`}
              >
                🐾 动效
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title={lang === 'zh' ? '上传瓷宝真实照片' : 'Upload Cibao Photo'}
            className="text-[10px] font-mono text-[#9E2A2B] bg-[#F7EFE5] hover:bg-[#EFE2D2] px-2 py-0.5 rounded border border-[#E0D0BB] flex items-center space-x-1 transition-colors cursor-pointer"
          >
            <Upload className="w-2.5 h-2.5" />
            <span>{customPhoto ? (lang === 'zh' ? '换照片' : 'Change') : (lang === 'zh' ? '传照片' : 'Upload')}</span>
          </button>
        </div>
      </div>

      {/* Main Display Area (Photo or Anim) */}
      {viewMode === 'photo' && customPhoto ? (
        /* Real Photo Display Mode */
        <div
          onClick={handlePet}
          className="relative h-28 bg-white rounded-md border border-[#E0D7C9] p-2 overflow-hidden cursor-pointer group shadow-xs flex items-center justify-center"
        >
          {/* Floating Bark Bubble */}
          <AnimatePresence>
            {showBarkBubble && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -26, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute left-1/2 -translate-x-1/2 top-2 bg-[#9E2A2B] text-white text-[10px] font-sans-clean font-bold px-2.5 py-1 rounded-full shadow-md z-20 flex items-center space-x-1 whitespace-nowrap"
              >
                <span>{barkText}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative w-full h-full flex items-center justify-center space-x-3">
            <motion.div
              animate={isJumping ? { scale: [1, 1.08, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-full aspect-square rounded border-2 border-white shadow-xs overflow-hidden bg-[#FAF7F2]"
            >
              <img
                src={customPhoto}
                alt="Cibao Dog Real Photo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <div className="flex-1 text-left space-y-1">
              <div className="flex items-center space-x-1">
                <span className="font-serif-display font-bold text-xs text-[#2B2621]">瓷宝 Cibao</span>
                <span className="text-[9px] font-mono text-[#4B8B67] bg-[#E8F3ED] px-1.5 py-0.2 rounded border border-[#C6E2D3]">
                  REAL DOG PHOTO
                </span>
              </div>
              <p className="text-[10px] font-sans-clean text-[#6C5F4D] line-clamp-2 leading-relaxed">
                {lang === 'zh' ? '5岁小狗，生活灵感主理宠 ❤️ 点击名片即可与瓷宝互动。' : '5 YO Chief Pet ❤️ Click card to interact.'}
              </p>
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="text-[9px] text-[#A84242] hover:underline cursor-pointer font-mono"
              >
                {lang === 'zh' ? '[删除照片]' : '[Remove Photo]'}
              </button>
            </div>
          </div>

          <div className="absolute bottom-1 right-2 text-[9px] font-mono text-[#8C7E6C] opacity-70 group-hover:opacity-100 transition-opacity">
            {lang === 'zh' ? '点击互动 🐾' : 'Click to Pet 🐾'}
          </div>
        </div>
      ) : (
        /* Dog Animated Walking Track */
        <div 
          onClick={handlePet}
          className="relative h-20 bg-gradient-to-b from-[#FAF4EA] to-[#EFE7D8] rounded-md border border-[#E0D7C9] overflow-hidden cursor-pointer group shadow-inner flex items-end pb-1 px-3"
        >
          {/* Grass & Lawn Bottom Layer */}
          <div className="absolute inset-x-0 bottom-0 h-3 bg-[#D8E6D3]/60 border-t border-[#B2CBB0]" />
          
          {/* Footprint Trail */}
          <div className="absolute bottom-1 left-5 text-[#9CB697] text-[9px] opacity-40">🐾</div>
          <div className="absolute bottom-1 left-20 text-[#9CB697] text-[9px] opacity-40">🐾</div>
          <div className="absolute bottom-1 left-36 text-[#9CB697] text-[9px] opacity-40">🐾</div>

          {/* Floating Bark Bubble */}
          <AnimatePresence>
            {showBarkBubble && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -26, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute left-1/2 -translate-x-1/2 top-2 bg-[#9E2A2B] text-white text-[10px] font-sans-clean font-bold px-2.5 py-1 rounded-full shadow-md z-20 flex items-center space-x-1 whitespace-nowrap"
              >
                <span>{barkText}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Walking Dog */}
          <motion.div
            animate={{
              x: [0, 140, 140, 0, 0],
              scaleX: [1, 1, -1, -1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Dog Graphic SVG */}
            <motion.div
              animate={isJumping ? { y: [-16, 0] } : { y: [0, -3, 0, -3, 0] }}
              transition={
                isJumping 
                  ? { duration: 0.4, type: "spring", stiffness: 300 }
                  : { duration: 0.5, repeat: Infinity, ease: "linear" }
              }
              className="relative"
            >
              <svg width="42" height="38" viewBox="0 0 64 60" fill="none">
                {/* Tail */}
                <motion.path
                  d="M12 32C8 26 4 22 2 24C0 26 3 32 8 36Z"
                  fill="#D98A3C"
                  animate={{ rotate: [0, 25, -15, 0] }}
                  transition={{ duration: 0.3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "12px 32px" }}
                />
                {/* Back Legs */}
                <motion.path
                  d="M18 38V50H22V38H18Z"
                  fill="#C47327"
                  animate={{ rotate: [0, -15, 15, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
                <motion.path
                  d="M28 38V50H32V38H28Z"
                  fill="#C47327"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
                {/* Body */}
                <rect x="14" y="24" width="30" height="20" rx="10" fill="#E89B48" />
                <ellipse cx="28" cy="36" rx="10" ry="6" fill="#FFF3E0" />
                {/* Front Legs */}
                <motion.path
                  d="M34 38V52H38V38H34Z"
                  fill="#D98A3C"
                  animate={{ rotate: [0, -20, 20, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
                <motion.path
                  d="M40 38V52H44V38H40Z"
                  fill="#D98A3C"
                  animate={{ rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
                {/* Head */}
                <circle cx="46" cy="22" r="12" fill="#E89B48" />
                {/* Snout */}
                <ellipse cx="52" cy="25" rx="6" ry="5" fill="#FFF3E0" />
                <ellipse cx="55" cy="23" rx="2.5" ry="2" fill="#2B2621" />
                {/* Eye */}
                <circle cx="48" cy="19" r="1.8" fill="#2B2621" />
                <circle cx="49" cy="18.2" r="0.6" fill="#FFFFFF" />
                {/* Ears */}
                <path d="M40 12L36 2C35 1 38 4 41 10Z" fill="#C47327" />
                <path d="M46 11L48 0C49 0 50 4 49 10Z" fill="#C47327" />
                {/* Collar */}
                <path d="M40 28C42 30 46 30 48 28" stroke="#9E2A2B" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="44" cy="30" r="1.8" fill="#C59B27" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Hover Cue */}
          <div className="absolute top-1 right-2 text-[9px] font-mono text-[#8C7E6C] opacity-70 group-hover:opacity-100 transition-opacity">
            {lang === 'zh' ? '点击互动 🐾' : 'Click to Pet 🐾'}
          </div>
        </div>
      )}

      {/* Petting Control Bar */}
      <div className="flex items-center justify-between text-xs pt-0.5">
        <button
          type="button"
          onClick={handlePet}
          className="flex items-center space-x-1.5 bg-[#9E2A2B] hover:bg-[#822223] text-white px-2.5 py-1 rounded font-sans-clean font-bold text-xs transition-all shadow-xs cursor-pointer active:scale-95"
        >
          <Heart className="w-3 h-3 fill-current text-white" />
          <span>{lang === 'zh' ? '摸摸瓷宝' : 'Pet Cibao'}</span>
        </button>

        <div className="flex items-center space-x-1 text-[11px] font-mono text-[#5C5346]">
          <span>{lang === 'zh' ? '抚摸值:' : 'Pets:'}</span>
          <span className="font-bold text-[#9E2A2B] bg-[#FFF8F0] px-1.5 py-0.2 rounded border border-[#E8E1D5]">
            {petCount} ❤️
          </span>
        </div>
      </div>
    </div>
  );
};

export const Act1NewspaperIntro: React.FC<Act1NewspaperIntroProps> = ({ lang, onEnterNext }) => {
  // Timeline data for 5 STOPS
  const timelineStops = [
    { name: '元象科技', nameEn: 'Xverse AI', date: '2025.6', role: '战略', color: '#C59B27' },
    { name: '阶跃星辰', nameEn: 'StepFun', date: '2025.9', role: '大模型', color: '#9E2A2B' },
    { name: '商汤战投', nameEn: 'SenseTime', date: '2026.1', role: '战投', color: '#2B2621' },
    { name: '字节飞书', nameEn: 'Feishu', date: '2026.4', role: 'B端 Copilot', color: '#4B8B67' },
    { name: '阿里千问', nameEn: 'Tongyi Qwen', date: '2026.6', role: 'C端 Agent', color: '#7C3AED' },
  ];

  // Default campus photos matching the 2 scenes (Kite/Lawn & Red Brick Window with camera)
  const defaultPhoto1 = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80";
  const defaultPhoto2 = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=600&q=80";

  const [photo1Fit, setPhoto1Fit] = useState<'cover' | 'contain'>('cover');
  const [photo2Fit, setPhoto2Fit] = useState<'cover' | 'contain'>('cover');

  const [photo1, setPhoto1] = useState<string>(() => {
    return localStorage.getItem('morii_campus_photo1') || defaultPhoto1;
  });

  const [photo2, setPhoto2] = useState<string>(() => {
    return localStorage.getItem('morii_campus_photo2') || defaultPhoto2;
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, photoNum: 1 | 2) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (photoNum === 1) {
          setPhoto1(base64);
          localStorage.setItem('morii_campus_photo1', base64);
        } else {
          setPhoto2(base64);
          localStorage.setItem('morii_campus_photo2', base64);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Shared Sub-components for cleanest code reuse across layouts
  const Col1Text = (
    <div>
      <h2 className="font-serif-display text-xl lg:text-2xl font-black text-[#9E2A2B] mb-2 uppercase tracking-tight leading-snug">
        AI NATIVE &<br />
        5 STOPS IN AI
      </h2>
      
      <div className="text-xs sm:text-sm font-sans-clean text-[#4A4237] leading-relaxed mb-2">
        <VirtualAvatar className="w-8 h-8 float-left mr-2 mb-0.5" />
        {lang === 'zh'
          ? '专注于智能时代的原生 AI 产品、交互范式与落地探索。从底层大模型、企业级 AI 到战投估值与亿级 C 端应用，落地 5 段一线实践。'
          : 'Exploring AI native interactions, LLM productization, and user workflows. Spanning 5 stops across foundation model labs, strategic investment, enterprise co-pilots, and consumer applications.'}
      </div>

      <p className="text-xs font-sans-clean text-[#6E6458] leading-relaxed italic border-l-2 border-[#C59B27] pl-2.5 py-0.5 my-2 bg-[#FAF7F2]">
        {lang === 'zh'
          ? '“好奇技术如何转化为人们真正热爱并使用的好产品。”'
          : '“Curious about how technology becomes something people genuinely use.”'}
      </p>

      <div className="flex flex-wrap gap-1 mt-2.5">
        <span className="text-[10px] font-mono bg-[#F5EBE1] text-[#8C3A32] px-2 py-0.5 rounded border border-[#E8D4C5]">LLM Workflows</span>
        <span className="text-[10px] font-mono bg-[#F5EBE1] text-[#8C3A32] px-2 py-0.5 rounded border border-[#E8D4C5]">C-End Agent</span>
        <span className="text-[10px] font-mono bg-[#F5EBE1] text-[#8C3A32] px-2 py-0.5 rounded border border-[#E8D4C5]">Enterprise Copilot</span>
      </div>
    </div>
  );

  const Col1TimelineWidget = (
    <div className="bg-[#FAF6EF] p-3 rounded-lg border border-[#EBE2D3] shadow-xs">
      <div className="text-[11px] font-mono font-bold text-[#2B2621] mb-2 uppercase flex items-center justify-between border-b border-[#E8E1D5] pb-1.5">
        <div className="flex items-center space-x-1.5 whitespace-nowrap">
          <Compass className="w-3.5 h-3.5 text-[#9E2A2B] shrink-0" />
          <span className="whitespace-nowrap">5 STOPS PRACTICE TIMELINE</span>
        </div>
      </div>

      <div className="relative pl-3 space-y-1.5 before:absolute before:left-[4px] before:top-1.5 before:bottom-1.5 before:w-[2px] before:bg-gradient-to-b before:from-[#C59B27] via-[#9E2A2B] to-[#7C3AED]">
        {timelineStops.map((stop, idx) => (
          <div key={idx} className="relative flex items-center justify-between text-xs font-sans-clean group gap-1">
            <div
              className="absolute -left-[12px] top-1.5 w-2 h-2 rounded-full bg-[#FAF7F2] border-2 group-hover:scale-125 transition-transform shrink-0"
              style={{ borderColor: stop.color }}
            />
            <div className="flex items-center space-x-1.5 pl-1 whitespace-nowrap flex-nowrap overflow-hidden">
              <span className="font-bold text-[#2B2621] text-xs whitespace-nowrap">
                {lang === 'zh' ? stop.name : stop.nameEn}
              </span>
              <span className="text-[10px] text-[#7A6E5D] bg-white px-1.5 py-0.2 rounded border border-[#E8E1D5] whitespace-nowrap shrink-0">
                {stop.role}
              </span>
            </div>
            <span className="font-mono text-[10px] font-bold text-[#9E2A2B] bg-[#F7EFE5] px-1.5 py-0.5 rounded border border-[#EBE2D3] whitespace-nowrap shrink-0">
              {stop.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const Col2Text = (
    <div>
      <h2 className="font-serif-display text-xl lg:text-2xl font-bold text-[#2B2621] mb-2 uppercase tracking-wide">
        TRAINED IN FINANCE
      </h2>
      <div className="text-xs sm:text-sm font-sans-clean text-[#4A4237] leading-relaxed mb-2">
        <VirtualAvatar className="w-8 h-8 float-left mr-2 mb-0.5" />
        {lang === 'zh'
          ? '上海交通大学金融本硕。在中金投行、PE 与头部基金积累了扎实的商业与财务解构能力；更在交大度过了无比充实温暖的求学岁月，收获了一群极其珍贵、携手前行的好朋友。'
          : 'Finance Undergrad & Master at Shanghai Jiao Tong University. Combined investment banking (CICC), PE, and fund experience with financial acumen—and above all, cherished unforgettable campus years making lifelong close friends.'}
      </div>

      <div className="flex flex-wrap gap-1 mt-2">
        <span className="text-[10px] font-mono bg-[#EFE9DF] text-[#5C5346] px-2 py-0.5 rounded border border-[#DFD6C8]">Valuation Modeling</span>
        <span className="text-[10px] font-mono bg-[#EFE9DF] text-[#5C5346] px-2 py-0.5 rounded border border-[#DFD6C8]">Investment Research</span>
        <span className="text-[10px] font-mono bg-[#EFE9DF] text-[#5C5346] px-2 py-0.5 rounded border border-[#DFD6C8]">SJTU Alumni</span>
      </div>
    </div>
  );

  const Col2PhotosWidget = (
    <div className="grid grid-cols-2 gap-2.5">
      {/* Photo 1 Card - Clean Frame */}
      <div className="group relative rounded-lg overflow-hidden border border-[#DCD3C5] shadow-xs bg-[#FAF6EF] p-1">
        <div className="overflow-hidden rounded relative aspect-[4/5] w-full cursor-pointer flex items-center justify-center bg-[#F4EFE6]">
          <img
            src={photo1}
            alt="SJTU Campus Lawn & Friends"
            referrerPolicy="no-referrer"
            className={`w-full h-full ${
              photo1Fit === 'cover' ? 'object-cover object-top' : 'object-contain'
            } group-hover:scale-105 transition-transform duration-500`}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-top justify-between p-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPhoto1Fit(prev => prev === 'cover' ? 'contain' : 'cover');
              }}
              className="cursor-pointer bg-black/60 hover:bg-[#9E2A2B] text-white text-[10px] font-mono px-2 py-1 rounded-full backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"
              title={photo1Fit === 'cover' ? "Switch to: Full Frame (Contain)" : "Switch to: Fill Frame (Cover)"}
            >
              {photo1Fit === 'cover' ? 'Fit' : 'Cover'}
            </button>

            <label className="cursor-pointer bg-black/60 hover:bg-[#9E2A2B] text-white p-1.5 rounded-full backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all shadow-md" title="Upload New Photo">
              <Upload className="w-3.5 h-3.5" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e, 1)}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Photo 2 Card - Clean Frame */}
      <div className="group relative rounded-lg overflow-hidden border border-[#DCD3C5] shadow-xs bg-[#FAF6EF] p-1">
        <div className="overflow-hidden rounded relative aspect-[4/5] w-full cursor-pointer flex items-center justify-center bg-[#F4EFE6]">
          <img
            src={photo2}
            alt="SJTU Red Brick Library Window"
            referrerPolicy="no-referrer"
            className={`w-full h-full ${
              photo2Fit === 'cover' ? 'object-cover object-top' : 'object-contain'
            } group-hover:scale-105 transition-transform duration-500`}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-top justify-between p-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPhoto2Fit(prev => prev === 'cover' ? 'contain' : 'cover');
              }}
              className="cursor-pointer bg-black/60 hover:bg-[#9E2A2B] text-white text-[10px] font-mono px-2 py-1 rounded-full backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"
              title={photo2Fit === 'cover' ? "Switch to: Full Frame (Contain)" : "Switch to: Fill Frame (Cover)"}
            >
              {photo2Fit === 'cover' ? 'Fit' : 'Cover'}
            </button>

            <label className="cursor-pointer bg-black/60 hover:bg-[#9E2A2B] text-white p-1.5 rounded-full backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all shadow-md" title="Upload New Photo">
              <Upload className="w-3.5 h-3.5" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoUpload(e, 2)}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const Col3Text = (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-serif-display text-xl lg:text-2xl font-bold text-[#4B8B67] uppercase tracking-wide">
          {lang === 'zh' ? '共情与好奇心 · VITAL LIFE' : 'CURIOUS & VITAL LIFE'}
        </h2>
      </div>

      {/* Core Traits Badges: Empathy & Curiosity */}
      <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-[#E8F3ED] text-[#2D6A4F] border border-[#B7E4C7] text-[10px] font-sans-clean font-bold shadow-2xs">
          <Heart className="w-3 h-3 fill-[#2D6A4F] text-[#2D6A4F]" />
          <span>{lang === 'zh' ? '敏锐共情力 Empathy' : 'Deep Empathy'}</span>
        </span>
        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-[10px] font-sans-clean font-bold shadow-2xs">
          <Sparkles className="w-3 h-3 text-[#D97706]" />
          <span>{lang === 'zh' ? '极致好奇心 Curiosity' : 'Restless Curiosity'}</span>
        </span>
      </div>

      <div className="text-xs sm:text-sm font-sans-clean text-[#4A4237] leading-relaxed mb-2">
        <VirtualAvatar className="w-8 h-8 float-left mr-2 mb-0.5" />
        {lang === 'zh'
          ? '以深度的共情力理解真实的心理与需求，以极致的好奇心探索 AI 时代的前沿可能性。工作之外保持热烈的生活活力：摄影胶片记录、游泳 1000m、羽毛球快节奏、粤语歌以及 5 岁的小狗瓷宝 🐶。'
          : 'Driven by deep human empathy to understand user emotions and restless curiosity to explore frontier AI paradigms. Passionate about photography, 1000m swimming, badminton, Cantonese pop music, and walking 5-year-old dog Cibao.'}
      </div>

      <div className="text-xs font-serif-editorial italic text-[#5C5346] border-l-2 border-[#4B8B67] pl-2.5 py-1 mb-2 bg-[#F2F7F4] rounded-r">
        {lang === 'zh'
          ? '“用共情感受人的体温，用好奇探寻世界的边界。”'
          : '“Empathy brings warmth to products; curiosity pushes the boundaries of life.”'}
      </div>
    </div>
  );

  const Col3CibaoWidgets = (
    <div className="space-y-2">
      <CibaoAnimatedDog lang={lang} />

      <div className="bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E0D7C9] space-y-1.5 shadow-2xs">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#2B2621] border-b border-[#E8E1D5] pb-1">
          <div className="flex items-center space-x-1.5">
            <Camera className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>{lang === 'zh' ? 'POLAROID ALBUM · 拍立得相簿' : 'POLAROID ALBUM · LIFE SNAPSHOTS'}</span>
          </div>
          <span className="text-[9px] text-[#8C7E6C] font-normal">LIFE VITALITY</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-sans-clean text-[#5C5346]">
          <div className="p-1.5 rounded bg-white border border-[#E8E1D5] flex items-center space-x-1.5 shadow-2xs">
            <Activity className="w-3.5 h-3.5 text-[#4B8B67] shrink-0" />
            <span>{lang === 'zh' ? '游泳 1000m / 羽毛球' : '1000m Swim / Badminton'}</span>
          </div>
          <div className="p-1.5 rounded bg-white border border-[#E8E1D5] flex items-center space-x-1.5 shadow-2xs">
            <Camera className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
            <span>{lang === 'zh' ? '光影抓拍 / 胶片记录' : 'Photography / Film Logs'}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative pt-2 pb-6 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      {/* Paper Card Frame with Double Vintage Borders */}
      <div className="bg-[#FCFBF7] border border-[#DCD3C5] rounded-lg p-4 sm:p-6 lg:p-7 shadow-lg relative overflow-hidden">
        
        {/* Newspaper Meta Masthead Header */}
        <div className="newspaper-border-double pb-3 mb-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-[11px] font-mono tracking-widest text-[#5C5346] uppercase gap-1 border-b border-[#E8E1D5] pb-1.5 mb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#9E2A2B]"></span>
              <span>SHANGHAI, CN · 22</span>
            </div>
            <div className="text-center font-semibold text-[#2B2621]">
              SPECIAL EDITION · VOL. 2026 · SJTU FINANCE & AI
            </div>
            <div className="flex items-center space-x-2">
              <span>AI PRODUCT MANAGER</span>
              <span className="w-2 h-2 rounded-full bg-[#C59B27]"></span>
            </div>
          </div>

          {/* Main Giant Newspaper Title */}
          <div className="text-center my-2">
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#1C1814] uppercase leading-none">
              THE MORII EDITION
            </h1>
            <p className="font-serif-editorial italic text-sm sm:text-base text-[#7A6E5D] mt-1.5">
              {lang === 'zh'
                ? '「作为 AI Native 践行者，探索大模型应用与原生交互，也持续记录技术之外的真实生活。」'
                : '“Driven as an AI Native builder, crafting frontier LLM applications and user experiences while archiving real life beyond tech.”'}
            </p>
          </div>
        </div>

        {/* Dense Rich 3-Column Newspaper Layout (Zero Blank Space) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-2 border-b border-[#E8E1D5]">
          {/* Column 1: AI Native & 5 Stops */}
          <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E8E1D5] pb-4 md:pb-0 md:pr-4 space-y-3">
            {Col1Text}
            
            {/* Extra AI Directive Card */}
            <div className="bg-[#F7EFE5] p-2.5 rounded border border-[#EADCCB] text-xs font-sans-clean text-[#5C5346] space-y-1">
              <div className="font-mono text-[10px] font-bold text-[#9E2A2B] uppercase">AI PRODUCT AXIOMS</div>
              <p className="line-clamp-2">
                {lang === 'zh' ? '“交互降本、流程自动化、与场景深合。”' : '“Interaction cost reduction, workflow automation, and deep scenario fit.”'}
              </p>
            </div>

            {Col1TimelineWidget}
          </div>

          {/* Column 2: SJTU & Finance */}
          <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E8E1D5] pb-4 md:pb-0 md:px-4 space-y-3">
            {Col2Text}

            {/* Extra Financial Rigor Card */}
            <div className="bg-[#F4EFE6] p-2.5 rounded border border-[#E3D9CB] text-xs font-sans-clean text-[#5C5346] space-y-1">
              <div className="font-mono text-[10px] font-bold text-[#2B2621] uppercase">FINANCIAL RIGOR</div>
              <p className="line-clamp-2">
                {lang === 'zh' ? '“严谨的财务模型 + 终局视角判断 AI 商业化。”' : '“Rigorous financial modeling + end-state valuation for AI monetization.”'}
              </p>
            </div>

            {Col2PhotosWidget}
          </div>

          {/* Column 3: Empathy & Curiosity / Cibao Dog */}
          <div className="space-y-3 pl-0 md:pl-4">
            {Col3Text}
            {Col3CibaoWidgets}
          </div>
        </div>

        {/* Newspaper Footer Banner & Transition Trigger */}
        <div className="mt-4 pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#FAF7F2] p-3 rounded-lg border border-[#E8E1D5]">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#7A6E5D]">
            <span className="px-2 py-0.5 bg-[#9E2A2B] text-white rounded font-bold text-[10px] uppercase">ACT I</span>
            <span>EXPLORE THE 3 ACTS OF MORII</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onEnterNext}
            className="flex items-center space-x-2 bg-[#2B2621] hover:bg-[#9E2A2B] text-[#FAF7F2] px-5 py-2 rounded-md font-sans-clean text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm cursor-pointer"
          >
            <span>{lang === 'zh' ? '展开完整档案 (ACT II & III)' : 'UNFOLD FULL ARCHIVE'}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </motion.button>
        </div>

      </div>
    </section>
  );
};



