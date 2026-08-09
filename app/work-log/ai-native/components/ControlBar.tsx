import React from 'react';
import { Volume2, VolumeX, Edit3, RotateCcw, Share2, Check, Settings2, X } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface ControlBarProps {
  compact?: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenEdit: () => void;
  onReset: () => void;
}

export const ControlBar: React.FC<ControlBarProps> = ({
  compact = false,
  soundEnabled,
  onToggleSound,
  onOpenEdit,
  onReset,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [expanded, setExpanded] = React.useState(!compact);

  const handleShare = () => {
    soundFX.playClick();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`worklog-controlbar fixed top-5 right-6 z-40 flex items-center gap-2 bg-[#FCFBF7]/90 backdrop-blur-md border border-[#1c1917] p-1.5 rounded-sm shadow-[3px_3px_0px_#1c1917] font-mono-tag text-xs${compact ? ' worklog-controlbar--compact' : ''}`} aria-label="Work Log 页面工具">
      {compact && !expanded ? (
        <button className="worklog-tools-toggle" type="button" onClick={() => setExpanded(true)} aria-expanded="false">
          <Settings2 className="h-3.5 w-3.5" /><span>TOOLS</span>
        </button>
      ) : <>
      {compact && <button className="worklog-tools-close" type="button" onClick={() => setExpanded(false)} aria-label="收起工具"><X className="h-4 w-4" /></button>}
      {/* Sound FX Toggle */}
      <button
        onClick={() => {
          onToggleSound();
          soundFX.playClick();
        }}
        className={`p-1.5 rounded-xs border border-[#1c1917] transition-all ${
          soundEnabled ? 'bg-[#1c1917] text-white' : 'bg-transparent text-[#1c1917] hover:bg-[#1c1917]/10'
        }`}
        title={soundEnabled ? '关闭音效' : '开启音效'}
      >
        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>

      {/* Edit Content */}
      <button
        onClick={() => {
          soundFX.playClick();
          onOpenEdit();
        }}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs border border-[#1c1917] hover:bg-[#1c1917] hover:text-white transition-all font-bold"
        title="编辑履历"
      >
        <Edit3 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">自定义</span>
      </button>

      {/* Reset to Original Data */}
      <button
        onClick={() => {
          soundFX.playClick();
          onReset();
        }}
        className="p-1.5 rounded-xs border border-[#1c1917] hover:bg-[#1c1917] hover:text-white transition-all"
        title="重置复刻视图"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>

      {/* Share / Copy Link */}
      <button
        onClick={handleShare}
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-xs border border-[#1c1917] hover:bg-[#1c1917] hover:text-white transition-all font-bold"
        title="分享网页"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Share2 className="w-3.5 h-3.5" />}
        <span className="hidden sm:inline">{copied ? '已复制' : '分享'}</span>
      </button>
      </>}
    </div>
  );
};
