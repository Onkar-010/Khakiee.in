"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { useAudioPlayer } from "@/components/AudioContext";

export function ServicesSection() {
  const { setSelectedInquiryCategory } = useAudioPlayer();

  const handleServiceSelect = (category: string) => {
    setSelectedInquiryCategory(category);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="border-b border-[#303030] bg-[#171717] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="border-b border-[#303030] pb-8">
          <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C3B091] uppercase">
            SECTION 07 // STUDIO & PRODUCTION SERVICES
          </p>
          <h2 className="mt-2 max-w-4xl font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
            LET&apos;S CREATE SOMETHING THAT HITS DIFFERENT.
          </h2>
        </div>

        {/* 3 Services Columns */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {servicesData.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between border border-[#303030] bg-[#0D0D0D] p-6 transition-colors hover:border-[#C3B091] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#303030] pb-4">
                  <span className="font-mono-tech text-xs tracking-[0.22em] text-[#C3B091]">
                    SERVICE {service.number}
                  </span>
                  <span className="h-2 w-2 bg-[#4B5320] transition-colors group-hover:bg-[#C3B091]" />
                </div>

                <h3 className="mt-6 font-display text-3xl leading-[0.95] text-[#F2F0EA] sm:text-4xl">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#929292]">
                  {service.description}
                </p>

                <div className="mt-6 border-t border-[#303030] pt-5">
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
                    CAPABILITIES
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-3 font-mono-tech text-xs text-[#F2F0EA]/90"
                      >
                        <span className="h-[1px] w-3 bg-[#C3B091]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleServiceSelect(service.inquiryCategory)}
                className="mt-8 flex w-full items-center justify-between border border-[#303030] bg-[#171717] px-5 py-3.5 font-mono-tech text-xs tracking-[0.18em] text-[#F2F0EA] transition-colors group-hover:border-[#C3B091] group-hover:bg-[#C3B091] group-hover:text-[#0D0D0D]"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
