"use client";

import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Disc3,
  ExternalLink,
  Info,
} from "lucide-react";
import { useAudioPlayer } from "./AudioContext";

export function MusicPlayer() {
  const {
    currentTrack,
    isPlaying,
    isSynthMonitor,
    volume,
    progress,
    togglePlay,
    nextTrack,
    prevTrack,
    setVolume,
    seekTo,
    setOpenTrackModal,
  } = useAudioPlayer();

  const hasAuthorizedMaster = Boolean(currentTrack.audioUrl);

  return (
    <aside
      aria-label="Persistent Audio & Rhythm Deck"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#303030] bg-[#0D0D0D]/95 backdrop-blur-md"
    >
      {/* Top interactive progress hairline */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Track playback position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          seekTo((e.clientX - rect.left) / rect.width);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") seekTo(progress + 0.05);
          if (e.key === "ArrowLeft") seekTo(progress - 0.05);
        }}
        className="group relative h-1.5 w-full cursor-pointer bg-[#171717]"
      >
        <div
          className="h-full bg-[#C3B091] transition-[width] duration-100"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        {/* Left: Artwork Thumbnail + Track Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={() => setOpenTrackModal(currentTrack)}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-[#303030] bg-[#171717] transition-colors hover:border-[#C3B091]"
            title="Inspect Track Credits & Master Status"
          >
            {currentTrack.artworkUrl ? (
              <Image
                src={currentTrack.artworkUrl}
                alt={`${currentTrack.title} cover`}
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              <Disc3
                className={`h-5 w-5 text-[#C3B091] ${
                  isPlaying ? "animate-vinyl-active" : ""
                }`}
              />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate font-display text-sm tracking-wide text-[#F2F0EA] sm:text-base">
                {currentTrack.title}
              </p>
              <span className="hidden border border-[#303030] bg-[#171717] px-1.5 py-0.5 font-mono-tech text-[9px] tracking-widest text-[#C3B091] sm:inline-block">
                {currentTrack.catalogCode}
              </span>
            </div>
            <p className="truncate font-mono-tech text-[10px] tracking-[0.12em] text-[#929292]">
              {currentTrack.artist}
              {!hasAuthorizedMaster && (
                <span className="hidden text-[#C3B091]/80 md:inline">
                  {" "}
                  —{" "}
                  {isSynthMonitor && isPlaying
                    ? "SYNTH RHYTHM MONITOR ACTIVE"
                    : "MASTER AUDIO PENDING (CLICK PLAY FOR GROOVE PREVIEW)"}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Center: Transport Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="flex h-9 w-9 items-center justify-center border border-[#303030] text-[#929292] transition-colors hover:border-[#C3B091] hover:text-[#F2F0EA]"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause playback" : "Play rhythm monitor"}
            className="flex h-10 w-10 items-center justify-center border border-[#C3B091] bg-[#C3B091] text-[#0D0D0D] transition-transform hover:scale-[1.03]"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 translate-x-[1px] fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="flex h-9 w-9 items-center justify-center border border-[#303030] text-[#929292] transition-colors hover:border-[#C3B091] hover:text-[#F2F0EA]"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        {/* Right: Volume + Details + YouTube */}
        <div className="hidden flex-1 items-center justify-end gap-4 md:flex">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVolume(volume > 0 ? 0 : 0.72)}
              aria-label={volume === 0 ? "Unmute" : "Mute"}
              className="text-[#929292] transition-colors hover:text-[#F2F0EA]"
            >
              {volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume control"
              className="h-1 w-20 cursor-pointer accent-[#C3B091]"
            />
          </div>

          <button
            type="button"
            onClick={() => setOpenTrackModal(currentTrack)}
            className="flex items-center gap-1.5 border border-[#303030] px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#929292] transition-colors hover:border-[#C3B091] hover:text-[#F2F0EA]"
          >
            <Info className="h-3.5 w-3.5" />
            <span>CREDITS</span>
          </button>

          <a
            href={currentTrack.streamingUrl ?? "https://youtube.com/c/KhakieeFunk"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 border border-[#303030] bg-[#171717] px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#C3B091] transition-colors hover:border-[#C3B091]"
          >
            <span>{currentTrack.streamingUrl ? "LISTEN" : "YOUTUBE"}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </aside>
  );
}
