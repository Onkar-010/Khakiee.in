"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDown, Play, Disc3, Sliders } from "lucide-react";
import { artistProfile } from "@/data/artist";
import { featuredReleases } from "@/data/releases";
import { useAudioPlayer } from "@/components/AudioContext";

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const vinylRef = useRef<HTMLDivElement | null>(null);
  const { selectTrack } = useAudioPlayer();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-panel-reveal", {
        scale: 0.96,
        opacity: 0,
        duration: 1.0,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    const onMouseMove = (e: MouseEvent) => {
      if (!vinylRef.current || window.innerWidth < 1024) return;
      const xPct = (e.clientX / window.innerWidth - 0.5) * 18;
      const yPct = (e.clientY / window.innerHeight - 0.5) * 18;
      gsap.to(vinylRef.current, {
        x: xPct,
        y: yPct,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  const handleListenNow = () => {
    selectTrack(featuredReleases[0], true);
    const el = document.getElementById("music");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleExploreWork = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[#303030] bg-[#0D0D0D] pt-24 pb-10"
    >
      {/* Architectural Analog Grid & Subtle Khaki Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 32%, rgba(195, 176, 145, 0.09), transparent 46%), radial-gradient(circle at 20% 80%, rgba(75, 83, 32, 0.14), transparent 44%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, #303030 1px, transparent 1px), linear-gradient(to bottom, #303030 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* Top Studio Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-y border-[#303030] py-2.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#929292] uppercase">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#C3B091]" />
            <span>PUNE // MARATHI UNDERGROUND</span>
          </div>
          <div className="flex items-center gap-4">
            <span>खाकी // KHAKIEE FUNK</span>
            <span className="hidden sm:inline text-[#C3B091]">
              PRODUCER • COMPOSER • MIX & MASTER
            </span>
          </div>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 lg:px-10">
        {/* Left: Oversized Display & Positioning */}
        <div className="space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 border border-[#303030] bg-[#171717] px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
            <Sliders className="h-3 w-3" />
            <span>SONIC ARCHITECT // OFFICIAL PORTFOLIO</span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(4.4rem,13vw,11.5rem)] leading-[0.84] tracking-[-0.02em] text-[#F2F0EA]">
            {artistProfile.hero.headline}
          </h1>

          <div className="hero-stagger space-y-3 border-l-2 border-[#C3B091] pl-4 sm:pl-6">
            <p className="font-display text-2xl tracking-wide text-[#C3B091] sm:text-4xl">
              {artistProfile.hero.subheadline}
            </p>
            <p className="font-mono-tech text-xs tracking-[0.18em] text-[#F2F0EA]/90 uppercase sm:text-sm">
              {artistProfile.hero.supportingText}
            </p>
          </div>

          <p className="hero-stagger max-w-xl text-sm leading-relaxed text-[#929292] sm:text-base">
            {artistProfile.positioning}
          </p>

          {/* CTAs */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleListenNow}
              data-cursor="LISTEN"
              className="group flex items-center gap-3 border border-[#C3B091] bg-[#C3B091] px-6 py-3.5 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#0D0D0D] transition-all hover:bg-[#F2F0EA]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>LISTEN NOW</span>
            </button>

            <button
              type="button"
              onClick={handleExploreWork}
              data-cursor="ARCHIVE"
              className="flex items-center gap-3 border border-[#303030] bg-[#171717] px-6 py-3.5 font-mono-tech text-xs tracking-[0.2em] text-[#F2F0EA] transition-colors hover:border-[#C3B091] hover:text-[#C3B091]"
            >
              <span>EXPLORE WORK</span>
            </button>
          </div>
        </div>

        {/* Right: Analog Vinyl & Approved Artist Visual */}
        <div className="hero-panel-reveal relative flex flex-col items-center lg:items-end">
          <div
            ref={vinylRef}
            className="relative w-full max-w-[420px] border border-[#303030] bg-[#171717] p-4 sm:p-5"
          >
            {/* Visual Asset Frame */}
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#303030] bg-[#0D0D0D]">
              <Image
                src={artistProfile.hero.image.src}
                alt={artistProfile.hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top contrast-105"
              />

              {/* Subtle Top/Bottom Edge Scrims for Legible Studio Markings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/70 via-transparent to-[#0D0D0D]/85"
              />

              {/* Subtle Rotating Vinyl Accent */}
              <div className="animate-vinyl-slow pointer-events-none absolute -top-20 -right-20 opacity-20">
                <svg viewBox="0 0 300 300" className="h-72 w-72 text-[#C3B091]">
                  <circle cx="150" cy="150" r="144" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="150" cy="150" r="120" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="6 6" />
                  <circle cx="150" cy="150" r="95" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="150" cy="150" r="68" fill="none" stroke="#4B5320" strokeWidth="2" />
                  <circle cx="150" cy="150" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Studio Metadata Overlay */}
              <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#C3B091]">
                  <span>KHAKIEE // PUNE</span>
                  <Disc3 className="h-4 w-4" />
                </div>

                <div className="space-y-2.5">
                  {/* Subtle Animated Waveform Bars */}
                  <div
                    aria-hidden="true"
                    className="flex h-7 items-end gap-1 opacity-65"
                  >
                    {[38, 72, 54, 90, 44, 82, 60, 95, 42, 76, 52, 86, 48, 68, 88, 36].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          className="flex-1 bg-[#C3B091]"
                          style={{
                            height: `${h}%`,
                            animation: `eq-bar ${1.2 + (idx % 5) * 0.25}s ease-in-out infinite`,
                            animationDelay: `${idx * 0.08}s`,
                          }}
                        />
                      )
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#303030] pt-2.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#F2F0EA]/85">
                    <span>PUNE • MH-12</span>
                    <span className="text-[#C3B091]">KHAKIEE FUNK</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hardware Strip Below Portrait */}
            <div className="mt-3 grid grid-cols-3 border border-[#303030] bg-[#0D0D0D] text-center font-mono-tech text-[10px] tracking-[0.14em]">
              <div className="border-r border-[#303030] py-2 text-[#929292]">
                BOOM-BAP
              </div>
              <div className="border-r border-[#303030] py-2 text-[#C3B091]">
                MARATHI HH
              </div>
              <div className="py-2 text-[#929292]">BREAKBEATS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Roles Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div className="hero-stagger flex flex-wrap gap-2">
          {artistProfile.roles.map((role) => (
            <span
              key={role}
              className="border border-[#303030] bg-[#171717] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#929292] uppercase"
            >
              {role}
            </span>
          ))}
        </div>

        <a
          href="#music"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("music")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="hero-stagger flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] text-[#C3B091] uppercase transition-opacity hover:opacity-80"
        >
          <span>SCROLL TO FREQUENCIES</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
