"use client";

import React from "react";
import { ArrowRight, FileText, Heart, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { MagneticWrapper } from "./MagneticButton";

interface ClosingCtaFooterProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function ClosingCtaFooter({
  onOpenContact,
  onOpenResume,
}: ClosingCtaFooterProps) {
  return (
    <footer id="contact" className="relative pt-6 pb-8 overflow-hidden">
      {/* Bottom Orange Ambient Light Wave */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-0 w-[520px] h-[220px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(249,115,22,0.45),rgba(245,158,11,0.12)_55%,transparent_75%)] blur-2xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8 space-y-6">
        {/* Closing CTA Band */}
        <div className="rounded-2xl bg-[#0C0F14]/95 border border-white/[0.08] px-6 py-7 sm:px-8 sm:py-8 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-[#F7F4ED]">
                Let&apos;s Build Something Extraordinary Together.
              </h2>
              <p className="text-xs sm:text-sm text-[#9CA3AF]">
                Have an idea? Let&apos;s turn it into reality.
              </p>
            </div>

            {/* Center Magnetic Orange CTA */}
            <div className="lg:col-span-3 flex lg:justify-center">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] shadow-[0_10px_28px_rgba(249,115,22,0.28)] hover:brightness-105 transition cursor-pointer"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </MagneticWrapper>
            </div>

            {/* Right Socials + Outlined VK. Watermark */}
            <div className="lg:col-span-4 flex items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="text-[11px] font-medium text-[#9CA3AF]">
                  Connect With Me
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={portfolioData.personal.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-lg bg-[#06070A] border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors"
                  >
                    <GithubIcon size={14} />
                  </a>
                  <a
                    href={portfolioData.personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-lg bg-[#06070A] border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors"
                  >
                    <LinkedinIcon size={14} />
                  </a>
                  <a
                    href={`mailto:${portfolioData.personal.contact.email}`}
                    aria-label="Email"
                    className="w-8 h-8 rounded-lg bg-[#06070A] border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    aria-label="Preview Resume"
                    className="w-8 h-8 rounded-lg bg-[#06070A] border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Outlined VK. Watermark */}
              <div
                aria-hidden="true"
                className="font-sans font-extrabold text-5xl sm:text-6xl leading-none tracking-tight text-transparent select-none"
                style={{ WebkitTextStroke: "1.2px rgba(247, 244, 237, 0.25)" }}
              >
                VK<span style={{ WebkitTextStroke: "1.2px rgba(249, 115, 22, 0.65)" }}>.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-[11px] text-[#9CA3AF]">
          <p>© 2026 {portfolioData.personal.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-[#EF4444] fill-[#EF4444]" />
            <span>using Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
