import React from 'react';
import { Language } from '../types';
import { Sparkles, MapPin, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Act2HeroIdentityProps {
  lang: Language;
  onExploreAI: () => void;
  onExploreBusiness: () => void;
  onExploreLife: () => void;
}

export const Act2HeroIdentity: React.FC<Act2HeroIdentityProps> = ({
  lang,
  onExploreAI,
  onExploreBusiness,
  onExploreLife,
}) => {
  return (
    <section id="hero-identity" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FCFBF7] border border-[#DCD3C5] rounded-xl p-8 sm:p-14 shadow-md relative overflow-hidden">
        
        {/* Top subtle category tag */}
        <div className="flex items-center justify-center mb-6">
          <span className="text-xs font-mono tracking-widest uppercase text-[#9E2A2B] bg-[#F7EBEB] px-3 py-1 rounded-full border border-[#F0D5D5]">
            ACT II · IDENTITY & VISION
          </span>
        </div>

        {/* Absolute Visual Center: MORII TANG */}
        <div className="text-center mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif-display text-5xl sm:text-7xl lg:text-9xl font-black text-[#1C1814] tracking-tight uppercase leading-none"
          >
            MORII TANG
          </motion.h1>

          {/* Three Roles Underneath */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-sans-clean font-bold tracking-widest text-[#52493E] uppercase">
            <button
              onClick={onExploreAI}
              className="px-3.5 py-1.5 rounded-md bg-[#FAF6EF] border border-[#E0D7C9] hover:border-[#9E2A2B] hover:text-[#9E2A2B] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#9E2A2B]"></span>
              <span>AI PRODUCT MANAGER</span>
            </button>
            <span className="text-[#C59B27] hidden sm:inline">✦</span>
            <button
              onClick={onExploreBusiness}
              className="px-3.5 py-1.5 rounded-md bg-[#FAF6EF] border border-[#E0D7C9] hover:border-[#C59B27] hover:text-[#C59B27] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#C59B27]"></span>
              <span>BUSINESS OBSERVER</span>
            </button>
            <span className="text-[#C59B27] hidden sm:inline">✦</span>
            <button
              onClick={onExploreLife}
              className="px-3.5 py-1.5 rounded-md bg-[#FAF6EF] border border-[#E0D7C9] hover:border-[#4B8B67] hover:text-[#4B8B67] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#4B8B67]"></span>
              <span>LIFE ARCHIVIST</span>
            </button>
          </div>
        </div>

        {/* Hero Card Layout: Photo + Personalized Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-[#E8E1D5]">
          
          {/* Portrait Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm w-full">
              {/* Outer frame styling */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#E6C594]/30 via-[#D69F9D]/30 to-[#9E2A2B]/20 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-700"></div>
              
              <div className="relative bg-[#FCFBF7] p-3 rounded-xl border border-[#DCD3C5] polaroid-shadow">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                    alt="Morii Tang Profile Portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 filter contrast-[1.02]"
                  />
                  <div className="absolute top-3 left-3 bg-[#1C1814]/80 backdrop-blur-xs text-white text-[11px] font-mono px-2.5 py-1 rounded-full flex items-center space-x-1.5">
                    <MapPin className="w-3 h-3 text-[#E6C594]" />
                    <span>Shanghai, CN · 22</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#FAF7F2]/90 backdrop-blur-xs text-[#2B2621] text-[10px] font-mono font-semibold px-2 py-0.5 rounded border border-[#DFD6C8]">
                    SJTU Finance B.S. & M.S.
                  </div>
                </div>

                {/* Caption below image */}
                <div className="pt-3 px-1 flex items-center justify-between text-xs font-serif-editorial italic text-[#6E6458]">
                  <span>“Curiosity is my primary engine.”</span>
                  <span className="font-mono text-[10px] text-[#A69B8A] uppercase">PORTRAIT 2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Statement & Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1C1814] leading-tight">
                {lang === 'zh' ? (
                  <>
                    做 <span className="text-[#9E2A2B] underline decoration-[#E6C594] underline-offset-4">AI 产品</span>，研究商业如何运转，也记录那些值得被记住的生活瞬间。
                  </>
                ) : (
                  <>
                    I build <span className="text-[#9E2A2B] underline decoration-[#E6C594] underline-offset-4">AI products</span>, study how businesses work, and document the small things that make life worth remembering.
                  </>
                )}
              </h2>

              <p className="text-base font-sans-clean text-[#4A4237] leading-relaxed">
                {lang === 'zh'
                  ? '从交大金融本硕的商业逻辑，到先后在元象、阶跃星辰、商汤战投、飞书与阿里千问的 5 段 AI 一线探索。我热衷于探寻算力与大模型能力如何转化为人们日常工作中切身可感知、顺畅易用、且具有健康商业护城河的产品。'
                  : 'Rooted in a finance background at Shanghai Jiao Tong University, spanning 5 stops across frontier AI labs, strategic VC, enterprise workspace, and consumer products. I focus on translating model intelligence into intuitive user experiences backed by sustainable unit economics.'}
              </p>
            </div>

            {/* Core Capability Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-[#FAF6EF] border border-[#E6DDD0] hover:border-[#9E2A2B]/40 transition-colors">
                <div className="text-xs font-mono font-bold text-[#9E2A2B] uppercase mb-1">AI PRACTICE</div>
                <div className="text-xs font-sans-clean font-semibold text-[#2B2621]">5 Stops in Tech</div>
                <div className="text-[11px] text-[#7A6E5D] mt-0.5">Xverse, StepFun, SenseTime, Feishu, Qwen</div>
              </div>

              <div className="p-3.5 rounded-lg bg-[#FAF6EF] border border-[#E6DDD0] hover:border-[#C59B27]/40 transition-colors">
                <div className="text-xs font-mono font-bold text-[#C59B27] uppercase mb-1">FINANCE FOUNDATION</div>
                <div className="text-xs font-sans-clean font-semibold text-[#2B2621]">SJTU Finance M.S.</div>
                <div className="text-[11px] text-[#7A6E5D] mt-0.5">CICC Investment Banking, PE & Funds</div>
              </div>

              <div className="p-3.5 rounded-lg bg-[#FAF6EF] border border-[#E6DDD0] hover:border-[#4B8B67]/40 transition-colors">
                <div className="text-xs font-mono font-bold text-[#4B8B67] uppercase mb-1">LIFE ARCHIVE</div>
                <div className="text-xs font-sans-clean font-semibold text-[#2B2621]">Off Duty & Cibao</div>
                <div className="text-[11px] text-[#7A6E5D] mt-0.5">Miriam Yeung, Swimming & 5-yo Dog</div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={onExploreAI}
                className="flex items-center space-x-2 text-xs font-sans-clean font-bold uppercase tracking-wider px-5 py-2.5 rounded-md bg-[#2B2621] text-[#FAF7F2] hover:bg-[#453D35] transition-colors shadow-xs cursor-pointer"
              >
                <span>{lang === 'zh' ? '探索 AI 履历' : 'EXPLORE AI TIMELINE'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onExploreBusiness}
                className="flex items-center space-x-2 text-xs font-sans-clean font-bold uppercase tracking-wider px-5 py-2.5 rounded-md bg-[#FAF7F2] text-[#2B2621] border border-[#DCD3C5] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
              >
                <span>{lang === 'zh' ? '查看金融商业卡' : 'BUSINESS CARDS'}</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

