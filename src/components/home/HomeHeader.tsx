"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Command, Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

interface HomeHeaderProps {
  onOpenCommandPalette: () => void;
}

export function HomeHeader({ onOpenCommandPalette }: HomeHeaderProps) {
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 140) {
        setActiveId("hero");
        return;
      }
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        if (item.id === "hero") continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 240) {
          setActiveId(item.id);
          return;
        }
      }
      setActiveId("hero");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#06070A]/85 backdrop-blur-xl border-b border-white/[0.06] py-2.5 sm:py-3"
          : "bg-transparent py-3.5 sm:py-5"
      }`}
    >
      {/* Smooth Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] opacity-85"
      />

      <div className="max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo VK. */}
        <a
          href="#hero"
          className="group inline-flex items-center min-h-[44px] px-1 text-xl sm:text-2xl font-extrabold tracking-tight text-[#F7F4ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded shrink-0"
        >
          <span>VK</span>
          <span className="text-[#F97316] group-hover:scale-125 transition-transform inline-block">
            .
          </span>
        </a>

        {/* Desktop Floating Glass Pill Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full glass-surface"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#F7F4ED]"
                    : "text-[#9CA3AF] hover:text-[#F7F4ED]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316]/20 to-[#F59E0B]/15 border border-[#F97316]/45 shadow-[0_0_20px_rgba(249,115,22,0.18)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: ⌘K Trigger, Download Resume, Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title="Quick Actions (⌘K / Ctrl+K)"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 rounded-full text-xs font-mono text-[#D1D5DB] glass-surface hover:border-[#F97316]/60 hover:text-[#FBBF24] transition-all cursor-pointer"
          >
            <Command className="w-3.5 h-3.5 text-[#F97316]" />
            <span className="hidden sm:inline">K</span>
          </button>

          <a
            href={portfolioData.personal.contact.resumePdf}
            download="Vansh_Kumar_Kesarwani_Resume.pdf"
            className="btn-shimmer group inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 sm:px-4 rounded-full text-xs font-medium text-[#F7F4ED] glass-surface hover:border-[#F97316]/60 hover:text-[#FBBF24] transition-all whitespace-nowrap"
          >
            <span className="min-[390px]:hidden">Resume</span>
            <span className="hidden min-[390px]:inline">Download Resume</span>
            <Download className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#F97316] group-hover:translate-y-0.5 transition-all shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full glass-surface text-[#F7F4ED] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-2.5 mx-4 sm:mx-8 rounded-2xl glass-surface p-4 shadow-2xl"
          >
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center text-sm font-medium border transition-colors ${
                    activeId === item.id
                      ? "bg-[#F97316]/15 border-[#F97316]/50 text-[#FBBF24]"
                      : "bg-[#06070A]/70 border-white/10 text-[#F7F4ED]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
