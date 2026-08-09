import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Briefcase, Award, Cpu, Quote } from 'lucide-react';
import { WorkLogItem } from '../types';
import { soundFX } from '../utils/sound';

interface DetailModalProps {
  item: WorkLogItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FCFBF7] border-2 border-[#1c1917] rounded-xs p-6 sm:p-8 shadow-[8px_16px_36px_rgba(0,0,0,0.3)] font-chinese-serif text-[#1c1917]"
        >
          {/* Top Frame Line & Badge */}
          <div className="flex items-center justify-between border-b border-[#1c1917]/20 pb-3 mb-6">
            <div className="flex items-center gap-2">
              <span className="font-mono-tag text-xs font-bold bg-[#1c1917] text-white px-3 py-1 rounded-xs">
                {item.era}
              </span>
              <span className="font-mono-tag text-xs font-bold text-[#D93829] bg-[#FFFBEB] px-2.5 py-1 rounded-xs border border-[#1c1917]">
                {item.no}
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="p-1.5 hover:bg-[#1c1917] hover:text-white rounded-xs transition-colors border border-[#1c1917] bg-[#FCFBF7]"
              title="关闭"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Hero Header & Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Image Column */}
            <div className="md:col-span-5">
              <div className="w-full h-48 sm:h-56 border border-[#1c1917] overflow-hidden rounded-xs relative bg-gray-100 shadow-sm">
                <img
                  src={item.imageUrl}
                  alt={item.company}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {item.location && (
                <div className="flex items-center gap-1.5 text-xs text-[#555] mt-2 font-mono-tag">
                  <MapPin className="w-3.5 h-3.5 text-[#D93829]" />
                  <span>{item.location}</span>
                </div>
              )}
            </div>

            {/* Header Text Column */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <h2 className="company-name text-2xl sm:text-3xl font-bold text-[#1c1917]">
                    {item.company}
                  </h2>
                  {item.companyEn && (
                    <span className="font-editorial text-base text-[#555] italic">
                      {item.companyEn}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mt-2 text-sm font-semibold text-[#1c1917] bg-[#FFFBEB] border border-[#1c1917] px-3.5 py-1.5 rounded-xs w-fit shadow-[1.5px_1.5px_0px_#1c1917]">
                  <Briefcase className="w-4 h-4 text-[#D93829]" />
                  <span>{item.role}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono-tag text-[#555] mt-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>
                {item.tagline && (
                  <p className="mt-3 border-t border-[#D93829]/30 pt-2 font-chinese-serif text-xs font-bold text-[#D93829]">
                    AI NATIVE 成长线 · {item.tagline}
                  </p>
                )}
              </div>

              {/* Quote Banner */}
              <div className="mt-4 p-3.5 bg-[#FFFBEB] border-l-4 border-[#D93829] border-y border-r border-[#1c1917] rounded-xs relative shadow-xs">
                <Quote className="w-4 h-4 text-[#D93829]/40 absolute top-2 right-2" />
                <p className="text-xs sm:text-sm italic text-[#1c1917] whitespace-pre-line leading-relaxed">
                  {item.quote}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 pt-4 border-t border-[#1c1917]/20">
            <h3 className="text-sm font-bold text-[#1c1917] mb-2 flex items-center gap-1.5">
              <span>📌</span> 经历概述
            </h3>
            <p className="text-xs sm:text-sm text-[#222] leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>

          {/* Core Responsibilities & Key Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-[#FFFBEB] p-3.5 rounded-xs border border-[#1c1917]">
              <h3 className="text-sm font-bold text-[#1c1917] mb-2 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#2563EB]" />
                关键镜头
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#333] list-disc list-inside">
                {item.responsibilities.map((resp, idx) => (
                  <li key={idx} className="leading-snug">
                    {resp}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFBEB] p-3.5 rounded-xs border border-[#1c1917]">
              <h3 className="text-sm font-bold text-[#1c1917] mb-2 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#D97706]" />
                这一站，我带走了
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#333] list-disc list-inside">
                {item.keyAchievements.map((achieve, idx) => (
                  <li key={idx} className="leading-snug">
                    {achieve}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack / Capability Tags */}
          <div className="mt-6 pt-4 border-t border-[#1c1917]/20">
            <h3 className="text-xs font-bold text-[#1c1917] mb-2 flex items-center gap-1.5 font-mono-tag">
              <Cpu className="w-3.5 h-3.5 text-[#D93829]" />
              CAPABILITIES & STACK
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="font-mono-tag text-[11px] bg-[#1c1917] text-white px-3 py-1 rounded-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Prev/Next Footer */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-[#1c1917]/20">
            <button
              disabled={!hasPrev}
              onClick={() => {
                soundFX.playPaperFlip();
                onPrev();
              }}
              className={`flex items-center gap-1.5 text-xs font-mono-tag font-bold border border-[#1c1917] px-4 py-2 rounded-xs transition-all ${
                hasPrev
                  ? 'bg-[#FCFBF7] hover:bg-[#1c1917] hover:text-white cursor-pointer shadow-[2px_2px_0px_#1c1917]'
                  : 'opacity-40 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>上一里程碑</span>
            </button>

            <span className="font-mono-tag text-xs text-[#1c1917] font-bold">
              {item.no} / 5
            </span>

            <button
              disabled={!hasNext}
              onClick={() => {
                soundFX.playPaperFlip();
                onNext();
              }}
              className={`flex items-center gap-1.5 text-xs font-mono-tag font-bold border border-[#1c1917] px-4 py-2 rounded-xs transition-all ${
                hasNext
                  ? 'bg-[#FCFBF7] hover:bg-[#1c1917] hover:text-white cursor-pointer shadow-[2px_2px_0px_#1c1917]'
                  : 'opacity-40 cursor-not-allowed'
              }`}
            >
              <span>下一里程碑</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
