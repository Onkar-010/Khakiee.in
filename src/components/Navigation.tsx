"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { artistProfile } from "@/data/artist";

const navItems = [
  { num: "01", label: "HOME", href: "#home", id: "home" },
  { num: "02", label: "MUSIC", href: "#music", id: "music" },
  { num: "03", label: "CREDITS", href: "#credits", id: "credits" },
  { num: "04", label: "ABOUT", href: "#about", id: "about" },
  { num: "05", label: "SERVICES", href: "#services", id: "services" },
  { num: "06", label: "CONTACT", href: "#contact", id: "contact" },
];

export function Navigation() {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#303030] bg-[#0D0D0D]/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#0D0D0D]/90 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="group flex items-center gap-3"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#303030] bg-[#171717] font-mono-tech text-[10px] tracking-widest text-[#C3B091] transition-colors group-hover:border-[#C3B091]">
              KH
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-wider text-[#F2F0EA]">
                KHAKIEE
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.22em] text-[#929292]">
                KHAKIEE FUNK // PUNE
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`group relative px-3 py-2 font-mono-tech text-[11px] tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#C3B091]"
                      : "text-[#929292] hover:text-[#F2F0EA]"
                  }`}
                >
                  <span className="mr-1.5 text-[10px] opacity-60">
                    {item.num}.
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute right-3 bottom-0.5 left-3 h-[1.5px] bg-[#C3B091]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Socials + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <a
                href="https://www.instagram.com/khaki_ee/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 border border-[#303030] px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#929292] transition-colors hover:border-[#C3B091] hover:text-[#C3B091]"
              >
                <span>IG</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://youtube.com/c/KhakieeFunk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 border border-[#303030] px-2.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#929292] transition-colors hover:border-[#C3B091] hover:text-[#C3B091]"
              >
                <span>YT</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-10 w-10 items-center justify-center border border-[#303030] bg-[#171717] text-[#F2F0EA] transition-colors hover:border-[#C3B091] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0D0D0D] px-6 pt-24 pb-28 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="flex items-baseline justify-between border-b border-[#303030] py-4"
                >
                  <span className="font-display text-4xl tracking-tight text-[#F2F0EA]">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs tracking-widest text-[#C3B091]">
                    {item.num}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#303030] pt-5">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#929292] uppercase">
                OFFICIAL CHANNELS
              </p>
              <div className="flex flex-wrap gap-3">
                {artistProfile.socials
                  .filter((s) => s.url)
                  .map((s) => (
                    <a
                      key={s.id}
                      href={s.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 border border-[#303030] bg-[#171717] px-3 py-2 font-mono-tech text-xs text-[#F2F0EA]"
                    >
                      <span>{s.label}: {s.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C3B091]" />
                    </a>
                  ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
