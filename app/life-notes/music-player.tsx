"use client";

import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

const tracks = [
  { title: "火鸟", artist: "杨千嬅", src: "/life-notes/01-firebird.mp3" },
  { title: "再见二丁目", artist: "杨千嬅", src: "/life-notes/02-goodbye-second-street.mp3" },
  { title: "最好的债", artist: "杨千嬅", src: "/life-notes/03-best-debt.mp3" },
  { title: "东京人寿", artist: "容祖儿", src: "/life-notes/04-tokyo-life.mp3" },
  { title: "知更", artist: "杨千嬅", src: "/life-notes/05-zhigeng.mp3" },
  { title: "炼金术", artist: "杨千嬅", src: "/life-notes/06-alchemy.mp3" },
  { title: "笑中有泪", artist: "杨千嬅", src: "/life-notes/07-tears-in-smile.mp3" },
  { title: "葡萄成熟时", artist: "陈奕迅", src: "/life-notes/08-grapes-ripe.mp3" },
  { title: "还有事情可庆祝", artist: "杨千嬅", src: "/life-notes/09-something-to-celebrate.mp3" },
  { title: "自由行", artist: "杨千嬅", src: "/life-notes/10-free-travel.mp3" },
];

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const scrubbingRef = useRef(false);
  const pendingSeekRef = useRef<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const track = tracks[currentIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    scrubbingRef.current = false;
    pendingSeekRef.current = null;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    if (playing) audio.play().catch(() => setPlaying(false));
  }, [currentIndex]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const selectTrack = (index: number) => {
    if (index === currentIndex) {
      togglePlayback();
      return;
    }
    setPlaying(true);
    setCurrentIndex(index);
  };

  const stepTrack = (direction: number) => {
    setPlaying(true);
    setCurrentIndex((current) => (current + direction + tracks.length) % tracks.length);
  };

  const seekTo = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const mediaDuration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
    if (!Number.isFinite(mediaDuration) || mediaDuration <= 0) {
      pendingSeekRef.current = Math.max(0, value);
      return;
    }
    const nextTime = Math.max(0, Math.min(value, mediaDuration));
    pendingSeekRef.current = nextTime;
    setCurrentTime(nextTime);
    if (audio.readyState === HTMLMediaElement.HAVE_NOTHING) return;
    try {
      audio.currentTime = nextTime;
      pendingSeekRef.current = null;
    } catch {
      // Metadata can arrive between the range event and this assignment.
      // onLoadedMetadata retries the exact requested position.
    }
  };

  const syncDuration = (audio: HTMLAudioElement) => {
    const nextDuration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    setDuration(nextDuration);
    const pendingSeek = pendingSeekRef.current;
    if (nextDuration > 0 && pendingSeek !== null) {
      const nextTime = Math.max(0, Math.min(pendingSeek, nextDuration));
      audio.currentTime = nextTime;
      setCurrentTime(nextTime);
      pendingSeekRef.current = null;
    }
  };

  const seekFromPointer = (event: ReactPointerEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const mediaDuration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
    if (mediaDuration <= 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const progress = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0;
    seekTo(Math.max(0, Math.min(1, progress)) * mediaDuration);
  };

  return (
    <section className="life-player" aria-label="我的 Top 10 歌单播放器">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onTimeUpdate={(event) => {
          if (!scrubbingRef.current) setCurrentTime(event.currentTarget.currentTime);
        }}
        onLoadedMetadata={(event) => syncDuration(event.currentTarget)}
        onDurationChange={(event) => syncDuration(event.currentTarget)}
        onSeeked={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onEnded={() => stepTrack(1)}
      />
      <header className="life-player__now">
        <span>NOW PLAYING · {String(currentIndex + 1).padStart(2, "0")}/10</span>
        <strong>{track.title}</strong><em>{track.artist}</em>
      </header>
      <div className="life-player__controls">
        <button type="button" onClick={() => stepTrack(-1)} aria-label="上一首"><SkipBack aria-hidden="true" /></button>
        <button type="button" className="life-player__play" onClick={togglePlayback} aria-label={playing ? "暂停" : "播放"}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>
        <button type="button" onClick={() => stepTrack(1)} aria-label="下一首"><SkipForward aria-hidden="true" /></button>
        <Volume2 className="life-player__volume" aria-hidden="true" />
        <span className="life-player__time">{formatTime(currentTime)}</span>
        <label className="life-player__seek">
          <span className="life-player__sr-only">播放进度</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step=".1"
            value={Math.min(currentTime, duration || 0)}
            aria-label="播放进度"
            aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
            style={{ "--seek-progress": `${duration > 0 ? currentTime / duration * 100 : 0}%` } as React.CSSProperties}
            onPointerDown={(event) => {
              event.preventDefault();
              scrubbingRef.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              seekFromPointer(event);
            }}
            onPointerMove={(event) => {
              if (scrubbingRef.current) seekFromPointer(event);
            }}
            onPointerUp={(event) => {
              seekFromPointer(event);
              scrubbingRef.current = false;
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
              }
            }}
            onPointerCancel={() => { scrubbingRef.current = false; }}
            onBlur={() => { scrubbingRef.current = false; }}
            onInput={(event) => seekTo(Number(event.currentTarget.value))}
            onChange={(event) => seekTo(Number(event.currentTarget.value))}
          />
        </label>
        <span className="life-player__time">{formatTime(duration)}</span>
      </div>
      <ol className="life-player__playlist">
        {tracks.map((item, index) => (
          <li key={item.src}>
            <button type="button" onClick={() => selectTrack(index)} aria-current={index === currentIndex ? "true" : undefined}>
              <b>{String(index + 1).padStart(2, "0")}</b><span>{item.title}</span><em>{item.artist}</em>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
