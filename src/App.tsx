import React, { useState, useEffect, useRef } from 'react';
import { Language, AIStop } from './types';
import { Header } from './components/Header';
import { Act1NewspaperIntro } from './components/Act1NewspaperIntro';
import { Act2HeroIdentity } from './components/Act2HeroIdentity';
import { Act3AITimeline } from './components/Act3AITimeline';
import { Act4BusinessLens } from './components/Act4BusinessLens';
import { Act5LifeScrapbook } from './components/Act5LifeScrapbook';
import { Act6StillBecoming } from './components/Act6StillBecoming';
import { Modals } from './components/Modals';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('zh');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [activeSongIndex, setActiveSongIndex] = useState<number>(0);
  const [activeModal, setActiveModal] = useState<'projects' | 'notes' | 'contact' | 'stopDetail' | null>(null);
  const [selectedStop, setSelectedStop] = useState<AIStop | null>(null);

  // Web Audio Synthesizer for ambient music preview
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);

  const toggleMusic = () => {
    setIsPlayingMusic((prev) => !prev);
  };

  // Play pleasant pentatonic ambient notes when music is toggled on
  useEffect(() => {
    if (isPlayingMusic) {
      try {
        if (!audioCtxRef.current) {
          const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C D E G A C pentatonic
        let step = 0;

        const playNote = () => {
          if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          const freq = notes[step % notes.length];
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + 2.0);

          step++;
        };

        playNote();
        synthTimerRef.current = window.setInterval(playNote, 1400);
      } catch (err) {
        console.log('Audio ambient fallback', err);
      }
    } else {
      if (synthTimerRef.current) {
        clearInterval(synthTimerRef.current);
        synthTimerRef.current = null;
      }
    }

    return () => {
      if (synthTimerRef.current) {
        clearInterval(synthTimerRef.current);
      }
    };
  }, [isPlayingMusic]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenStopDetail = (stop: AIStop) => {
    setSelectedStop(stop);
    setActiveModal('stopDetail');
  };

  return (
    <div className="min-h-screen bg-paper-texture text-[#1A1A1A] font-sans-clean flex flex-col selection:bg-[#E6C594]/40">
      
      {/* Sticky Top Header */}
      <Header
        lang={lang}
        setLang={setLang}
        onOpenProjects={() => setActiveModal('projects')}
        onOpenNotes={() => setActiveModal('notes')}
        onOpenContact={() => setActiveModal('contact')}
        isPlayingMusic={isPlayingMusic}
        toggleMusic={toggleMusic}
      />

      {/* Main Content Area */}
      <main className="flex-1 space-y-6">
        
        {/* Act 1: Vintage Newspaper Front Page Intro */}
        <Act1NewspaperIntro
          lang={lang}
          onEnterNext={() => scrollToSection('hero-identity')}
        />

        {/* Act 2: Identity & Visual Center "MORII TANG" */}
        <Act2HeroIdentity
          lang={lang}
          onExploreAI={() => scrollToSection('ai-timeline')}
          onExploreBusiness={() => scrollToSection('business-lens')}
          onExploreLife={() => scrollToSection('life-scrapbook')}
        />

        {/* Act 3: My AI Timeline ("FIVE STOPS, ONE QUESTION") */}
        <Act3AITimeline
          lang={lang}
          onSelectStop={handleOpenStopDetail}
        />

        {/* Act 4: Business & Finance Lens ("BEFORE AI, I LEARNED TO READ BUSINESSES.") */}
        <Act4BusinessLens
          lang={lang}
        />

        {/* Act 5: Life Outside the Deck (Cantonese Songs, Cibao Dog, Photography, Swim/Badminton) */}
        <Act5LifeScrapbook
          lang={lang}
          isPlayingMusic={isPlayingMusic}
          toggleMusic={toggleMusic}
          activeSongIndex={activeSongIndex}
          setActiveSongIndex={setActiveSongIndex}
        />

        {/* Act 6: Still Becoming Closing Hero */}
        <Act6StillBecoming
          lang={lang}
          onOpenProjects={() => setActiveModal('projects')}
          onOpenNotes={() => setActiveModal('notes')}
          onOpenContact={() => setActiveModal('contact')}
        />

      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#DCD3C5] bg-[#FCFBF7] py-8 px-4 sm:px-6 lg:px-8 text-xs text-[#7A6E5D]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-serif-display font-bold text-sm text-[#2B2621]">THE MORII EDITION</span>
            <span>•</span>
            <span>© 2026 Morii Tang. All Rights Reserved.</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="font-mono text-[11px] text-[#9E2A2B]">SJTU FINANCE & AI PRODUCT</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-2 rounded-full bg-[#FAF7F2] border border-[#DFD6C8] hover:bg-[#EFE9DF] text-[#2B2621] transition-colors cursor-pointer flex items-center gap-1"
              title="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px] uppercase">TOP</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Overlay Modals */}
      <Modals
        lang={lang}
        activeModal={activeModal}
        selectedStop={selectedStop}
        onClose={() => setActiveModal(null)}
      />

    </div>
  );
}

