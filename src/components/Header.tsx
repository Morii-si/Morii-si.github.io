import React from 'react';
import { Language } from '../types';
import { Globe, Music, Sparkles, Mail, FileText } from 'lucide-react';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenProjects: () => void;
  onOpenNotes: () => void;
  onOpenContact: () => void;
  isPlayingMusic: boolean;
  toggleMusic: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  onOpenProjects,
  onOpenNotes,
  onOpenContact,
  isPlayingMusic,
  toggleMusic,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E2DAD0] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Left Branding / Edition */}
        <div className="flex items-center space-x-3">
          <span className="font-serif-display font-bold text-lg tracking-wider text-[#2B2621]">
            THE MORII EDITION
          </span>
          <span className="hidden sm:inline-block text-xs uppercase px-2 py-0.5 rounded-full bg-[#EFE9DF] text-[#6E6458] font-mono tracking-widest border border-[#DFD6C8]">
            {lang === 'zh' ? '特刊 Vol. 2026' : 'Vol. 2026'}
          </span>
        </div>

        {/* Center quick links */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-sans-clean font-medium text-[#4A4237]">
          <button
            onClick={onOpenProjects}
            className="flex items-center space-x-1.5 hover:text-[#9E2A2B] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>{lang === 'zh' ? '精选作品' : 'Built Projects'}</span>
          </button>

          <button
            onClick={onOpenNotes}
            className="flex items-center space-x-1.5 hover:text-[#9E2A2B] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#6E6458]" />
            <span>{lang === 'zh' ? '商业与生活思考' : 'Notes & Essays'}</span>
          </button>
        </nav>

        {/* Right Tools: Music toggle + Language switch + Contact */}
        <div className="flex items-center space-x-3">
          {/* Vinyl Audio Quick Toggle */}
          <button
            onClick={toggleMusic}
            title={isPlayingMusic ? (lang === 'zh' ? '暂停音乐' : 'Pause Cantonese Vinyl') : (lang === 'zh' ? '播放杨千嬅《火鸟》' : 'Play Miriam Yeung — Firebird')}
            className={`flex items-center space-x-1.5 text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
              isPlayingMusic
                ? 'bg-[#9E2A2B] text-white border-[#9E2A2B] shadow-xs'
                : 'bg-[#F2ECE1] text-[#52493E] border-[#DFD5C5] hover:border-[#B5A896]'
            }`}
          >
            <Music className={`w-3.5 h-3.5 ${isPlayingMusic ? 'animate-spin-vinyl' : ''}`} />
            <span className="hidden sm:inline font-mono">
              {isPlayingMusic ? (lang === 'zh' ? '火鸟 ♪ 播放中' : 'Firebird ♪ Playing') : (lang === 'zh' ? '火鸟 / Miriam' : 'Firebird / Miriam')}
            </span>
          </button>

          {/* Language Selector Button */}
          <button
            onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
            className="flex items-center space-x-1 text-xs font-mono font-medium px-2.5 py-1 rounded-md border border-[#DFD6C8] bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#2B2621] transition-colors cursor-pointer"
            title="Switch Language / 切换语言"
          >
            <Globe className="w-3.5 h-3.5 text-[#6E6458]" />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          {/* Contact button */}
          <button
            onClick={onOpenContact}
            className="text-xs font-sans-clean font-semibold px-3 py-1 rounded-md bg-[#2B2621] text-[#FAF7F2] hover:bg-[#453D35] transition-colors cursor-pointer"
          >
            {lang === 'zh' ? '联系 Morii' : 'Say Hello'}
          </button>
        </div>
      </div>
    </header>
  );
};

