"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { productionCredits, ProductionCredit } from "@/data/credits";

type EntityFilter = "ALL" | "Artist" | "Label / Platform" | "Collaborator";

export function CreditsSection() {
  const [filter, setFilter] = useState<EntityFilter>("ALL");

  const filteredCredits =
    filter === "ALL"
      ? productionCredits
      : productionCredits.filter((c) => c.entityType === filter);

  return (
    <section
      id="credits"
      className="border-b border-[#303030] bg-[#171717] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#303030] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#C3B091] uppercase">
              SECTION 05 // PRODUCTION CREDITS & COLLABORATIONS
            </p>
            <h2 className="mt-2 font-display text-5xl leading-[0.9] text-[#F2F0EA] sm:text-7xl">
              THE WORK SPEAKS.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["ALL", "Artist", "Label / Platform", "Collaborator"] as EntityFilter[]).map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilter(type)}
                  className={`border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    filter === type
                      ? "border-[#C3B091] bg-[#C3B091] text-[#0D0D0D]"
                      : "border-[#303030] bg-[#0D0D0D] text-[#929292] hover:border-[#C3B091]/60 hover:text-[#F2F0EA]"
                  }`}
                >
                  {type}
                </button>
              )
            )}
          </div>
        </div>

        {/* Explicit Credit Roles Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#303030] bg-[#0D0D0D] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[10px] tracking-[0.16em] text-[#929292]">
            <span className="text-[#C3B091]">EXPLICIT ROLES:</span>
            <span className="border border-[#303030] px-2 py-0.5 text-[#F2F0EA]">
              PRODUCED BY
            </span>
            <span className="border border-[#303030] px-2 py-0.5 text-[#F2F0EA]">
              COMPOSED BY
            </span>
            <span className="border border-[#303030] px-2 py-0.5 text-[#F2F0EA]">
              MIXED BY
            </span>
            <span className="border border-[#303030] px-2 py-0.5 text-[#F2F0EA]">
              MASTERED BY
            </span>
          </div>
          <p className="font-mono-tech text-[10px] tracking-[0.08em] text-[#929292]">
            Independent producer credits listed per release; no label or artist
            ownership implied.
          </p>
        </div>

        {/* Editorial Credits Ledger */}
        <div className="mt-8 grid border-t border-l border-[#303030] md:grid-cols-2">
          {filteredCredits.map((credit: ProductionCredit, idx) => (
            <motion.div
              key={credit.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2) }}
              className="flex flex-col justify-between border-r border-b border-[#303030] bg-[#0D0D0D] p-5 transition-colors hover:bg-[#141414] sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#929292] uppercase">
                      {credit.entityType}
                    </span>
                    <h3 className="mt-1 font-display text-3xl text-[#F2F0EA] sm:text-4xl">
                      {credit.entity}
                    </h3>
                  </div>

                  <span className="font-mono-tech text-[11px] text-[#C3B091]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Role Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {credit.roles.map((role) => (
                    <span
                      key={role}
                      className="border border-[#C3B091]/40 bg-[#C3B091]/10 px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#C3B091] uppercase"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                {/* Works */}
                <div className="mt-4 border-t border-[#303030]/80 pt-3">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#929292] uppercase">
                    CREDITED RELEASES
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F2F0EA]/90">
                    {credit.works.join(" · ")}
                  </p>
                </div>
              </div>

              <p className="mt-4 font-mono-tech text-[10px] tracking-[0.1em] text-[#929292]">
                {credit.relationshipNote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
