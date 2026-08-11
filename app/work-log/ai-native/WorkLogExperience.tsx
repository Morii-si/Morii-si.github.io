/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { WorkLogItem } from './types';
import { CONTENT_VERSION, INITIAL_FUTURE_IMAGE, INITIAL_WORK_LOGS } from './data/initialData';
import { BackgroundArtwork } from './components/BackgroundArtwork';
import { Header } from './components/Header';
import { FilmRollViewer } from './components/FilmRollViewer';
import { Timeline } from './components/Timeline';
import { DetailModal } from './components/DetailModal';
import { EditModal } from './components/EditModal';
import { ControlBar } from './components/ControlBar';
import { soundFX } from './utils/sound';
import { useLongExpEmbedded } from '../../use-long-exp-embedded';

export default function WorkLogExperience({ embedded: initialEmbedded = false, initialFrame }: { embedded?: boolean; initialFrame?: number }) {
  const embedded = useLongExpEmbedded(initialEmbedded);
  const [workLogs, setWorkLogs] = useState<WorkLogItem[]>(INITIAL_WORK_LOGS);
  const [storageReady, setStorageReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [detailItem, setDetailItem] = useState<WorkLogItem | null>(null);
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [futureImageUrl, setFutureImageUrl] = useState<string>(INITIAL_FUTURE_IMAGE);
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const storedVersion = localStorage.getItem('ai_native_journey_content_version');
      const isCurrentVersion = storedVersion === CONTENT_VERSION;
      const saved = localStorage.getItem('ai_native_journey_logs');
      if (saved && isCurrentVersion) {
        const parsed: WorkLogItem[] = JSON.parse(saved);
        setWorkLogs(parsed.map((item) => {
          if (['NO.003', 'NO.004', 'NO.005'].includes(item.no) && item.era === 'ERA_2025') {
            return { ...item, era: 'ERA_2026' };
          }
          return item;
        }));
      }
      const storedFutureImage = localStorage.getItem('ai_native_journey_future_image');
      setFutureImageUrl(isCurrentVersion && storedFutureImage !== null ? storedFutureImage : INITIAL_FUTURE_IMAGE);
    } catch {
      // Keep the source copy when local data is malformed or unavailable.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    const requestedFrame = initialFrame ?? Number(new URLSearchParams(window.location.search).get('frame'));
    if (!Number.isInteger(requestedFrame) || requestedFrame < 1 || requestedFrame > INITIAL_WORK_LOGS.length) return;

    const frame = window.requestAnimationFrame(() => setActiveIndex(requestedFrame - 1));
    return () => window.cancelAnimationFrame(frame);
  }, [initialFrame]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      if (localStorage.getItem('ai_native_journey_content_version') !== CONTENT_VERSION) {
        localStorage.setItem('ai_native_journey_logs', JSON.stringify(workLogs));
        localStorage.setItem('ai_native_journey_content_version', CONTENT_VERSION);
      }
    } catch {
      // Ignore storage failures; the source copy still remains current.
    }
  }, [storageReady, workLogs]);

  // Canvas scale calculation to strictly maintain 1680x900 aspect ratio canvas
  const [scale, setScale] = useState<number>(1);

  useLayoutEffect(() => {
    const handleResize = () => {
      const container = embedded ? pageRef.current : null;
      const parentWidth = container?.clientWidth ?? window.innerWidth - 24;
      const parentHeight = container?.clientHeight ?? window.innerHeight - 24;
      const targetWidth = 1680;
      const targetHeight = 900;

      const scaleX = parentWidth / targetWidth;
      const scaleY = parentHeight / targetHeight;
      const fittedScale = Math.min(scaleX, scaleY, 1.0); // Capped at 1.0 (1680x900)
      setScale(Math.max(fittedScale, 0.16));
    };

    handleResize();
    const observer = embedded && pageRef.current ? new ResizeObserver(handleResize) : null;
    if (pageRef.current) observer?.observe(pageRef.current);
    window.addEventListener('resize', handleResize);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [embedded]);

  // Sync sound settings
  useEffect(() => {
    soundFX.enabled = soundEnabled;
  }, [soundEnabled]);

  // Handle keyboard arrow navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : workLogs.length - 1));
        soundFX.playPaperFlip();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev < workLogs.length - 1 ? prev + 1 : 0));
        soundFX.playPaperFlip();
      } else if (e.key === 'Escape') {
        setDetailItem(null);
        setIsEditOpen(false);
      }
    },
    [workLogs.length]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleSaveData = (updatedItems: WorkLogItem[]) => {
    setWorkLogs(updatedItems);
    try {
      localStorage.setItem('ai_native_journey_logs', JSON.stringify(updatedItems));
    } catch {
      // Ignore
    }
  };

  const handleResetData = () => {
    setWorkLogs(INITIAL_WORK_LOGS);
    setActiveIndex(0);
    try {
      localStorage.removeItem('ai_native_journey_logs');
      localStorage.removeItem('ai_native_journey_future_image');
      localStorage.removeItem('ai_native_journey_content_version');
    } catch {
      // Ignore
    }
    setFutureImageUrl(INITIAL_FUTURE_IMAGE);
  };

  const handleSaveFutureImage = (imageUrl: string) => {
    setFutureImageUrl(imageUrl);
    try {
      localStorage.setItem('ai_native_journey_future_image', imageUrl);
    } catch {
      // Ignore storage quota errors; the export action remains available.
    }
  };

  return (
    <main ref={pageRef} className={`worklog-page${embedded ? ' chapter-embedded chapter-embedded--work' : ''} min-h-screen w-full flex items-center justify-center ${embedded ? 'p-0' : 'p-2'} bg-[#EFECE3] overflow-hidden selection:bg-[#1c1917] selection:text-white relative`}>
      {!embedded && <Link className="worklog-back-link" href="/" aria-label="返回 The Morii Edition 首页">
        <span aria-hidden="true">←</span><span className="worklog-back-label">THE MORII EDITION</span>
      </Link>}

      {/* Floating Control Bar */}
      <ControlBar
        compact={embedded}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenEdit={() => setIsEditOpen(true)}
        onReset={handleResetData}
      />

      {/* Main Reference Replica Canvas Aspect Container (1680x900) */}
      <div
        style={{
          width: '1680px',
          height: '900px',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className={`relative shrink-0 bg-[#F6F3EB] ${embedded ? 'rounded-none shadow-none border-0' : 'rounded-[4px] shadow-[0_20px_60px_rgba(28,25,23,0.18)] border border-[#1c1917]/20'} p-6 overflow-hidden flex flex-col justify-between`}
      >
        {/* Background Artwork (Textures, Frame, Wavy Lines, Target Rings, Watercolor) */}
        <BackgroundArtwork />

        {/* Content Layer inside 1680x900 Canvas */}
        <div className="relative z-10 flex flex-col justify-between h-full">
          {/* Top Header Section */}
          <Header />

          <FilmRollViewer
            items={workLogs}
            activeIndex={activeIndex}
            onSelectCard={(idx) => setActiveIndex(idx)}
            onOpenDetail={(item) => setDetailItem(item)}
            futureImageUrl={futureImageUrl}
          />

          {/* Bottom Timeline Section */}
          <Timeline
            items={workLogs}
            activeIndex={activeIndex}
            onSelectNode={(idx) => setActiveIndex(idx)}
          />
        </div>
      </div>

      {/* Experience Detail Modal */}
      <DetailModal
        item={detailItem}
        onClose={() => setDetailItem(null)}
        onPrev={() => {
          if (activeIndex > 0) {
            const nextIdx = activeIndex - 1;
            setActiveIndex(nextIdx);
            setDetailItem(workLogs[nextIdx]);
          }
        }}
        onNext={() => {
          if (activeIndex < workLogs.length - 1) {
            const nextIdx = activeIndex + 1;
            setActiveIndex(nextIdx);
            setDetailItem(workLogs[nextIdx]);
          }
        }}
        hasPrev={activeIndex > 0}
        hasNext={activeIndex < workLogs.length - 1}
      />

      {/* Customization / Edit Modal */}
      <EditModal
        items={workLogs}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveData}
        onReset={handleResetData}
        futureImageUrl={futureImageUrl}
        onSaveFutureImage={handleSaveFutureImage}
      />
    </main>
  );
}
