import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, RotateCcw, Upload, Image as ImageIcon, Download } from 'lucide-react';
import { WorkLogItem } from '../types';
import { soundFX } from '../utils/sound';
import { exportPortableHtml } from '../utils/portableExport';

interface EditModalProps {
  items: WorkLogItem[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedItems: WorkLogItem[]) => void;
  onReset: () => void;
  futureImageUrl: string;
  onSaveFutureImage: (imageUrl: string) => void;
}

// Compress and read image file to base64 Data URL to fit nicely in localStorage
const compressAndReadImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 800; // max dimension 800px is crisp and small (~100KB)
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } else {
          resolve(e.target?.result as string);
        }
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const EditModal: React.FC<EditModalProps> = ({
  items,
  isOpen,
  onClose,
  onSave,
  onReset,
  futureImageUrl,
  onSaveFutureImage,
}) => {
  const [editedItems, setEditedItems] = useState<WorkLogItem[]>(items);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [editedFutureImage, setEditedFutureImage] = useState(futureImageUrl);

  if (!isOpen) return null;

  const handleChange = (id: string, field: keyof WorkLogItem, value: string) => {
    setEditedItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleFileUpload = async (id: string, file: File) => {
    try {
      const dataUrl = await compressAndReadImage(file);
      handleChange(id, 'imageUrl', dataUrl);
      soundFX.playClick();
    } catch (err) {
      console.error('Error compressing uploaded photo:', err);
    }
  };

  const handleFutureUpload = async (file: File) => {
    try {
      setEditedFutureImage(await compressAndReadImage(file));
      soundFX.playClick();
    } catch (err) {
      console.error('Error compressing future photo:', err);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-[#FCFBF7] border-2 border-[#1c1917] rounded-sm p-6 shadow-[8px_12px_32px_rgba(0,0,0,0.3)] font-chinese-serif text-[#1c1917]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-[#1c1917] pb-3 mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span>✍️</span> 自定义履历与上传照片
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-[#1c1917]/10 rounded-sm border border-[#1c1917]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-[#555] mb-4">
            上传后点击“保存改动”，刷新页面不会丢失。需要把网站交给其他设备或 agent 时，请再点击<strong>“导出可携带 HTML”</strong>，图片会被嵌入文件中。
          </p>

          <div className="mb-6 border-2 border-dashed border-[#607A89]/60 bg-[#FFF7ED] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div><p className="font-mono-tag text-xs font-black text-[#607A89]">FRAME 06 · TO BE CONTINUED</p><p className="mt-1 text-[11px] text-[#655]">为胶片末尾预留的下一站图片，可稍后上传。</p></div>
              <div className="h-20 w-28 overflow-hidden border border-[#1c1917] bg-[#17100d]">
                {editedFutureImage ? <img src={editedFutureImage} alt="未来胶片预览" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center font-mono-tag text-[9px] text-[#E8B06B]">IMAGE PENDING</div>}
              </div>
            </div>
            <label className="flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-[#1c1917] bg-white text-xs font-bold hover:bg-[#F6F3EB]">
              <Upload className="h-4 w-4 text-[#607A89]" />上传第 6 张预留图片
              <input type="file" accept="image/*" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) handleFutureUpload(file); }} />
            </label>
          </div>

          {/* Form items */}
          <div className="space-y-6">
            {editedItems.map((item, index) => (
              <div
                key={item.id}
                className="p-4 border border-[#1c1917]/40 rounded-xs bg-[#F6F3EB] space-y-3"
              >
                <div className="flex items-center justify-between font-mono-tag text-xs font-bold text-[#607A89]">
                  <span>经历 {index + 1} ({item.no})</span>
                  <span>{item.era}</span>
                </div>

                {/* Photo Upload Zone (Click + Drag/Drop) */}
                <div>
                  <label className="block font-bold text-[#1c1917] text-xs mb-1">
                    经历照片上传 / 更换
                  </label>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    {/* Thumbnail Preview */}
                    <div className="w-20 h-20 border border-[#1c1917] rounded-xs overflow-hidden shrink-0 bg-gray-200 relative shadow-xs">
                      <img
                        src={item.imageUrl}
                        alt={item.company}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Upload Dropzone */}
                    <div className="flex-1 w-full space-y-2">
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverId(item.id);
                        }}
                        onDragLeave={() => setDragOverId(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOverId(null);
                          const file = e.dataTransfer.files?.[0];
                          if (file && file.type.startsWith('image/')) {
                            handleFileUpload(item.id, file);
                          }
                        }}
                        className={`border-2 border-dashed rounded-xs p-3 flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                          dragOverId === item.id
                            ? 'border-[#607A89] bg-[#E8EEF1]'
                            : 'border-[#1c1917]/40 bg-white hover:bg-amber-50/50'
                        }`}
                      >
                        <Upload className="w-4 h-4 text-[#607A89]" />
                        <label className="cursor-pointer text-xs font-bold text-[#1c1917]">
                          <span>点击选择图片 或 拖拽照片到此处</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFileUpload(item.id, file);
                            }}
                          />
                        </label>
                      </div>

                      {/* Image URL Input fallback */}
                      <div className="flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-[#666]" />
                        <input
                          type="text"
                          placeholder="或直接输入/粘贴图片网络 URL"
                          value={item.imageUrl.startsWith('data:') ? '[已上传本地照片]' : item.imageUrl}
                          onChange={(e) => handleChange(item.id, 'imageUrl', e.target.value)}
                          className="w-full p-1.5 text-[11px] border border-[#1c1917]/40 bg-white rounded-xs focus:outline-none focus:ring-1 focus:ring-[#1c1917]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-[#1c1917] mb-1">公司名称</label>
                    <input
                      type="text"
                      value={item.company}
                      onChange={(e) => handleChange(item.id, 'company', e.target.value)}
                      className="company-name w-full p-2 border border-[#1c1917] bg-white rounded-xs focus:outline-none focus:ring-1 focus:ring-[#1c1917]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#1c1917] mb-1">职位 / 角色</label>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) => handleChange(item.id, 'role', e.target.value)}
                      className="w-full p-2 border border-[#1c1917] bg-white rounded-xs focus:outline-none focus:ring-1 focus:ring-[#1c1917]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#1c1917] mb-1">日期标签 (e.g. 2025.06)</label>
                    <input
                      type="text"
                      value={item.date}
                      onChange={(e) => handleChange(item.id, 'date', e.target.value)}
                      className="w-full p-2 border border-[#1c1917] bg-white rounded-xs font-mono-tag focus:outline-none focus:ring-1 focus:ring-[#1c1917]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#1c1917] mb-1">英文简称 / 注释</label>
                    <input
                      type="text"
                      value={item.companyEn || ''}
                      onChange={(e) => handleChange(item.id, 'companyEn', e.target.value)}
                      className="w-full p-2 border border-[#1c1917] bg-white rounded-xs focus:outline-none focus:ring-1 focus:ring-[#1c1917]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1c1917] mb-1">金句 / Quotes (换行生效)</label>
                  <textarea
                    rows={2}
                    value={item.quote}
                    onChange={(e) => handleChange(item.id, 'quote', e.target.value)}
                    className="w-full p-2 border border-[#1c1917] bg-white rounded-xs text-xs focus:outline-none focus:ring-1 focus:ring-[#1c1917]"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t-2 border-[#1c1917]">
            <button
              onClick={() => {
                soundFX.playClick();
                onReset();
                onClose();
              }}
              className="flex items-center gap-1.5 text-xs font-mono-tag font-bold border border-[#1c1917] px-3 py-1.5 rounded-xs hover:bg-[#E8EEF1] text-[#607A89] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重置为默认数据</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onSave(editedItems);
                  onSaveFutureImage(editedFutureImage);
                  exportPortableHtml(editedItems, editedFutureImage);
                }}
                className="flex items-center gap-1.5 text-xs font-mono-tag font-bold border border-[#1c1917] bg-[#FFF7ED] px-3 py-1.5 rounded-xs hover:bg-[#FDE7D3]"
                title="把当前图片和文字嵌入一个可分享的单文件 HTML"
              >
                <Download className="w-3.5 h-3.5" /><span>导出可携带 HTML</span>
              </button>
              <button
                onClick={onClose}
                className="text-xs font-mono-tag border border-[#1c1917] px-3 py-1.5 rounded-xs hover:bg-gray-100"
              >
                取消
              </button>
              <button
                onClick={() => {
                  soundFX.playClick();
                  onSave(editedItems);
                  onSaveFutureImage(editedFutureImage);
                  onClose();
                }}
                className="flex items-center gap-1.5 text-xs font-mono-tag font-bold bg-[#1c1917] text-white px-4 py-1.5 rounded-xs hover:bg-[#333] transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>保存改动</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
