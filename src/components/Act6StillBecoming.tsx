import React from 'react';
import { Language } from '../types';
import { Sparkles, FileText, Mail, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface Act6StillBecomingProps {
  lang: Language;
  onOpenProjects: () => void;
  onOpenNotes: () => void;
  onOpenContact: () => void;
}

export const Act6StillBecoming: React.FC<Act6StillBecomingProps> = ({
  lang,
  onOpenProjects,
  onOpenNotes,
  onOpenContact,
}) => {
  return (
    <section id="still-becoming" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#1C1814] text-[#FAF7F2] rounded-xl p-8 sm:p-16 shadow-xl relative overflow-hidden border border-[#363028]">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#9E2A2B]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C59B27]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          
          {/* Header Tag */}
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-[#E6C594] bg-[#332C24] px-4 py-1.5 rounded-full border border-[#473E33] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#E6C594]" />
            <span>ACT VI · FINAL EDITION CLOSING</span>
          </div>

          {/* Main Title */}
          <h2 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-none">
            STILL BECOMING.
          </h2>

          {/* Paragraph */}
          <p className="font-serif-editorial text-xl sm:text-2xl text-[#D8CFBF] max-w-2xl mx-auto italic font-medium leading-relaxed">
            {lang === 'zh'
              ? '“目前正在持续探索，如何让 AI 变得更加有用、易懂与具有人性关怀。”'
              : '“I’m currently exploring how AI can become more useful, understandable and human.”'}
          </p>

          <p className="text-xs font-sans-clean text-gray-400 max-w-xl mx-auto leading-relaxed">
            {lang === 'zh'
              ? '22 岁，兼具 SJTU 金融本硕的商业底座与元象、阶跃星辰、商汤战投、飞书、千问的 5 段 AI 一线经验。期待与同行者共同创造。'
              : 'At 22, combining a solid SJTU finance business foundation with 5 stops across frontier AI strategy, VC, enterprise workspace, and consumer products.'}
          </p>

          {/* Action Buttons Trio */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            
            {/* Button 1: See what I've built */}
            <button
              onClick={onOpenProjects}
              className="flex items-center space-x-2 text-xs font-sans-clean font-bold uppercase tracking-wider px-6 py-3 rounded-lg bg-[#9E2A2B] text-white hover:bg-[#B53233] transition-colors shadow-md cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#E6C594]" />
              <span>{lang === 'zh' ? '查看我构建的作品' : 'See what I’ve built'}</span>
            </button>

            {/* Button 2: Read my notes */}
            <button
              onClick={onOpenNotes}
              className="flex items-center space-x-2 text-xs font-sans-clean font-bold uppercase tracking-wider px-6 py-3 rounded-lg bg-[#363028] text-[#FAF7F2] border border-[#473E33] hover:bg-[#473E33] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-gray-300" />
              <span>{lang === 'zh' ? '阅读商业与生活笔记' : 'Read my notes'}</span>
            </button>

            {/* Button 3: Say hello */}
            <button
              onClick={onOpenContact}
              className="flex items-center space-x-2 text-xs font-sans-clean font-bold uppercase tracking-wider px-6 py-3 rounded-lg bg-[#FAF7F2] text-[#1C1814] hover:bg-[#EAE4D8] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#9E2A2B]" />
              <span>{lang === 'zh' ? '跟 Morii 打个招呼' : 'Say hello'}</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

