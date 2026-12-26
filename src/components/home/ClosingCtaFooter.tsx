"use client";

import React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUp, Copy, Heart, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import {
  GithubIcon,
  GmailHoverIcon,
  LinkedinIcon,
} from "@/components/BrandIcons";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";
import { MagneticWrapper } from "./MagneticButton";

interface ClosingCtaFooterProps {
  onOpenContact: () => void;
  onCopy: (text: string, label: string) => void;
  calmMode: boolean;
}

export function ClosingCtaFooter({
  onOpenContact,
  onCopy,
  calmMode,
}: ClosingCtaFooterProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBg = useMotionTemplate`radial-gradient(520px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.16), transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <footer
      id="contact"
      className="relative pt-14 pb-10 sm:pt-20 sm:pb-12 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-0 w-[340px] sm:w-[560px] h-[200px] sm:h-[240px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(249,115,22,0.42),rgba(245,158,11,0.12)_55%,transparent_75%)] blur-2xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-8 perspective-1200">
        <motion.div
          initial={
            staticMode
              ? false
              : { opacity: 0, y: 28, rotateX: 8, scale: 0.97 }
          }
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={interactive ? handleMouseMove : undefined}
          style={{ transformOrigin: "center bottom" }}
          className="group relative rounded-3xl glass-surface px-5 py-8 sm:px-10 sm:py-11 overflow-hidden hover:border-[#F97316]/40 transition-colors"
        >
          {/* Floating 3D Orbital Accent Ring */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-24 -right-24 w-72 h-72 opacity-40"
            style={{ transform: "rotateX(65deg) rotateY(-20deg)" }}
          >
            <motion.div
              animate={staticMode ? undefined : { rotateZ: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="w-full h-full rounded-full border border-[#F97316]/50"
            />
          </div>
          {interactive && (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          )}

          <div className="relative z-10 grid lg:grid-cols-12 gap-7 sm:gap-8 items-center">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
                <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
                <span>Get In Touch</span>
              </div>
              <h2 className="font-[family-name:var(--font-editorial)] text-[clamp(1.625rem,3.6vw,2.125rem)] font-bold leading-tight text-[#F7F4ED]">
                Let&apos;s Build Something{" "}
                <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                  Impactful.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#9CA3AF]">
                Open to software engineering roles, internships, and technical collaborations.
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:justify-center">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="btn-shimmer group/cta inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-6 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 shadow-[0_8px_24px_rgba(249,115,22,0.28)] sm:shadow-[0_12px_32px_rgba(249,115,22,0.34)] hover:shadow-[0_16px_42px_rgba(249,115,22,0.48)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/cta:translate-x-1 transition-transform" />
                </button>
              </MagneticWrapper>
            </div>

            <div className="lg:col-span-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                  Connect With Me
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={portfolioData.personal.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="group w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#06070A]/85 border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:text-white hover:border-white/40 hover:bg-[#181717] active:scale-[0.96] transition-all"
                  >
                    <GithubIcon size={16} />
                  </a>
                  <a
                    href={portfolioData.personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="group w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#06070A]/85 border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:border-[#0A66C2]/70 hover:bg-[#0A66C2]/15 active:scale-[0.96] transition-all"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(portfolioData.personal.contact.email, "Email copied")
                    }
                    aria-label="Copy email address"
                    title={`Copy ${portfolioData.personal.contact.email}`}
                    className="group w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#06070A]/85 border border-white/10 flex items-center justify-center text-[#D1D5DB] hover:border-[#EA4335]/60 hover:bg-[#EA4335]/10 active:scale-[0.96] transition-all cursor-pointer"
                  >
                    <GmailHoverIcon size={16} />
                  </button>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="font-sans font-extrabold text-5xl sm:text-6xl leading-none tracking-tight text-transparent select-none"
                style={{ WebkitTextStroke: "1.2px rgba(247, 244, 237, 0.25)" }}
              >
                VK
                <span style={{ WebkitTextStroke: "1.2px rgba(249, 115, 22, 0.7)" }}>
                  .
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/[0.06] text-xs text-[#9CA3AF]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-center sm:text-left">
            <p>© 2026 {portfolioData.personal.name}. All rights reserved.</p>
            <button
              type="button"
              onClick={() =>
                onCopy(portfolioData.personal.contact.phone, "Phone copied")
              }
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#0C0F14]/80 border border-white/10 font-mono text-[11px] text-[#D1D5DB] hover:border-[#F59E0B]/50 hover:text-[#F59E0B] active:scale-[0.97] transition-all cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{portfolioData.personal.contact.phone}</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <p className="inline-flex items-center gap-1.5">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-[#EF4444] fill-[#EF4444]" />
              <span>using Next.js</span>
            </p>

            <a
              href="#hero"
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.96] transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
