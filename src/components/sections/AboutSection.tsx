"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { artistProfile } from "@/data/artist";

export function AboutSection() {
  const { about, genres } = artistProfile;

  return (
    <section
      id="about"
      className="border-b border-[#303030] bg-[#0D0D0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="border-b border-[#303030] pb-8">
          <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C3B091] uppercase">
            SECTION 06 // ABOUT KHAKIEE
          </p>
          <h2 className="mt-2 max-w-4xl font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
            {about.heading}
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left: Portrait Asset Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#303030] bg-[#171717] p-6">
              {about.portrait.src ? (
                <Image
                  src={about.portrait.src}
                  alt={about.portrait.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full flex-col justify-between border border-dashed border-[#303030] bg-[#0D0D0D] p-5">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091]">
                    <span>PORTRAIT // BIO-01</span>
                    <span>खाकी</span>
                  </div>

                  <div className="my-auto text-center">
                    <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C3B091]">
                      {about.portrait.placeholderLabel}
                    </p>
                    <p className="mt-3 font-mono-tech text-xs leading-relaxed text-[#929292]">
                      Configure <code className="text-[#F2F0EA]">portrait.src</code>{" "}
                      in <code className="text-[#F2F0EA]">src/data/artist.ts</code>{" "}
                      once approved studio photography is supplied.
                    </p>
                  </div>

                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#929292]">
                    <span>PUNE UNDERGROUND</span>
                    <span>KHAKIEE FUNK</span>
                  </div>
                </div>
              )}
            </div>

            {/* Sonic Genres Box */}
            <div className="border border-[#303030] bg-[#171717] p-5">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
                CORE SONIC SPECTRUM
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="border border-[#303030] bg-[#0D0D0D] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] text-[#F2F0EA]"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Biography & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between space-y-8"
          >
            {/* Introductory Copy */}
            <div className="space-y-5 border-l-2 border-[#C3B091] pl-5 sm:pl-7">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-lg leading-relaxed text-[#F2F0EA] sm:text-xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Two-Column Philosophy & Influences */}
            <div className="grid gap-6 border-t border-[#303030] pt-8 sm:grid-cols-2">
              <div className="border border-[#303030] bg-[#171717] p-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
                  PRODUCTION PHILOSOPHY
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#929292]">
                  {about.philosophy.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C3B091]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#303030] bg-[#171717] p-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
                  MUSICAL INFLUENCES
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#929292]">
                  {about.influences.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#4B5320]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reserved Slots for Extended Bio & Verified Career Milestones */}
            <div className="grid gap-4 border-t border-[#303030] pt-6 sm:grid-cols-2">
              <div className="border border-dashed border-[#303030] bg-[#171717]/50 p-4">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C3B091] uppercase">
                  EXTENDED BIOGRAPHY [RESERVED]
                </p>
                <p className="mt-2 font-mono-tech text-xs leading-relaxed text-[#929292]">
                  {about.extendedBioPlaceholder}
                </p>
              </div>
              <div className="border border-dashed border-[#303030] bg-[#171717]/50 p-4">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C3B091] uppercase">
                  CAREER MILESTONES [RESERVED]
                </p>
                <p className="mt-2 font-mono-tech text-xs leading-relaxed text-[#929292]">
                  {about.milestonesPlaceholder}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
