"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, ExternalLink, Info } from "lucide-react";
import { featuredReleases, TrackRelease } from "@/data/releases";
import { ArtworkFrame } from "@/components/ArtworkFrame";
import { useAudioPlayer } from "@/components/AudioContext";

type RoleFilter = "ALL" | "Produced" | "Composed" | "Mixed" | "Mastered";

export function FeaturedMusicSection() {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");
  const {
    currentTrack,
    isPlaying,
    selectTrack,
    togglePlay,
    setOpenTrackModal,
  } = useAudioPlayer();

  const filteredReleases =
    roleFilter === "ALL"
      ? featuredReleases
      : featuredReleases.filter((r) => r.roles.includes(roleFilter));

  const handlePlayTrigger = (track: TrackRelease) => {
    if (currentTrack.id === track.id) {
      togglePlay();
    } else {
      selectTrack(track, true);
    }
  };

  return (
    <section
      id="music"
      className="border-b border-[#303030] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#303030] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C3B091] uppercase">
              SECTION 02 // FEATURED CATALOGUE
            </p>
            <h2 className="mt-2 font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
              SELECTED FREQUENCIES.
            </h2>
          </div>

          {/* Role Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "Produced", "Composed", "Mixed", "Mastered"] as RoleFilter[]).map(
              (role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRoleFilter(role)}
                  className={`border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-colors ${
                    roleFilter === role
                      ? "border-[#C3B091] bg-[#C3B091] text-[#0D0D0D]"
                      : "border-[#303030] bg-[#171717] text-[#929292] hover:border-[#C3B091]/60 hover:text-[#F2F0EA]"
                  }`}
                >
                  {role}
                </button>
              )
            )}
          </div>
        </div>

        {/* Releases Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredReleases.map((release, idx) => {
            const isActive = currentTrack.id === release.id;
            const isTrackPlaying = isActive && isPlaying;

            return (
              <motion.article
                key={release.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                data-cursor="TRACK"
                className={`group flex flex-col justify-between border bg-[#171717] p-4 transition-colors duration-300 sm:p-5 ${
                  isActive
                    ? "border-[#C3B091]"
                    : "border-[#303030] hover:border-[#C3B091]/70"
                }`}
              >
                <div>
                  <div className="relative">
                    <ArtworkFrame
                      artworkUrl={release.artworkUrl}
                      title={release.title}
                      artist={release.artist}
                      catalogCode={release.catalogCode}
                      tag={release.tag}
                    />

                    {/* Play Overlay Button */}
                    <button
                      type="button"
                      onClick={() => handlePlayTrigger(release)}
                      aria-label={
                        isTrackPlaying
                          ? `Pause ${release.title}`
                          : `Load and preview ${release.title}`
                      }
                      className="absolute right-3 bottom-3 z-20 flex h-11 w-11 items-center justify-center border border-[#C3B091] bg-[#0D0D0D]/90 text-[#C3B091] transition-all hover:bg-[#C3B091] hover:text-[#0D0D0D]"
                    >
                      {isTrackPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-[1px] fill-current" />
                      )}
                    </button>
                  </div>

                  {/* Release Info */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl leading-none text-[#F2F0EA] sm:text-3xl">
                        {release.title}
                      </h3>
                      <span className="shrink-0 font-mono-tech text-[10px] tracking-widest text-[#929292]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="font-mono-tech text-xs tracking-[0.14em] text-[#C3B091]">
                      {release.artist}
                    </p>

                    <p className="text-sm text-[#929292]">{release.credit}</p>

                    {(release.releaseInfo || release.label) && (
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#F2F0EA]/80 uppercase">
                        {release.releaseInfo
                          ? release.releaseInfo
                          : `LABEL: ${release.label}`}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#303030] pt-4">
                  <button
                    type="button"
                    onClick={() => setOpenTrackModal(release)}
                    className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#929292] uppercase transition-colors hover:text-[#F2F0EA]"
                  >
                    <Info className="h-3.5 w-3.5 text-[#C3B091]" />
                    <span>RELEASE SHEET</span>
                  </button>

                  <a
                    href={
                      release.streamingUrl ?? "https://youtube.com/c/KhakieeFunk"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 border border-[#303030] bg-[#0D0D0D] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#C3B091] uppercase transition-colors hover:border-[#C3B091]"
                  >
                    <span>{release.streamingUrl ? "LISTEN" : "YOUTUBE"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
