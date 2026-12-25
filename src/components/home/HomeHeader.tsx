"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function HomeHeader() {
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 140) {
        setActiveId("hero");
        return;
      }
      const probe = window.scrollY + 240;
      for (const item of NAV_ITEMS) {
        if (item.id === "hero") continue;
        const el = document.getElementById(item.id);
        if (el && probe >= el.offsetTop && probe < el.offsetTop + el.offsetHeight) {
          setActiveId(item.id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#06070A]/85 backdrop-blur-xl border-b border-white/[0.06] py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo VK. */}
        <a
          href="#hero"
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#F7F4ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded"
        >
          VK<span className="text-[#F97316]">.</span>
        </a>

        {/* Center Compact Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1.5 text-[13px] font-medium transition-colors ${
                  isActive ? "text-[#F7F4ED]" : "text-[#9CA3AF] hover:text-[#F7F4ED]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Download Resume Button + Mobile Menu */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioData.personal.contact.resumePdf}
            download="Vansh_Kumar_Kesarwani_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#F7F4ED] bg-[#0C0F14]/90 border border-white/15 hover:border-[#F97316]/60 hover:text-[#FBBF24] transition-colors"
          >
            <span>Download Resume</span>
            <Download className="w-3.5 h-3.5 text-[#9CA3AF]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0C0F14] border border-white/15 text-[#F7F4ED] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-5 rounded-2xl bg-[#0C0F14]/95 backdrop-blur-xl border border-white/12 p-4 shadow-2xl">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                  activeId === item.id
                    ? "bg-[#F97316]/15 border-[#F97316]/50 text-[#FBBF24]"
                    : "bg-[#06070A]/70 border-white/10 text-[#F7F4ED]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
