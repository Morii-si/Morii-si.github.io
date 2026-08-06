import React, { useState } from 'react';
import { Language, AIStop } from '../types';
import { AI_STOPS_DATA } from '../data/content';
import { Compass, Zap, TrendingUp, Briefcase, Sparkles, ChevronRight, HelpCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Act3AITimelineProps {
  lang: Language;
  onSelectStop: (stop: AIStop) => void;
}

export const Act3AITimeline: React.FC<Act3AITimelineProps> = ({ lang, onSelectStop }) => {
  const [activeStopId, setActiveStopId] = useState<string>('qwen');

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-5 h-5 text-[#C59B27]" />;
      case 'Zap': return <Zap className="w-5 h-5 text-[#9E2A2B]" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-[#2B2621]" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-[#4B8B67]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#7B42BC]" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const activeStop = AI_STOPS_DATA.find((s) => s.id === activeStopId) || AI_STOPS_DATA[0];

  return (
    <section id="ai-timeline" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FCFBF7] border border-[#DCD3C5] rounded-xl p-6 sm:p-12 shadow-md relative overflow-hidden">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-[#9E2A2B] bg-[#F7EBEB] px-3 py-1 rounded-full border border-[#F0D5D5] uppercase mb-3">
            <span>ACT III · AI EVOLUTION</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#1C1814] uppercase tracking-tight">
            FIVE STOPS, ONE QUESTION
          </h2>
          <p className="font-serif-editorial italic text-lg sm:text-xl text-[#6E6458] mt-2">
            “How does intelligence become a product people actually want?”
          </p>
          <p className="text-xs font-sans-clean text-[#8C7E6C] mt-2">
            {lang === 'zh'
              ? '这不是“集齐大厂实习”的列表，而是我对 AI 从底层技术到商业价值的认知进化路线'
              : 'Not just a list of internships, but a cognitive evolution from foundation models to mass consumer adoption.'}
          </p>
        </div>

        {/* Timeline Path Ribbon (Desktop & Mobile) */}
        <div className="mb-10 overflow-x-auto pb-4 scrollbar-thin">
          <div className="flex items-center justify-between min-w-[720px] px-4 relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-[#E8E1D5] -translate-y-1/2 -z-0"></div>

            {AI_STOPS_DATA.map((stop, index) => {
              const isSelected = activeStopId === stop.id;
              return (
                <button
                  key={stop.id}
                  onClick={() => setActiveStopId(stop.id)}
                  className={`relative z-10 flex flex-col items-center group cursor-pointer transition-transform duration-300 ${
                    isSelected ? 'scale-110' : 'hover:scale-105'
                  }`}
                >
                  {/* Step Circle */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all shadow-sm ${
                      isSelected
                        ? 'bg-[#1C1814] text-[#FAF7F2] border-[#9E2A2B] ring-4 ring-[#9E2A2B]/20'
                        : 'bg-[#FAF7F2] text-[#5C5346] border-[#DCD3C5] group-hover:border-[#9E2A2B]'
                    }`}
                  >
                    {getIconComponent(stop.icon)}
                  </div>

                  {/* Company Badge */}
                  <div className="mt-3 text-center">
                    <div className={`text-xs font-sans-clean font-bold ${isSelected ? 'text-[#9E2A2B]' : 'text-[#2B2621]'}`}>
                      {lang === 'zh' ? stop.company : stop.companyEn}
                    </div>
                    <div className="text-[10px] font-mono text-[#8C7E6C] uppercase mt-0.5">
                      {lang === 'zh' ? stop.role : stop.roleEn}
                    </div>
                  </div>

                  {/* Step Counter Indicator */}
                  <div className="mt-1">
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#EFE9DF] text-[#7A6E5D]">
                      0{index + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stop Focus Detail Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStop.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`bg-gradient-to-br ${activeStop.gradient} border border-[#DCD3C5] rounded-xl p-6 sm:p-8 relative shadow-sm`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-[#DCD3C5]/60">
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono text-[#8C7E6C] uppercase tracking-wider">
                  <span>STOP 0{AI_STOPS_DATA.findIndex((s) => s.id === activeStop.id) + 1} OF 5</span>
                  <span>•</span>
                  <span>{activeStop.period}</span>
                </div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1C1814] mt-1">
                  {lang === 'zh' ? activeStop.company : activeStop.companyEn} — {lang === 'zh' ? activeStop.role : activeStop.roleEn}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeStop.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono bg-[#FCFBF7]/90 text-[#4A4237] px-2.5 py-0.5 rounded-full border border-[#DFD6C8]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Question & Key Takeaway */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* Question Column */}
              <div className="md:col-span-5 bg-[#FCFBF7] p-5 rounded-lg border border-[#E0D7C9] flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#9E2A2B] uppercase mb-2">
                    <HelpCircle className="w-4 h-4 text-[#9E2A2B]" />
                    <span>CORE QUESTION ANSWERED</span>
                  </div>
                  <div className="font-serif-editorial font-bold text-xl text-[#1C1814] leading-snug">
                    {lang === 'zh' ? activeStop.question : activeStop.questionEn}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0E8DC] text-xs font-sans-clean text-[#7A6E5D] italic">
                  {lang === 'zh' ? '点击“完整案例与视角”解锁 Morii 的深入总结' : 'Click full view to unlock deeper insight'}
                </div>
              </div>

              {/* Takeaway Column */}
              <div className="md:col-span-7 bg-[#FCFBF7] p-5 rounded-lg border border-[#E0D7C9] flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-[#C59B27] uppercase mb-2">
                    <Zap className="w-4 h-4 text-[#C59B27]" />
                    <span>COGNITIVE TAKEAWAY</span>
                  </div>
                  <p className="text-sm font-sans-clean text-[#332D27] leading-relaxed">
                    {lang === 'zh' ? activeStop.takeaway : activeStop.takeawayEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0E8DC] flex justify-end">
                  <button
                    onClick={() => onSelectStop(activeStop)}
                    className="flex items-center space-x-1.5 text-xs font-sans-clean font-bold uppercase text-[#9E2A2B] hover:text-[#7A1D1E] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'zh' ? '查看完整工作细节与思考' : 'FULL STOP INSIGHTS'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

