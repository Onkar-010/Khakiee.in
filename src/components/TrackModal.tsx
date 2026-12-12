"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, Play, Pause } from "lucide-react";
import { ArtworkFrame } from "./ArtworkFrame";
import { useAudioPlayer } from "./AudioContext";

export function TrackModal() {
  const {
    openTrackModal,
    setOpenTrackModal,
    currentTrack,
    isPlaying,
    selectTrack,
    togglePlay,
  } = useAudioPlayer();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenTrackModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpenTrackModal]);

  const track = openTrackModal;
  const isCurrentPlaying = track && currentTrack.id === track.id && isPlaying;

  return (
    <AnimatePresence>
      {track && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D]/85 p-4 backdrop-blur-md"
          onClick={() => setOpenTrackModal(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="track-modal-title"
            className="relative w-full max-w-2xl border border-[#303030] bg-[#171717] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setOpenTrackModal(null)}
              aria-label="Close track details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#303030] text-[#929292] transition-colors hover:border-[#C3B091] hover:text-[#F2F0EA]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
              {/* Artwork */}
              <div className="group">
                <ArtworkFrame
                  artworkUrl={track.artworkUrl}
                  title={track.title}
                  artist={track.artist}
                  catalogCode={track.catalogCode}
                  tag={track.tag}
                  fit={track.artworkFit}
                />
              </div>

              {/* Metadata & Credits */}
              <div className="flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {track.tag && (
                      <span className="border border-[#C3B091]/40 bg-[#C3B091]/10 px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#C3B091]">
                        {track.tag}
                      </span>
                    )}
                    {track.bpm && (
                      <span className="border border-[#303030] px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#F2F0EA]">
                        {track.bpm} BPM
                      </span>
                    )}
                  </div>

                  <h3
                    id="track-modal-title"
                    className="mt-3 font-display text-3xl text-[#F2F0EA] sm:text-4xl"
                  >
                    {track.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs tracking-[0.14em] text-[#C3B091]">
                    {track.artist}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-[#303030] pt-4 text-sm text-[#929292]">
                    <p>
                      <span className="font-mono-tech text-[11px] tracking-widest text-[#F2F0EA]">
                        CREDITS:{" "}
                      </span>
                      {track.credit}
                    </p>
                    {track.releaseInfo && (
                      <p>
                        <span className="font-mono-tech text-[11px] tracking-widest text-[#F2F0EA]">
                          RELEASE:{" "}
                        </span>
                        {track.releaseInfo}
                      </p>
                    )}
                    {track.label && (
                      <p>
                        <span className="font-mono-tech text-[11px] tracking-widest text-[#F2F0EA]">
                          LABEL:{" "}
                        </span>
                        {track.label}
                      </p>
                    )}
                    {track.featuredTracks && (
                      <p>
                        <span className="font-mono-tech text-[11px] tracking-widest text-[#F2F0EA]">
                          FEATURED TRACKS:{" "}
                        </span>
                        {track.featuredTracks.join(" • ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#303030] pt-4">
                  {!track.streamingUrl && (
                    <p className="font-mono-tech text-[10px] leading-relaxed tracking-[0.08em] text-[#929292]">
                      DIRECT STREAMING LINK PENDING: Configure verified Spotify /
                      Apple Music / JioSaavn / YouTube URLs in{" "}
                      <code className="text-[#C3B091]">src/data/releases.ts</code>.
                    </p>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentTrack.id === track.id) {
                          togglePlay();
                        } else {
                          selectTrack(track, true);
                        }
                      }}
                      className="flex items-center gap-2 border border-[#C3B091] bg-[#C3B091] px-4 py-2.5 font-mono-tech text-xs font-medium tracking-[0.15em] text-[#0D0D0D] transition-colors hover:bg-[#F2F0EA]"
                    >
                      {isCurrentPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5 fill-current" />
                          <span>PAUSE RHYTHM MONITOR</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>
                            {track.audioUrl
                              ? "PLAY MASTER"
                              : "PREVIEW BPM GROOVE"}
                          </span>
                        </>
                      )}
                    </button>

                    <a
                      href={
                        track.streamingUrl ?? "https://youtube.com/c/KhakieeFunk"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border border-[#303030] bg-[#0D0D0D] px-4 py-2.5 font-mono-tech text-xs tracking-[0.15em] text-[#F2F0EA] transition-colors hover:border-[#C3B091] hover:text-[#C3B091]"
                    >
                      <span>
                        {track.streamingUrl
                          ? "OPEN STREAMING LINK"
                          : "KHAKIEE ON YOUTUBE"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
