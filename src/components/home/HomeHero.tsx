"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, FileText, Mail, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { MagneticWrapper } from "./MagneticButton";
import { HeroVisualOrbit } from "./HeroVisualOrbit";

interface HomeHeroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function HomeHero({ onOpenContact, onOpenResume }: HomeHeroProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const parallaxX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-24 pb-8 sm:pt-28 lg:pt-28 lg:pb-6 overflow-hidden"
    >
      {/* Subtle Top-Right Diagonal Atmospheric Sweep */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[620px] h-[520px] bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.16),transparent_68%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 text-xs text-[#D1D5DB]"
            >
              <span className="w-2 h-2 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]" />
              <span>{portfolioData.personal.availability}</span>
            </motion.div>

            {/* Editorial Serif Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-[family-name:var(--font-editorial)] font-bold text-[44px] sm:text-[64px] lg:text-[74px] leading-[0.98] tracking-[-0.02em] text-[#F7F4ED]"
            >
              <span className="block">I Turn Ideas</span>
              <span className="block">
                Into{" "}
                <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                  Digital
                </span>
              </span>
              <span className="relative inline-block">
                Experiences.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 18"
                  className="w-full h-3.5 -mt-1 text-[#F97316]"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 11 Q 160 2 316 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Name & Designation */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="space-y-1.5"
            >
              <div className="text-xl sm:text-[26px] font-bold tracking-tight text-[#F7F4ED]">
                Vansh Kumar{" "}
                <span className="text-[#F59E0B]">Kesarwani</span>
              </div>
              <p className="text-xs sm:text-sm text-[#9CA3AF]">
                {portfolioData.personal.designationLine}
              </p>
            </motion.div>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:brightness-105 transition"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium bg-[#0C0F14] border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 transition cursor-pointer"
                >
                  <span>Let&apos;s Connect</span>
                  <Send className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </button>
              </MagneticWrapper>
            </motion.div>

            {/* Compact Social & Action Icons Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-3 pt-1"
            >
              <a
                href={portfolioData.personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="w-8 h-8 rounded-lg bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors"
              >
                <GithubIcon size={15} />
              </a>

              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="w-8 h-8 rounded-lg bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors"
              >
                <LinkedinIcon size={15} />
              </a>

              <a
                href={`mailto:${portfolioData.personal.contact.email}`}
                aria-label="Send email"
                title={portfolioData.personal.contact.email}
                className="w-8 h-8 rounded-lg bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                aria-label="View resume"
                title="Preview Resume"
                className="w-8 h-8 rounded-lg bg-[#0C0F14] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/50 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>

          {/* Right Hero Column: Portrait + 3D Orbital Rings + Floating Cube */}
          <div className="lg:col-span-6">
            <HeroVisualOrbit parallaxX={parallaxX} parallaxY={parallaxY} />
          </div>
        </div>
      </div>
    </section>
  );
}
