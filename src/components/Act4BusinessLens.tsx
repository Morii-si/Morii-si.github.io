import React, { useState } from 'react';
import { Language, BusinessCard } from '../types';
import { BUSINESS_CARDS_DATA } from '../data/content';
import { Landmark, PieChart, Layers, ShieldCheck, ArrowUpRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Act4BusinessLensProps {
  lang: Language;
}

export const Act4BusinessLens: React.FC<Act4BusinessLensProps> = ({ lang }) => {
  const [selectedCardId, setSelectedCardId] = useState<string>('money');

  const selectedCard = BUSINESS_CARDS_DATA.find((c) => c.id === selectedCardId) || BUSINESS_CARDS_DATA[0];

  return (
    <section id="business-lens" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FCFBF7] border border-[#DCD3C5] rounded-xl p-6 sm:p-12 shadow-md relative overflow-hidden">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-[#2B2621] bg-[#EFE9DF] px-3 py-1 rounded-full border border-[#DFD6C8] uppercase mb-3">
            <Landmark className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>ACT IV · FINANCE & BUSINESS LENS</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-5xl font-black text-[#1C1814] uppercase tracking-tight">
            BEFORE AI, I LEARNED TO READ BUSINESSES.
          </h2>

          <p className="font-serif-editorial text-lg sm:text-xl text-[#52493E] mt-3 leading-relaxed">
            {lang === 'zh'
              ? '在上海交通大学学习金融，也在中金投行、PE 和基金看过不同类型的公司。我喜欢拆解行业、理解商业模式，以及寻找一项技术真正创造价值的位置。'
              : 'Trained in finance at Shanghai Jiao Tong University, with experience in investment banking (CICC), private equity and funds. I remain fascinated by how different industries create, deliver and capture value.'}
          </p>
        </div>

        {/* 3 Business Observation Cards Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {BUSINESS_CARDS_DATA.map((card) => {
            const isSelected = selectedCardId === card.id;
            return (
              <button
                key={card.id}
                onClick={() => setSelectedCardId(card.id)}
                className={`text-left p-6 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between h-full ${
                  isSelected
                    ? 'bg-[#1C1814] text-[#FAF7F2] border-[#1C1814] shadow-md ring-2 ring-[#C59B27]/40'
                    : 'bg-[#FAF7F2] text-[#2B2621] border-[#E2DAD0] hover:border-[#C59B27] hover:bg-[#F5EFE6]'
                }`}
              >
                <div>
                  <div className={`text-[11px] font-mono tracking-widest uppercase mb-2 ${isSelected ? 'text-[#E6C594]' : 'text-[#8C7E6C]'}`}>
                    CARD {card.id === 'money' ? '01' : card.id === 'win' ? '02' : '03'}
                  </div>
                  <h3 className={`font-serif-display text-xl font-bold mb-1 ${isSelected ? 'text-white' : 'text-[#1C1814]'}`}>
                    {lang === 'zh' ? card.title : card.titleEn}
                  </h3>
                  <div className={`text-xs font-sans-clean mt-1 ${isSelected ? 'text-gray-300' : 'text-[#6E6458]'}`}>
                    {lang === 'zh' ? card.subtitle : card.subtitleEn}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-current/10 flex items-center justify-between text-xs font-mono">
                  <span>{isSelected ? (lang === 'zh' ? '当前展开' : 'Active View') : (lang === 'zh' ? '点击查看拆解' : 'Click to Inspect')}</span>
                  <ArrowUpRight className={`w-4 h-4 ${isSelected ? 'text-[#E6C594]' : 'text-[#8C7E6C]'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Card Deep Dive Framework */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCard.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="bg-[#FAF7F2] border border-[#E0D7C9] rounded-xl p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-[#E0D7C9]">
              <div>
                <span className="text-xs font-mono text-[#C59B27] font-bold uppercase tracking-wider">
                  BUSINESS FRAMEWORK DEEP DIVE
                </span>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#1C1814] mt-1">
                  {lang === 'zh' ? selectedCard.title : selectedCard.titleEn}
                </h3>
              </div>
              <div className="text-xs font-sans-clean text-[#6E6458] bg-[#FCFBF7] px-3 py-1.5 rounded-md border border-[#DFD6C8]">
                {lang === 'zh' ? selectedCard.subtitle : selectedCard.subtitleEn}
              </div>
            </div>

            <p className="text-sm sm:text-base font-sans-clean text-[#3D352E] leading-relaxed mb-6">
              {lang === 'zh' ? selectedCard.content : selectedCard.contentEn}
            </p>

            {/* Framework 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {selectedCard.frameworkPoints.map((pt, idx) => (
                <div key={idx} className="bg-[#FCFBF7] p-4 rounded-lg border border-[#E4DACD] shadow-xs">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#9E2A2B] mb-1">
                    <CheckCircle className="w-3.5 h-3.5 text-[#9E2A2B]" />
                    <span>{lang === 'zh' ? pt.label : pt.labelEn}</span>
                  </div>
                  <p className="text-xs font-sans-clean text-[#52493E] leading-normal">
                    {lang === 'zh' ? pt.desc : pt.descEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Case Study / Real Observation Note */}
            <div className="bg-[#2B2621] text-[#FAF7F2] p-4 rounded-lg text-xs font-sans-clean flex items-start space-x-3">
              <Landmark className="w-5 h-5 text-[#E6C594] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[#E6C594] font-semibold mr-2">SJTU & CICC INSIGHT:</span>
                <span className="text-gray-200">{lang === 'zh' ? selectedCard.caseStudy : selectedCard.caseStudyEn}</span>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

