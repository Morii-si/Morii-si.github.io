import React, { useState } from 'react';
import { Language, AIStop, BuiltProject, NoteItem } from '../types';
import { BUILT_PROJECTS, ESSAY_NOTES } from '../data/content';
import { X, Sparkles, FileText, Mail, Copy, Check, ExternalLink, Calendar, Clock, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ModalsProps {
  lang: Language;
  activeModal: 'projects' | 'notes' | 'contact' | 'stopDetail' | null;
  selectedStop: AIStop | null;
  onClose: () => void;
}

export const Modals: React.FC<ModalsProps> = ({
  lang,
  activeModal,
  selectedStop,
  onClose,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);

  const emailAddress = 'xytang.24@saif.sjtu.edu.cn';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  if (!activeModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-[#FCFBF7] border border-[#DCD3C5] w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col relative"
        >
          {/* Top Bar with Close Button */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#FAF7F2] border-b border-[#E8E1D5]">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#2B2621] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#9E2A2B]"></span>
              <span>
                {activeModal === 'projects' && (lang === 'zh' ? '精选 AI 作品与原型' : 'BUILT PROJECTS')}
                {activeModal === 'notes' && (lang === 'zh' ? '商业与生活笔记' : 'ESSAYS & NOTES')}
                {activeModal === 'contact' && (lang === 'zh' ? '与 MORII 联系' : 'SAY HELLO TO MORII')}
                {activeModal === 'stopDetail' && (selectedStop ? `${lang === 'zh' ? selectedStop.company : selectedStop.companyEn} · INSIGHTS` : 'AI STOP DETAIL')}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#6E6458] hover:text-[#2B2621] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Area */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            
            {/* 1. Projects Modal */}
            {activeModal === 'projects' && (
              <div className="space-y-6">
                <div className="border-b border-[#E8E1D5] pb-4">
                  <h3 className="font-serif-display text-2xl font-bold text-[#1C1814]">
                    {lang === 'zh' ? '作品、原型与战略思考' : 'Built Projects & Prototypes'}
                  </h3>
                  <p className="text-xs font-sans-clean text-[#6E6458] mt-1">
                    {lang === 'zh'
                      ? '融合大模型能力、商业模式与优雅交互的选集'
                      : 'Selected projects bridging AI productization and finance analytics.'}
                  </p>
                </div>

                <div className="space-y-4">
                  {BUILT_PROJECTS.map((proj) => (
                    <div key={proj.id} className="p-5 rounded-lg bg-[#FAF7F2] border border-[#E0D7C9] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EFE9DF] text-[#7A6E5D] font-semibold uppercase">
                          {lang === 'zh' ? proj.category : proj.categoryEn}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {proj.techStack.map((tech) => (
                            <span key={tech} className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white border border-[#DFD6C8] text-[#52493E]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h4 className="font-serif-display text-xl font-bold text-[#1C1814]">
                        {lang === 'zh' ? proj.title : proj.titleEn}
                      </h4>

                      <p className="text-xs font-sans-clean text-[#4A4237] leading-relaxed">
                        {lang === 'zh' ? proj.description : proj.descriptionEn}
                      </p>

                      <div className="pt-2 border-t border-[#E8E1D5]">
                        <div className="text-[10px] font-mono font-bold text-[#9E2A2B] uppercase mb-1">
                          KEY HIGHLIGHTS
                        </div>
                        <ul className="text-xs font-sans-clean space-y-1 text-[#5C5346]">
                          {(lang === 'zh' ? proj.highlights : proj.highlightsEn).map((h, i) => (
                            <li key={i} className="flex items-center space-x-1.5">
                              <span className="w-1 h-1 rounded-full bg-[#9E2A2B]"></span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Notes Modal */}
            {activeModal === 'notes' && (
              <div className="space-y-6">
                {!selectedNote ? (
                  <>
                    <div className="border-b border-[#E8E1D5] pb-4">
                      <h3 className="font-serif-display text-2xl font-bold text-[#1C1814]">
                        {lang === 'zh' ? '商业拆解与生活笔记' : 'Essays & Business Notes'}
                      </h3>
                      <p className="text-xs font-sans-clean text-[#6E6458] mt-1">
                        {lang === 'zh'
                          ? '记录 AI 产品思考、金融透镜与温度生活'
                          : 'Reflections on AI productization, financial moats, and life.'}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {ESSAY_NOTES.map((note) => (
                        <div
                          key={note.id}
                          onClick={() => setSelectedNote(note)}
                          className="p-5 rounded-lg bg-[#FAF7F2] border border-[#E0D7C9] hover:border-[#9E2A2B] transition-all cursor-pointer space-y-2 group"
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#8C7E6C]">
                            <span className="text-[#9E2A2B] font-semibold">{note.category}</span>
                            <div className="flex items-center space-x-2">
                              <span>{note.date}</span>
                              <span>•</span>
                              <span>{note.readTime}</span>
                            </div>
                          </div>

                          <h4 className="font-serif-display text-lg font-bold text-[#1C1814] group-hover:text-[#9E2A2B] transition-colors">
                            {lang === 'zh' ? note.title : note.titleEn}
                          </h4>

                          <p className="text-xs font-sans-clean text-[#52493E] leading-relaxed italic">
                            “{lang === 'zh' ? note.excerpt : note.excerptEn}”
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <button
                      onClick={() => setSelectedNote(null)}
                      className="text-xs font-mono font-bold text-[#9E2A2B] hover:underline cursor-pointer"
                    >
                      ← {lang === 'zh' ? '返回文章列表' : 'Back to Notes List'}
                    </button>

                    <div className="border-b border-[#E8E1D5] pb-3">
                      <div className="text-xs font-mono text-[#8C7E6C] mb-1">{selectedNote.category} · {selectedNote.date}</div>
                      <h3 className="font-serif-display text-2xl font-bold text-[#1C1814]">
                        {lang === 'zh' ? selectedNote.title : selectedNote.titleEn}
                      </h3>
                    </div>

                    <div className="text-sm font-sans-clean text-[#3D352E] leading-relaxed space-y-4">
                      <p className="bg-[#FAF7F2] p-4 rounded border border-[#E0D7C9] italic text-[#52493E]">
                        “{lang === 'zh' ? selectedNote.excerpt : selectedNote.excerptEn}”
                      </p>
                      <p className="whitespace-pre-line text-sm leading-relaxed">
                        {lang === 'zh' ? selectedNote.fullText : selectedNote.fullTextEn}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Contact Modal */}
            {activeModal === 'contact' && (
              <div className="space-y-6">
                <div className="text-center max-w-md mx-auto space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#9E2A2B]/10 text-[#9E2A2B] flex items-center justify-center mx-auto">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#1C1814]">
                    {lang === 'zh' ? '与 Morii Tang 取得联系' : 'Connect with Morii Tang'}
                  </h3>
                  <p className="text-xs font-sans-clean text-[#6E6458]">
                    {lang === 'zh'
                      ? '期待在 AI 产品、商业策略或生活记录上进行交流合作'
                      : 'Open for discussions on AI product opportunities, strategy and tech.'}
                  </p>
                </div>

                {/* Email Box */}
                <div className="bg-[#FAF7F2] p-4 rounded-lg border border-[#E0D7C9] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-[#8C7E6C] uppercase">EMAIL (SJTU)</div>
                    <div className="font-mono text-sm font-bold text-[#1C1814]">{emailAddress}</div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center space-x-1.5 text-xs font-sans-clean font-bold px-3 py-1.5 rounded bg-[#2B2621] text-white hover:bg-[#423B34] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-[#E6C594]" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedEmail ? (lang === 'zh' ? '已复制' : 'Copied!') : (lang === 'zh' ? '复制邮箱' : 'Copy Email')}</span>
                  </button>
                </div>

                {/* Tags Info */}
                <div className="grid grid-cols-2 gap-3 text-xs font-sans-clean">
                  <div className="p-3 bg-[#FAF7F2] rounded border border-[#E0D7C9]">
                    <div className="font-mono text-[10px] text-[#8C7E6C] uppercase">LOCATION & AGE</div>
                    <div className="font-semibold text-[#2B2621]">Shanghai, CN · 22</div>
                  </div>
                  <div className="p-3 bg-[#FAF7F2] rounded border border-[#E0D7C9]">
                    <div className="font-mono text-[10px] text-[#8C7E6C] uppercase">EDUCATION</div>
                    <div className="font-semibold text-[#2B2621]">
                      {lang === 'zh' ? 'SJTU 高金金融 (本硕)' : 'SJTU Finance (B.S. & M.S.)'}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* 4. AI Stop Detail Drawer Modal */}
            {activeModal === 'stopDetail' && selectedStop && (
              <div className="space-y-5">
                <div className="bg-gradient-to-r from-[#FAF7F2] to-[#F5EFE6] p-5 rounded-lg border border-[#E0D7C9]">
                  <div className="text-xs font-mono text-[#9E2A2B] uppercase font-bold mb-1">
                    {selectedStop.period} · {selectedStop.category}
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#1C1814]">
                    {lang === 'zh' ? selectedStop.company : selectedStop.companyEn} — {lang === 'zh' ? selectedStop.role : selectedStop.roleEn}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-[#8C7E6C] uppercase">
                    CORE QUESTION & LEARNING:
                  </div>
                  <div className="font-serif-editorial text-lg text-[#1C1814] italic bg-white p-4 rounded border border-[#DFD6C8]">
                    “{lang === 'zh' ? selectedStop.question : selectedStop.questionEn}”
                  </div>
                  <p className="text-xs font-sans-clean text-[#4A4237] leading-relaxed bg-[#FAF7F2] p-4 rounded border border-[#E0D7C9]">
                    {lang === 'zh' ? selectedStop.takeaway : selectedStop.takeawayEn}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#E8E1D5]">
                  <div className="text-xs font-mono font-bold text-[#9E2A2B] uppercase">
                    PRACTICE HIGHLIGHTS:
                  </div>
                  <ul className="space-y-2 text-xs font-sans-clean text-[#3D352E]">
                    {(lang === 'zh' ? selectedStop.details : selectedStop.detailsEn).map((d, i) => (
                      <li key={i} className="flex items-start space-x-2 bg-[#FAF7F2] p-2.5 rounded border border-[#EAE2D5]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9E2A2B] mt-1.5 shrink-0"></span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3 bg-[#FAF7F2] border-t border-[#E8E1D5] flex justify-end">
            <button
              onClick={onClose}
              className="text-xs font-sans-clean font-semibold px-4 py-2 rounded bg-[#2B2621] text-white hover:bg-[#423B34] transition-colors cursor-pointer"
            >
              {lang === 'zh' ? '关闭窗口' : 'Close Window'}
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

