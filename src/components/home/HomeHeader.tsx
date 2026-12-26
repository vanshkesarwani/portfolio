"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Menu,
  Send,
  X,
} from "lucide-react";
import { portfolioData, ResumeTrack } from "@/data/portfolioData";
import {
  GithubIcon,
  GmailHoverIcon,
  LinkedinIcon,
} from "@/components/BrandIcons";

const NAV_ITEMS = [
  { id: "hero", index: "01", label: "Home", href: "#hero" },
  { id: "about", index: "02", label: "About", href: "#about" },
  { id: "skills", index: "03", label: "Skills", href: "#skills" },
  { id: "projects", index: "04", label: "Projects", href: "#projects" },
  { id: "experience", index: "05", label: "Experience", href: "#experience" },
  { id: "certifications", index: "06", label: "Certificates", href: "#certifications" },
];

interface HomeHeaderProps {
  onPreviewResume: (resumeId: ResumeTrack["id"]) => void;
  onOpenContact: () => void;
  onCopy: (text: string, label: string) => void;
}

export function HomeHeader({
  onPreviewResume,
  onOpenContact,
  onCopy,
}: HomeHeaderProps) {
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const resumeMenuRef = useRef<HTMLDivElement>(null);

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
    if (!mobileOpen && !resumeMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setResumeMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        resumeMenuOpen &&
        resumeMenuRef.current &&
        !resumeMenuRef.current.contains(e.target as Node)
      ) {
        setResumeMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, resumeMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#06070A]/88 backdrop-blur-xl border-b border-white/[0.06] py-2.5 sm:py-3"
            : "bg-gradient-to-b from-[#06070A]/80 to-transparent py-3 sm:py-5"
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
                  className={`relative px-3.5 xl:px-4 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap ${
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

          {/* Right Controls: Multi-Resume Picker + Side Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div ref={resumeMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setResumeMenuOpen((p) => !p);
                  setMobileOpen(false);
                }}
                aria-expanded={resumeMenuOpen}
                aria-haspopup="menu"
                aria-label="Download or preview resume"
                className="btn-shimmer group inline-flex items-center justify-center gap-1.5 sm:gap-2 h-9 sm:h-10 px-3 sm:px-4 rounded-full text-[11.5px] sm:text-xs font-semibold text-[#F7F4ED] glass-surface border border-white/15 hover:border-[#F97316]/60 hover:text-[#FBBF24] active:scale-[0.97] transition-all whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                <span>Resume</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#9CA3AF] transition-transform duration-200 shrink-0 ${
                    resumeMenuOpen ? "rotate-180 text-[#F97316]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {resumeMenuOpen && (
                  <>
                    {/* Subtle mobile backdrop for clean focus */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setResumeMenuOpen(false)}
                      className="sm:hidden fixed inset-0 top-[68px] bg-black/70 backdrop-blur-sm z-40"
                    />

                    {/* Fixed clean sheet on mobile, anchored popover on sm+ */}
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      role="menu"
                      aria-label="Choose a resume to download or preview"
                      className="fixed inset-x-3 top-[74px] max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain sm:overflow-visible sm:inset-auto sm:right-0 sm:top-full sm:mt-2.5 sm:w-[390px] rounded-2xl glass-surface bg-[#0C0F14]/98 border border-white/15 p-3.5 shadow-[0_24px_70px_rgba(0,0,0,0.85)] z-50 space-y-2.5"
                    >
                      <div className="flex items-center justify-between px-1.5 pb-2 border-b border-white/[0.08]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F59E0B]">
                          Choose Resume (3 PDFs)
                        </span>
                        <button
                          type="button"
                          onClick={() => setResumeMenuOpen(false)}
                          aria-label="Close resume menu"
                          className="sm:hidden w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <FileText className="hidden sm:block w-3.5 h-3.5 text-[#9CA3AF]" />
                      </div>

                      {portfolioData.resumes.map((item) => (
                        <div
                          key={item.id}
                          role="menuitem"
                          className="rounded-xl bg-[#06070A]/90 border border-white/[0.08] hover:border-[#F97316]/45 p-3 transition-colors space-y-2.5"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/30 shrink-0">
                                {item.badge}
                              </span>
                              <span className="text-xs sm:text-[13px] font-semibold text-[#F7F4ED] truncate">
                                {item.role}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#9CA3AF] mt-1 truncate">
                              {item.subtitle}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={item.file}
                              download={item.downloadName}
                              onClick={() => setResumeMenuOpen(false)}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 hover:brightness-105 active:scale-[0.97] transition"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => {
                                setResumeMenuOpen(false);
                                onPreviewResume(item.id);
                              }}
                              className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 rounded-full text-xs font-medium bg-[#0C0F14] border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:text-[#FBBF24] active:scale-[0.97] transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                              <span>View</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(true);
                setResumeMenuOpen(false);
              }}
              aria-label="Open navigation drawer"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/55 active:scale-[0.96] transition-all cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Sleek Right-Side Slide-Over Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex justify-end"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation drawer"
              className="w-[min(88vw,360px)] h-full bg-[#090B10]/98 border-l border-white/[0.1] shadow-2xl flex flex-col justify-between p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain"
            >
              {/* Top Drawer Header */}
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl font-extrabold tracking-tight text-[#F7F4ED]">
                      VK<span className="text-[#F97316]">.</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F97316]/12 border border-[#F97316]/30 font-mono text-[10px] uppercase tracking-wider text-[#FBBF24]">
                      Menu
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation drawer"
                    className="w-9 h-9 rounded-full border border-white/15 bg-[#0C0F14] flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.96] transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Live Availability Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0C0F14] border border-white/10 text-[11px] text-[#D1D5DB]">
                  <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                  <span>{portfolioData.personal.availability}</span>
                </div>

                {/* Numbered Vertical Nav Links */}
                <nav aria-label="Mobile sections" className="space-y-1.5">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 + idx * 0.03 }}
                        onClick={() => setMobileOpen(false)}
                        className={`min-h-[42px] px-3.5 py-2 rounded-xl flex items-center justify-between border transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-[#F97316]/18 to-[#F59E0B]/10 border-[#F97316]/50 text-[#F7F4ED]"
                            : "bg-[#0C0F14]/70 border-white/[0.07] text-[#D1D5DB] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`font-mono text-xs ${
                              isActive ? "text-[#F97316] font-bold" : "text-[#6B7280]"
                            }`}
                          >
                            {item.index}
                          </span>
                          <span className="text-sm font-semibold">{item.label}</span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 ${
                            isActive ? "text-[#F97316]" : "text-[#6B7280]"
                          }`}
                        />
                      </motion.a>
                    );
                  })}
                </nav>

                {/* Quick 3-Resume Downloads inside Drawer */}
                <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F59E0B]">
                    Quick Resume PDFs
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {portfolioData.resumes.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0C0F14] border border-white/[0.08]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            onPreviewResume(r.id);
                          }}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#F97316]/15 text-[#F97316]">
                              {r.badge}
                            </span>
                            <span className="text-xs font-medium text-[#F7F4ED] truncate">
                              {r.role}
                            </span>
                          </div>
                        </button>
                        <a
                          href={r.file}
                          download={r.downloadName}
                          aria-label={`Download ${r.role} PDF`}
                          className="w-9 h-9 rounded-lg bg-[#F97316]/15 border border-[#F97316]/35 flex items-center justify-center text-[#FBBF24] shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Footer CTA & Socials */}
              <div className="pt-5 mt-5 border-t border-white/[0.08] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact();
                  }}
                  className="btn-shimmer w-full h-10 inline-flex items-center justify-center gap-2 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 active:scale-[0.97] transition cursor-pointer"
                >
                  <span>Contact Me</span>
                  <Send className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-center gap-2.5">
                  <a
                    href={portfolioData.personal.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="group w-9 h-9 rounded-xl bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-white/40 hover:bg-[#181717] active:scale-[0.96] transition"
                  >
                    <GithubIcon size={16} />
                  </a>
                  <a
                    href={portfolioData.personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="group w-9 h-9 rounded-xl bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:border-[#0A66C2]/70 hover:bg-[#0A66C2]/15 active:scale-[0.96] transition"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onCopy(portfolioData.personal.contact.email, "Email copied");
                    }}
                    aria-label="Copy Email"
                    className="group w-9 h-9 rounded-xl bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:border-[#EA4335]/60 hover:bg-[#EA4335]/10 active:scale-[0.96] transition cursor-pointer"
                  >
                    <GmailHoverIcon size={16} />
                  </button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
