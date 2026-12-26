"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Copy, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import {
  GithubIcon,
  GmailHoverIcon,
  LinkedinIcon,
} from "@/components/BrandIcons";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";
import { MagneticWrapper } from "./MagneticButton";
import { HeroVisualOrbit } from "./HeroVisualOrbit";

interface HomeHeroProps {
  onOpenContact: () => void;
  onCopy: (text: string, label: string) => void;
  calmMode: boolean;
}

export function HomeHero({
  onOpenContact,
  onCopy,
  calmMode,
}: HomeHeroProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scrollTiltX = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const scrollDepthY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const parallaxX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-14, 14]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);

  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${spotX}% ${spotY}%, rgba(249, 115, 22, 0.11), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    mouseX.set(relX - 0.5);
    mouseY.set(relY - 0.5);
    spotX.set(relX * 100);
    spotY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={interactive ? handleMouseLeave : undefined}
      className="relative pt-24 pb-8 sm:pt-28 lg:pt-28 lg:pb-10 overflow-x-clip perspective-1200"
    >
      {/* Dynamic Cursor-Tracked Ambient Spotlight */}
      {interactive && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        />
      )}

      {/* Subtle Top-Right Diagonal Atmospheric Sweep */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[340px] sm:w-[640px] h-[420px] sm:h-[540px] bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.16),transparent_68%)] pointer-events-none"
      />

      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_25%,transparent_100%)] pointer-events-none"
      />

      <motion.div
        style={
          staticMode
            ? undefined
            : {
                rotateX: scrollTiltX,
                scale: scrollScale,
                y: scrollDepthY,
                transformOrigin: "center top",
              }
        }
        className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8"
      >
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Premium Glass Availability Pill */}
            <motion.div
              initial={staticMode ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-surface text-[11px] sm:text-xs text-[#E5E7EB]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F97316] shadow-[0_0_8px_#F97316]" />
              </span>
              <span className="tracking-wide">{portfolioData.personal.availability}</span>
            </motion.div>

            {/* Fluid Editorial Serif Headline (3D Perspective Stagger Unfold) */}
            <h1 className="font-[family-name:var(--font-editorial)] font-bold text-[clamp(2.25rem,9.4vw,4.625rem)] leading-[0.98] tracking-[-0.02em] text-[#F7F4ED] perspective-800">
              <motion.span
                initial={
                  staticMode
                    ? false
                    : { opacity: 0, y: 28, rotateX: 38 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="block origin-bottom"
              >
                I Turn Ideas
              </motion.span>
              <motion.span
                initial={
                  staticMode
                    ? false
                    : { opacity: 0, y: 28, rotateX: 38 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="block origin-bottom"
              >
                Into{" "}
                <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(249,115,22,0.22)]">
                  Digital
                </span>
              </motion.span>
              <motion.span
                initial={
                  staticMode
                    ? false
                    : { opacity: 0, y: 28, rotateX: 38 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative inline-block origin-bottom"
              >
                Experiences.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 18"
                  className="w-full h-3 sm:h-3.5 -mt-1 text-[#F97316]"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M4 11 Q 160 2 316 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    initial={staticMode ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </svg>
              </motion.span>
            </h1>

            {/* Name & Designation */}
            <motion.div
              initial={staticMode ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="space-y-1.5"
            >
              <div className="text-[clamp(1.25rem,4vw,1.625rem)] font-bold tracking-tight text-[#F7F4ED]">
                Vansh Kumar{" "}
                <span className="text-[#F59E0B]">Kesarwani</span>
              </div>
              <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-lg leading-relaxed">
                {portfolioData.personal.designationLine}
              </p>
            </motion.div>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={staticMode ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="btn-shimmer group inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-4 sm:px-6 rounded-full text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 shadow-[0_8px_24px_rgba(249,115,22,0.28)] sm:shadow-[0_12px_32px_rgba(249,115,22,0.34)] hover:shadow-[0_16px_40px_rgba(249,115,22,0.48)] hover:brightness-105 active:scale-[0.97] transition-all whitespace-nowrap"
                >
                  <span>Projects</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-4 sm:px-6 rounded-full text-xs sm:text-[13px] font-semibold glass-surface border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:bg-[#12161E]/90 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Me</span>
                  <Send className="w-3.5 h-3.5 text-[#F97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </button>
              </MagneticWrapper>
            </motion.div>

            {/* Touch-Safe Social & Quick Copy Row */}
            <motion.div
              initial={staticMode ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="flex flex-wrap items-center gap-2 pt-0.5"
            >
              <a
                href={portfolioData.personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="group w-9 h-9 sm:w-10 sm:h-10 rounded-xl glass-surface flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-white/40 hover:bg-[#181717] active:scale-[0.96] transition-all"
              >
                <GithubIcon size={16} />
              </a>

              <a
                href={portfolioData.personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="group w-9 h-9 sm:w-10 sm:h-10 rounded-xl glass-surface flex items-center justify-center text-[#9CA3AF] hover:border-[#0A66C2]/70 hover:bg-[#0A66C2]/15 active:scale-[0.96] transition-all"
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
                className="group inline-flex items-center gap-1.5 h-9 sm:h-10 px-3 sm:px-3.5 rounded-xl glass-surface text-[11.5px] sm:text-xs font-mono text-[#D1D5DB] hover:text-[#F7F4ED] hover:border-[#EA4335]/60 hover:bg-[#EA4335]/10 active:scale-[0.97] transition-all cursor-pointer"
              >
                <GmailHoverIcon size={15} className="text-[#F97316] shrink-0" />
                <span>Email</span>
                <Copy className="w-3 h-3 text-[#9CA3AF]" />
              </button>
            </motion.div>
          </div>

          {/* Right Hero Column: Portrait + True 3D Orbital Rings + Floating Cube */}
          <div className="lg:col-span-6">
            <HeroVisualOrbit
              parallaxX={parallaxX}
              parallaxY={parallaxY}
              rotateX={rotateX}
              rotateY={rotateY}
              interactive={interactive}
              calmMode={calmMode}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
