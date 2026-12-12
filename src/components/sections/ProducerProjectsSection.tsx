"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Disc3, Play, Pause, ArrowUpRight } from "lucide-react";
import {
  spotlightProject,
  producerProjects,
  TrackRelease,
} from "@/data/releases";
import { ArtworkFrame } from "@/components/ArtworkFrame";
import { useAudioPlayer } from "@/components/AudioContext";

export function ProducerProjectsSection() {
  const [selectedId, setSelectedId] = useState<string>(producerProjects[0].id);
  const {
    currentTrack,
    isPlaying,
    selectTrack,
    togglePlay,
    setOpenTrackModal,
  } = useAudioPlayer();

  const activeArchiveItem =
    producerProjects.find((p) => p.id === selectedId) ?? producerProjects[0];

  const handlePlay = (track: TrackRelease) => {
    if (currentTrack.id === track.id) {
      togglePlay();
    } else {
      selectTrack(track, true);
    }
  };

  return (
    <section
      id="projects"
      className="border-b border-[#303030] bg-[#171717] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="border-b border-[#303030] pb-8">
          <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C3B091] uppercase">
            SECTION 03 // INDEPENDENT & UNDERGROUND ARCHIVE
          </p>
          <h2 className="mt-2 font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
            BEYOND THE MAINSTREAM.
          </h2>
        </div>

        {/* Spotlight EP: KAN AGAM EP. 2 (2021) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid gap-8 border border-[#303030] bg-[#0D0D0D] p-5 sm:p-8 lg:grid-cols-[320px_1fr]"
        >
          <div className="group">
            <ArtworkFrame
              artworkUrl={spotlightProject.artworkUrl}
              title={spotlightProject.title}
              artist="KHAKIEE // 2021"
              catalogCode={spotlightProject.catalogCode}
              tag="EP SPOTLIGHT"
              variant="spotlight"
              fit={spotlightProject.artworkFit}
            />
          </div>

          <div className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-[#C3B091] bg-[#C3B091]/10 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091]">
                  2021 RELEASE
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929292]">
                  INDEPENDENT UNDERGROUND EP
                </span>
              </div>

              <h3 className="mt-4 font-display text-4xl text-[#F2F0EA] sm:text-6xl">
                {spotlightProject.title}
              </h3>

              <p className="mt-3 max-w-2xl text-base text-[#929292]">
                {spotlightProject.credit}
              </p>

              {/* Featured Tracks inside EP */}
              <div className="mt-6 border-t border-[#303030] pt-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
                  FEATURED EP TRACKS
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {spotlightProject.featuredTracks?.map((trackName, i) => (
                    <div
                      key={trackName}
                      className="flex items-center justify-between border border-[#303030] bg-[#171717] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-xs text-[#C3B091]">
                          0{i + 1}
                        </span>
                        <span className="font-display text-xl tracking-wide text-[#F2F0EA]">
                          {trackName}
                        </span>
                      </div>
                      <Disc3 className="h-4 w-4 text-[#929292]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[#303030] pt-5">
              <button
                type="button"
                onClick={() => handlePlay(spotlightProject)}
                className="flex items-center gap-2 border border-[#C3B091] bg-[#C3B091] px-4 py-2.5 font-mono-tech text-xs font-medium tracking-[0.16em] text-[#0D0D0D] transition-colors hover:bg-[#F2F0EA]"
              >
                {currentTrack.id === spotlightProject.id && isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    <span>PAUSE DECK</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>LOAD EP TO DECK</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setOpenTrackModal(spotlightProject)}
                className="border border-[#303030] px-4 py-2.5 font-mono-tech text-xs tracking-[0.16em] text-[#F2F0EA] transition-colors hover:border-[#C3B091]"
              >
                EP DETAILS
              </button>
            </div>
          </div>
        </motion.div>

        {/* Editorial Album Archive Index Explorer (No card overwhelm) */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Interactive Track / Release Ledger */}
          <div className="border border-[#303030] bg-[#0D0D0D]">
            <div className="flex items-center justify-between border-b border-[#303030] px-5 py-3.5 font-mono-tech text-[10px] tracking-[0.2em] text-[#929292]">
              <span>UNDERGROUND ARCHIVE INDEX</span>
              <span>{producerProjects.length} RELEASES</span>
            </div>

            <div className="divide-y divide-[#303030]">
              {producerProjects.map((project, index) => {
                const isSelected = activeArchiveItem.id === project.id;
                const isTrackPlaying =
                  currentTrack.id === project.id && isPlaying;

                return (
                  <div
                    key={project.id}
                    onClick={() => setSelectedId(project.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(project.id);
                      }
                    }}
                    className={`flex cursor-pointer items-center justify-between gap-4 px-5 py-4 transition-colors ${
                      isSelected
                        ? "bg-[#171717] border-l-2 border-l-[#C3B091]"
                        : "hover:bg-[#171717]/60"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-[11px] text-[#C3B091]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h4 className="truncate font-display text-2xl text-[#F2F0EA] sm:text-3xl">
                          {project.title}
                        </h4>
                        {project.year && (
                          <span className="border border-[#303030] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#929292]">
                            {project.year}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 pl-7 font-mono-tech text-xs tracking-[0.1em] text-[#929292]">
                        {project.artist}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlay(project);
                        }}
                        aria-label={`Preview ${project.title}`}
                        className="flex h-9 w-9 items-center justify-center border border-[#303030] text-[#C3B091] transition-colors hover:border-[#C3B091] hover:bg-[#C3B091] hover:text-[#0D0D0D]"
                      >
                        {isTrackPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Archive Sleeve Preview */}
          <div className="group flex flex-col justify-between border border-[#303030] bg-[#0D0D0D] p-5 sm:p-6">
            <div>
              <ArtworkFrame
                artworkUrl={activeArchiveItem.artworkUrl}
                title={activeArchiveItem.title}
                artist={activeArchiveItem.artist}
                catalogCode={activeArchiveItem.catalogCode}
                tag={activeArchiveItem.tag}
                fit={activeArchiveItem.artworkFit}
              />

              <div className="mt-5 space-y-2">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091]">
                  SELECTED ARCHIVE RECORD // {activeArchiveItem.catalogCode}
                </p>
                <h4 className="font-display text-3xl text-[#F2F0EA]">
                  {activeArchiveItem.title}
                </h4>
                <p className="font-mono-tech text-xs tracking-[0.12em] text-[#C3B091]">
                  {activeArchiveItem.artist}
                </p>
                <p className="text-sm text-[#929292]">
                  {activeArchiveItem.credit}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#303030] pt-4">
              <button
                type="button"
                onClick={() => setOpenTrackModal(activeArchiveItem)}
                className="border border-[#303030] px-4 py-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#F2F0EA] transition-colors hover:border-[#C3B091]"
              >
                INSPECT CREDITS
              </button>
              <a
                href={
                  activeArchiveItem.streamingUrl ??
                  "https://youtube.com/c/KhakieeFunk"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 border border-[#C3B091]/40 bg-[#C3B091]/10 px-4 py-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#C3B091] transition-colors hover:border-[#C3B091]"
              >
                <span>YOUTUBE CHANNEL</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
