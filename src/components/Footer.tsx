import { ArrowUpRight } from "lucide-react";
import { artistProfile } from "@/data/artist";

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D] pt-14 pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b border-[#303030] pb-12 md:grid-cols-3">
          <div>
            <p className="font-display text-4xl text-[#F2F0EA]">KHAKIEE</p>
            <p className="mt-1 font-mono-tech text-xs tracking-[0.18em] text-[#C3B091]">
              KHAKIEE FUNK // PUNE &amp; MARATHI UNDERGROUND
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#929292]">
              Music Producer, Beatmaker, Composer, Mixing Engineer &amp;
              Mastering Engineer.
            </p>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 font-mono-tech text-xs text-[#929292]">
              {[
                { label: "01. HOME", href: "#home" },
                { label: "02. MUSIC", href: "#music" },
                { label: "03. CREDITS", href: "#credits" },
                { label: "04. ABOUT", href: "#about" },
                { label: "05. SERVICES", href: "#services" },
                { label: "06. CONTACT", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F2F0EA]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C3B091] uppercase">
              OFFICIAL IDENTITY
            </p>
            <div className="mt-4 space-y-2.5 font-mono-tech text-xs">
              <a
                href="https://www.instagram.com/_khakiee_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[#F2F0EA] transition-colors hover:border-[#C3B091]"
              >
                <span>Instagram: @_khakiee_</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C3B091]" />
              </a>
              <a
                href="https://youtube.com/c/KhakieeFunk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#303030] bg-[#171717] px-3.5 py-2.5 text-[#F2F0EA] transition-colors hover:border-[#C3B091]"
              >
                <span>YouTube: KhakieeFunk</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C3B091]" />
              </a>
              <p className="pt-1 text-[11px] text-[#929292]">
                Streaming: {artistProfile.name} on Spotify, Apple Music &amp;
                JioSaavn.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.18em] text-[#929292]">
          <span>KHAKIEE // OFFICIAL MUSIC PRODUCER PORTFOLIO</span>
          <span>RAW FREQUENCIES • खाकी</span>
        </div>
      </div>
    </footer>
  );
}
