"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Activity, Play, Pause, Radio, Waves } from "lucide-react";
import { khakieeFunkTracks, TrackRelease } from "@/data/releases";
import { useAudioPlayer } from "@/components/AudioContext";

export function KhakieeFunkSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const {
    currentTrack,
    isPlaying,
    synthMode,
    setSynthMode,
    selectTrack,
    togglePlay,
    getFrequencyData,
  } = useAudioPlayer();

  // Real-time Web Audio API FFT + Rhythm Grid Canvas Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let phase = 0;
    const freqBuffer = new Uint8Array(64);

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Background rhythm grid
      ctx.strokeStyle = "rgba(48, 48, 48, 0.7)";
      ctx.lineWidth = 1;
      const cols = 16;
      const colW = width / cols;
      for (let i = 1; i < cols; i++) {
        ctx.beginPath();
        ctx.moveTo(i * colW, 0);
        ctx.lineTo(i * colW, height);
        ctx.stroke();
      }

      const hasLiveAudio = getFrequencyData(freqBuffer);
      const bars = 48;
      const barWidth = width / bars;

      for (let i = 0; i < bars; i++) {
        let amplitude = 0.14;
        if (hasLiveAudio) {
          const val = freqBuffer[i % freqBuffer.length] / 255;
          amplitude = Math.max(0.08, val);
        } else if (!prefersReducedMotion) {
          const wave = Math.sin(phase + i * 0.35) * 0.12 + 0.2;
          amplitude = isPlaying ? wave * 1.4 : wave;
        }

        const barH = amplitude * (height - 24);
        const x = i * barWidth + 2;
        const y = height - barH - 8;

        ctx.fillStyle =
          i % 4 === 0
            ? "#C3B091"
            : i % 2 === 0
              ? "rgba(195, 176, 145, 0.55)"
              : "rgba(75, 83, 32, 0.85)";
        ctx.fillRect(x, y, Math.max(2, barWidth - 4), barH);
      }

      // Overlay harmonic sine curve
      ctx.beginPath();
      ctx.strokeStyle = "#F2F0EA";
      ctx.lineWidth = 1.25;
      for (let x = 0; x <= width; x += 6) {
        const norm = x / width;
        const liveMod = hasLiveAudio
          ? (freqBuffer[Math.floor(norm * 32)] / 255) * 26
          : isPlaying
            ? 18
            : 7;
        const y =
          height * 0.35 +
          Math.sin(norm * Math.PI * 6 + phase * 1.6) * liveMod;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      if (!prefersReducedMotion) {
        phase += isPlaying ? 0.08 : 0.025;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [getFrequencyData, isPlaying]);

  const handleSelectFunk = (track: TrackRelease) => {
    if (currentTrack.id === track.id) {
      togglePlay();
    } else {
      selectTrack(track, true);
    }
  };

  const activeBpm =
    currentTrack.bpm ??
    (synthMode === "breakbeat" ? 115 : synthMode === "popping" ? 106 : 91);

  return (
    <section
      id="khakiee-funk"
      className="relative overflow-hidden border-b border-[#303030] bg-[#0D0D0D] py-20 sm:py-28"
    >
      {/* Olive & Geometric Rhythm Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 20%, rgba(75, 83, 32, 0.45), transparent 45%), radial-gradient(circle at 88% 75%, rgba(195, 176, 145, 0.16), transparent 40%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#303030] pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#4B5320] bg-[#4B5320]/25 px-3 py-1 font-mono-tech text-[10px] tracking-[0.22em] text-[#C3B091] uppercase">
              <Radio className="h-3.5 w-3.5" />
              <span>SECTION 04 // KHAKIEE FUNK — BREAKBEATS & DANCE</span>
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
              RHYTHM HAS NO BOUNDARIES.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#929292]">
            Instrumental funk, Indian popping beats, 115 BPM breakbeats, and
            live rhythm experiments engineered for cyphers, battles, and
            boundary-pushing movement.
          </p>
        </div>

        {/* Interactive Audio Visualization & BPM Console */}
        <div className="mt-10 border border-[#303030] bg-[#171717] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#303030] pb-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 border border-[#303030] bg-[#0D0D0D] px-3 py-2">
                <span
                  className={`h-2.5 w-2.5 ${
                    isPlaying ? "animate-ping bg-[#C3B091]" : "bg-[#4B5320]"
                  }`}
                />
                <span className="font-mono-tech text-xs tracking-[0.16em] text-[#F2F0EA]">
                  {activeBpm} BPM
                </span>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C3B091] uppercase">
                  INTERACTIVE RHYTHM MONITOR (WEB AUDIO API)
                </p>
                <p className="font-mono-tech text-[11px] text-[#929292]">
                  {isPlaying
                    ? `ACTIVE SIGNAL: ${currentTrack.title.toUpperCase()}`
                    : "CLICK TO TRIGGER PERMITTED SYNTHESIZED GROOVE MONITOR"}
                </p>
              </div>
            </div>

            {/* Groove Pattern Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "popping", label: "POPPING (106)" },
                  { id: "breakbeat", label: "BREAKBEAT (115)" },
                  { id: "boom-bap", label: "BOOM-BAP (91)" },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSynthMode(mode.id)}
                  className={`border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] transition-colors ${
                    synthMode === mode.id
                      ? "border-[#C3B091] bg-[#4B5320] text-[#F2F0EA]"
                      : "border-[#303030] bg-[#0D0D0D] text-[#929292] hover:border-[#C3B091]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}

              <button
                type="button"
                onClick={togglePlay}
                className="flex items-center gap-2 border border-[#C3B091] bg-[#C3B091] px-4 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0D0D0D] transition-colors hover:bg-[#F2F0EA]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    <span>STOP MONITOR</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>TRIGGER GROOVE</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Live Canvas Spectrum */}
          <div className="relative mt-4 h-36 w-full border border-[#303030] bg-[#0D0D0D] sm:h-44">
            <canvas
              ref={canvasRef}
              aria-label="Interactive audio frequency visualizer"
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute top-2 right-3 flex items-center gap-1.5 font-mono-tech text-[9px] tracking-[0.18em] text-[#929292]">
              <Waves className="h-3 w-3 text-[#C3B091]" />
              <span>REAL-TIME FFT SPECTRUM</span>
            </div>
          </div>
        </div>

        {/* 6 Khakiee Funk Works Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {khakieeFunkTracks.map((track, idx) => {
            const isActive = currentTrack.id === track.id;
            const isTrackPlaying = isActive && isPlaying;

            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`group flex flex-col justify-between border bg-[#171717] p-5 transition-colors ${
                  isActive
                    ? "border-[#C3B091]"
                    : "border-[#303030] hover:border-[#C3B091]/70"
                }`}
              >
                <div>
                  {/* Top Geometric Accent Header */}
                  <div className="flex items-center justify-between border-b border-[#303030] pb-3">
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091]">
                      {track.catalogCode}
                    </span>
                    <span className="border border-[#4B5320] bg-[#4B5320]/30 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.16em] text-[#F2F0EA]">
                      {track.tag}
                    </span>
                  </div>

                  {/* Abstract Geometric SVG Rhythm Emblem */}
                  <div className="my-5 flex items-center justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#303030] bg-[#0D0D0D]">
                      <Activity
                        className={`h-6 w-6 ${
                          isTrackPlaying
                            ? "animate-pulse text-[#C3B091]"
                            : "text-[#929292] group-hover:text-[#C3B091]"
                        }`}
                      />
                    </div>
                    <div className="flex h-10 flex-1 items-end gap-1 border-b border-[#303030] pb-1">
                      {[30, 65, 90, 45, 80, 55, 100, 40, 70, 85, 50, 60].map(
                        (h, barIdx) => (
                          <span
                            key={barIdx}
                            className={`flex-1 transition-colors ${
                              isTrackPlaying
                                ? "bg-[#C3B091]"
                                : "bg-[#303030] group-hover:bg-[#4B5320]"
                            }`}
                            style={{ height: `${h}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-3xl text-[#F2F0EA]">
                    {track.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-xs tracking-[0.14em] text-[#C3B091]">
                    {track.artist}
                  </p>
                  <p className="mt-2 text-sm text-[#929292]">
                    {track.releaseInfo}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#303030] pt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#929292]">
                    {track.bpm ? `${track.bpm} BPM` : "GROOVE ARCHIVE"}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSelectFunk(track)}
                    className="flex items-center gap-2 border border-[#303030] bg-[#0D0D0D] px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#C3B091] transition-colors hover:border-[#C3B091] hover:bg-[#C3B091] hover:text-[#0D0D0D]"
                  >
                    {isTrackPlaying ? (
                      <>
                        <Pause className="h-3 w-3 fill-current" />
                        <span>PAUSE</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current" />
                        <span>PREVIEW</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
