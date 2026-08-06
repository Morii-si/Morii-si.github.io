import React, { useState } from 'react';
import { Language } from '../types';
import { SONGS_DATA } from '../data/content';
import { Heart, Music, Camera, Compass, Activity, Play, Pause, Sparkles, Volume2, Dog } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Act5LifeScrapbookProps {
  lang: Language;
  isPlayingMusic: boolean;
  toggleMusic: () => void;
  activeSongIndex: number;
  setActiveSongIndex: (index: number) => void;
}

export const Act5LifeScrapbook: React.FC<Act5LifeScrapbookProps> = ({
  lang,
  isPlayingMusic,
  toggleMusic,
  activeSongIndex,
  setActiveSongIndex,
}) => {
  const [petCount, setPetCount] = useState<number>(520);
  const [showHeartEffect, setShowHeartEffect] = useState<boolean>(false);

  const currentSong = SONGS_DATA[activeSongIndex] || SONGS_DATA[0];

  const handlePetCibao = () => {
    setPetCount((prev) => prev + 1);
    setShowHeartEffect(true);
    setTimeout(() => setShowHeartEffect(false), 1200);
  };

  return (
    <section id="life-scrapbook" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FCFBF7] border border-[#DCD3C5] rounded-xl p-6 sm:p-12 shadow-md relative overflow-hidden">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-[#4B8B67] bg-[#EAF4EE] px-3 py-1 rounded-full border border-[#D5E6DC] uppercase mb-3">
            <span>ACT V · LIFE OUTSIDE THE DECK</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#1C1814] uppercase tracking-tight">
            OFF DUTY, STILL CURIOUS.
          </h2>

          <p className="font-serif-editorial italic text-lg sm:text-xl text-[#6E6458] mt-2">
            “Documenting the small things that make life worth remembering.”
          </p>
        </div>

        {/* Romantic Scrapbook Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Card 1: Cantonese Vinyl Record Sleeve (Col 7) */}
          <div className="md:col-span-7 bg-[#2B2621] text-[#FAF7F2] rounded-xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-md border border-[#3D3730]">
            
            {/* Header label */}
            <div className="flex items-center justify-between pb-4 border-b border-[#453E35]">
              <div className="flex items-center space-x-2 text-xs font-mono text-[#E6C594]">
                <Music className="w-4 h-4" />
                <span>SONGS ON REPEAT · CANTONESE POP</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#3D362E] text-gray-300">
                MIRIAM YEUNG
              </span>
            </div>

            {/* Vinyl Record Visual Area */}
            <div className="my-6 flex flex-col sm:flex-row items-center gap-6">
              
              {/* Spinning Vinyl Disk */}
              <div className="relative shrink-0 cursor-pointer group" onClick={toggleMusic}>
                <div
                  className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-radial from-[#1A1816] via-[#2A2520] to-[#11100F] border-4 border-[#3A332B] shadow-2xl flex items-center justify-center relative ${
                    isPlayingMusic ? 'animate-spin-vinyl' : 'animate-spin-paused'
                  }`}
                >
                  {/* Vinyl Grooves */}
                  <div className="absolute inset-3 rounded-full border border-white/10 pointer-events-none"></div>
                  <div className="absolute inset-7 rounded-full border border-white/10 pointer-events-none"></div>
                  <div className="absolute inset-12 rounded-full border border-white/10 pointer-events-none"></div>

                  {/* Album Center Sticker */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#E6C594] relative shadow-inner">
                    <img
                      src={currentSong.albumCover}
                      alt={currentSong.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#2B2621] border border-white"></div>
                    </div>
                  </div>
                </div>

                {/* Play/Pause Center Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-[#9E2A2B] text-white flex items-center justify-center shadow-lg">
                    {isPlayingMusic ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </div>
                </div>
              </div>

              {/* Track Details & Song Switcher */}
              <div className="space-y-3 flex-1">
                <div className="text-xs font-mono text-[#E6C594] uppercase tracking-widest">
                  {lang === 'zh' ? currentSong.note : currentSong.noteEn}
                </div>

                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white">
                  {lang === 'zh'
                    ? `杨千嬅 — 《${currentSong.title}》`
                    : `Miriam Yeung — "${currentSong.titleEn || currentSong.title}"`}
                </h3>

                <p className="text-xs font-serif-editorial italic text-gray-300 border-l-2 border-[#9E2A2B] pl-3 py-1 bg-[#363029]">
                  “{lang === 'zh' ? currentSong.quote : currentSong.quoteEn}”
                </p>

                {/* Lyrics Preview Block */}
                <div className="bg-[#1F1C18] p-3 rounded-md border border-[#38322B] text-xs font-sans-clean space-y-1 text-gray-400">
                  {((lang === 'en' && currentSong.lyricsEn) ? currentSong.lyricsEn : currentSong.lyrics).map((line, idx) => (
                    <div key={idx} className={idx === 0 ? 'text-[#E6C594] font-medium' : ''}>
                      {line}
                    </div>
                  ))}
                </div>

                {/* Song Selection Tabs */}
                <div className="flex space-x-2 pt-1">
                  {SONGS_DATA.map((song, idx) => (
                    <button
                      key={song.id}
                      onClick={() => setActiveSongIndex(idx)}
                      className={`text-[11px] font-sans-clean px-2.5 py-1 rounded transition-colors cursor-pointer ${
                        activeSongIndex === idx
                          ? 'bg-[#9E2A2B] text-white font-semibold'
                          : 'bg-[#383129] text-gray-300 hover:bg-[#473F35]'
                      }`}
                    >
                      {lang === 'zh' ? `《${song.title}》` : `"${song.titleEn || song.title}"`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Audio Control Bar */}
            <div className="pt-3 border-t border-[#453E35] flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleMusic}
                  className="p-2 rounded-full bg-[#9E2A2B] text-white hover:bg-[#B33233] transition-colors cursor-pointer"
                >
                  {isPlayingMusic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <span className="font-mono">{isPlayingMusic ? 'Playing Track...' : 'Click to Play Ambient'}</span>
              </div>
              <div className="flex items-center space-x-1 text-[#E6C594]">
                <Volume2 className="w-3.5 h-3.5" />
                <span className="font-mono text-[10px]">Hi-Fi Audio</span>
              </div>
            </div>

          </div>

          {/* Card 2: Meet Cibao (瓷宝) Dog Feature Card (Col 5) */}
          <div className="md:col-span-5 bg-[#FAF7F2] rounded-xl p-6 border border-[#E0D7C9] flex flex-col justify-between relative shadow-sm overflow-hidden">
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[#9E2A2B] uppercase tracking-wider flex items-center gap-1.5">
                  <Dog className="w-4 h-4" />
                  <span>CO-FOUNDER & PET</span>
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-[#F5EBEB] text-[#9E2A2B] border border-[#ECD0D0]">
                  5 YEARS OLD
                </span>
              </div>

              {/* Cibao Dog Photo */}
              <div className="relative aspect-4/3 rounded-lg overflow-hidden border border-[#DCD3C5] mb-4 shadow-xs group">
                <img
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80"
                  alt="Cibao Dog Morii Tang"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
                  CIBAO 瓷宝 🐶
                </div>
              </div>

              <h3 className="font-serif-display text-2xl font-bold text-[#1C1814] mb-1">
                MEET CIBAO (瓷宝)
              </h3>
              <p className="text-xs font-mono text-[#8C7E6C] mb-3 uppercase">
                Chief Emotional Officer
              </p>

              <p className="text-xs font-sans-clean text-[#4A4237] leading-relaxed mb-4">
                {lang === 'zh'
                  ? '今年 5 岁的小狗瓷宝。打盹专家、遛弯达人、以及提供最无条件支持的“首席情绪官”。'
                  : '5 years old. Chief Emotional Officer. Expert in naps, long walks and unconditional emotional support.'}
              </p>
            </div>

            {/* Interactive Petting Cibao Button */}
            <div className="pt-3 border-t border-[#E8E1D5] flex items-center justify-between relative">
              <button
                onClick={handlePetCibao}
                className="flex items-center space-x-2 text-xs font-sans-clean font-bold px-4 py-2 rounded-lg bg-[#9E2A2B] text-white hover:bg-[#822223] transition-colors shadow-xs cursor-pointer active:scale-95"
              >
                <Heart className="w-3.5 h-3.5 fill-current text-white" />
                <span>{lang === 'zh' ? '摸摸瓷宝' : 'Pet Cibao'}</span>
              </button>

              <div className="text-xs font-mono text-[#7A6E5D]">
                <span>{lang === 'zh' ? '抚摸次数:' : 'Pets:'} </span>
                <span className="font-bold text-[#9E2A2B]">{petCount}</span>
              </div>

              {/* Heart Burst Particle Effect */}
              <AnimatePresence>
                {showHeartEffect && (
                  <motion.div
                    initial={{ opacity: 0, y: 0, scale: 0.8 }}
                    animate={{ opacity: 1, y: -25, scale: 1.2 }}
                    exit={{ opacity: 0 }}
                    className="absolute left-8 -top-6 text-[#9E2A2B] font-bold text-xs pointer-events-none flex items-center space-x-1"
                  >
                    <Heart className="w-4 h-4 fill-current text-[#9E2A2B]" />
                    <span>+1 Woof! ❤️</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Card 3: Travel & Photography Polaroid Memory (Col 6) */}
          <div className="md:col-span-6 bg-[#FAF7F2] rounded-xl p-6 border border-[#E0D7C9] flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[#C59B27] uppercase tracking-wider flex items-center gap-1.5">
                  <Camera className="w-4 h-4" />
                  <span>PHOTOGRAPHY & TRAVEL</span>
                </span>
                <span className="text-[10px] font-mono text-[#8C7E6C]">
                  VISUAL ARCHIVE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {/* Polaroid 1 */}
                <div className="bg-white p-2 rounded border border-[#DFD6C8] polaroid-shadow group">
                  <div className="aspect-4/3 overflow-hidden rounded-xs mb-1.5">
                    <img
                      src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
                      alt="Travel photo"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-[10px] font-serif-editorial italic text-center text-[#5C5346]">
                    Places that changed how I see
                  </div>
                </div>

                {/* Polaroid 2 */}
                <div className="bg-white p-2 rounded border border-[#DFD6C8] polaroid-shadow group">
                  <div className="aspect-4/3 overflow-hidden rounded-xs mb-1.5">
                    <img
                      src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80"
                      alt="Camera moments"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-[10px] font-serif-editorial italic text-center text-[#5C5346]">
                    Things I didn’t want to forget
                  </div>
                </div>
              </div>

              <p className="text-xs font-sans-clean text-[#4A4237] leading-relaxed">
                {lang === 'zh'
                  ? '喜欢在镜头里记录城市光影、山海风景与那些看似微小却充满生命力的瞬间。摄影是我感知世界的放大镜。'
                  : 'Capturing urban lights, coastal horizons and fleeting everyday aesthetics through my camera lens.'}
              </p>
            </div>
          </div>

          {/* Card 4: Swimming & Badminton Reset (Col 6) */}
          <div className="md:col-span-6 bg-[#FAF7F2] rounded-xl p-6 border border-[#E0D7C9] flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[#4B8B67] uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-4 h-4" />
                  <span>SWIMMING & BADMINTON</span>
                </span>
                <span className="text-[10px] font-mono text-[#8C7E6C]">
                  RESET ENGINE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3.5 rounded-lg bg-[#EBF4EF] border border-[#D1E6DA] text-center">
                  <div className="text-lg font-serif-display font-bold text-[#2C6244]">1,000 m</div>
                  <div className="text-[11px] font-sans-clean text-[#416E55] mt-0.5">
                    {lang === 'zh' ? '游泳清空大脑' : 'Swimming Reset'}
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#F7EFE5] border border-[#ECD9C5] text-center">
                  <div className="text-lg font-serif-display font-bold text-[#9E5D24]">Fast Rally</div>
                  <div className="text-[11px] font-sans-clean text-[#78471B] mt-0.5">
                    {lang === 'zh' ? '羽毛球敏锐状态' : 'Badminton Focus'}
                  </div>
                </div>
              </div>

              <p className="text-xs font-sans-clean text-[#4A4237] leading-relaxed">
                {lang === 'zh'
                  ? '在水流沉浸中卸下脑力过载，在球场上享受高频快节奏响应。运动是我在密集工作之余重启思考的极佳方式。'
                  : 'Recharging mental clarity underwater and sharp reaction speed on the badminton court.'}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

