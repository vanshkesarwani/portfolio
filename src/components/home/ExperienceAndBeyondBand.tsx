"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  Briefcase,
  Building2,
  Compass,
  GraduationCap,
  Sparkles,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";

const COMPANY_FULL_NAME = "Vastora Tech Pvt. Ltd.";
const BEYOND_TRAITS = [
  {
    icon: Terminal,
    label: "Architecture",
    value: "Readable, modular code",
  },
  {
    icon: Compass,
    label: "Growth",
    value: "Continuous engineering R&D",
  },
];

interface ExperienceAndBeyondBandProps {
  calmMode: boolean;
}

function TiltGlassPanel({
  children,
  className = "",
  delay = 0,
  id,
  interactive,
  staticMode,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  interactive: boolean;
  staticMode: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.14), transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    glareX.set(x * 100);
    glareY.set(y * 100);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      id={id}
      initial={
        staticMode
          ? false
          : { opacity: 0, y: 30, rotateX: 9, scale: 0.97 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={interactive ? handleMouseLeave : undefined}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : { transformOrigin: "center bottom" }
      }
      className={`group relative rounded-3xl glass-surface overflow-hidden transition-colors duration-300 hover:border-[#F97316]/40 ${className}`}
    >
      {interactive && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      {children}
    </motion.div>
  );
}

export function ExperienceAndBeyondBand({
  calmMode,
}: ExperienceAndBeyondBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  const { experienceTimeline, education } = portfolioData;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 lg:py-28 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[360px] sm:w-[540px] h-[340px] sm:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.08),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-10 sm:space-y-12">
        {/* Editorial Chapter Header */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.07] pb-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
              <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
              <span>03. Experience &amp; Education</span>
            </div>
            <h2 className="font-[family-name:var(--font-editorial)] font-bold text-[clamp(1.75rem,4.5vw,2.875rem)] leading-[1.08] tracking-tight text-[#F7F4ED]">
              Where Code Meets{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Real-World Impact.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
            Industry internship experience backed by focused CS and AI/ML education.
          </p>
        </motion.div>

        {/* Main 2-Column Interactive Grid */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-7 items-stretch perspective-1200">
          {/* Left Panel: Scroll-Linked Timeline (Vastora Tech Pvt. Ltd. + Education) */}
          <TiltGlassPanel
            interactive={interactive}
            staticMode={staticMode}
            className="lg:col-span-7 p-5 sm:p-8 lg:p-9 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-20 w-72 h-52 rounded-full bg-[#F97316]/15 blur-3xl pointer-events-none"
            />

            <div
              ref={timelineRef}
              className="relative z-20 pl-6 sm:pl-8 space-y-8"
            >
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
              />

              <motion.div
                aria-hidden="true"
                style={{ scaleY: staticMode ? 1 : lineScaleY }}
                className="absolute left-[7px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#F97316] via-[#FB923C] to-[#F59E0B] shadow-[0_0_12px_rgba(249,115,22,0.7)]"
              />

              {/* Block 1: Vastora Tech Pvt. Ltd. */}
              <div className="relative space-y-4">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-1 flex h-4 w-4 items-center justify-center"
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-50" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#F97316] ring-4 ring-[#0C0F14]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#F97316]/15 border border-[#F97316]/30 flex items-center justify-center text-[#F97316] shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#F7F4ED] tracking-tight">
                        {COMPANY_FULL_NAME}
                      </h3>
                      <span className="text-[11px] font-mono text-[#9CA3AF]">
                        {experienceTimeline.location}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#F97316]/12 border border-[#F97316]/30 text-[#FBBF24]">
                    Career Track
                  </span>
                </div>

                <div
                  className={
                    experienceTimeline.positions.length > 1
                      ? "grid sm:grid-cols-2 gap-3.5"
                      : "space-y-3"
                  }
                >
                  {experienceTimeline.positions.map((pos, idx) => (
                    <motion.div
                      key={pos.title}
                      initial={staticMode ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      whileHover={interactive ? { y: -4 } : undefined}
                      className="rounded-2xl bg-[#06070A]/80 border border-white/[0.08] hover:border-[#F97316]/50 p-4 sm:p-5 space-y-2.5 transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Briefcase className="w-4 h-4 text-[#F59E0B] shrink-0" />
                        <span className="font-mono text-[10.5px] text-[#F59E0B] bg-[#F59E0B]/10 px-2.5 py-0.5 rounded-md">
                          {pos.period}
                        </span>
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-[#F7F4ED] leading-snug">
                        {pos.title}
                      </div>
                      <p className="text-xs sm:text-[13px] text-[#D1D5DB]/85 leading-relaxed">
                        {pos.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {pos.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono bg-[#0C0F14] border border-white/10 text-[#D1D5DB]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Block 2: Education (MCA & BCA) */}
              <div className="relative space-y-4 pt-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[33px] top-3 flex h-4 w-4 items-center justify-center"
                >
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FBBF24] ring-4 ring-[#0C0F14]" />
                </span>

                <div className="inline-flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#F7F4ED] tracking-tight">
                      Education
                    </h3>
                    <span className="text-[11px] font-mono text-[#9CA3AF]">
                      Academic Credentials
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {education.map((edu, idx) => (
                    <motion.div
                      key={edu.id}
                      initial={staticMode ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                      whileHover={interactive ? { x: 4 } : undefined}
                      className="rounded-2xl bg-[#06070A]/80 border border-white/[0.08] hover:border-[#F59E0B]/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[#F7F4ED]">
                          {edu.shortDegree}
                          {edu.specialization ? (
                            <span className="text-[#9CA3AF] font-normal">
                              {" "}
                              — {edu.specialization}
                            </span>
                          ) : null}
                        </div>
                        <div className="text-xs text-[#9CA3AF]">
                          {edu.institution} ·{" "}
                          <span className="font-mono text-[11px]">
                            {edu.period}
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-[#0C0F14] border border-white/10 text-xs font-mono text-[#F7F4ED] shrink-0">
                        <Award className="w-3.5 h-3.5 text-[#F97316]" />
                        <span>CGPA: {edu.cgpa}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </TiltGlassPanel>

          {/* Right Panel: 04. Beyond the Code */}
          <TiltGlassPanel
            id="beyond"
            delay={0.1}
            interactive={interactive}
            staticMode={staticMode}
            className="lg:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5"
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#F59E0B]/12 blur-3xl pointer-events-none"
            />

            {/* Top Copy & Principles */}
            <div className="relative z-20 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
                  <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
                  <span>04. Beyond the Code</span>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#06070A]/80 border border-white/10 text-[#9CA3AF]">
                  Mindset
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-editorial)] text-[clamp(1.45rem,3.4vw,1.9rem)] font-bold leading-[1.15] text-[#F7F4ED]">
                A Learner. A Creator.
                <br />
                <span className="text-[#F97316]">A Dreamer.</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-[1.7]">
                {portfolioData.personal.beyondBio}
              </p>

              {/* Structured Engineering Principles */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {BEYOND_TRAITS.map((trait) => {
                  const Icon = trait.icon;
                  return (
                    <div
                      key={trait.label}
                      className="rounded-2xl bg-[#06070A]/75 border border-white/[0.07] p-3 space-y-1.5 hover:border-[#F97316]/35 transition-colors"
                    >
                      <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#F59E0B]">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{trait.label}</span>
                      </div>
                      <div className="text-[11.5px] sm:text-xs font-medium text-[#E5E7EB] leading-snug">
                        {trait.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Structured Signature & Portrait Showcase Frame */}
            <div className="relative z-20 rounded-2xl bg-[#06070A]/75 border border-white/[0.08] px-4 sm:px-5 pt-4 pb-0 overflow-hidden flex items-end justify-between gap-3 preserve-3d">
              {/* Left Signature Plaque */}
              <div
                style={interactive ? { transform: "translateZ(36px)" } : undefined}
                className="pb-4 space-y-1 shrink-0"
              >
                <span className="block text-[9.5px] font-mono uppercase tracking-[0.18em] text-[#9CA3AF]">
                  Signed
                </span>
                <motion.div
                  initial={staticMode ? false : { opacity: 0, scale: 0.92, y: 6 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={interactive ? { scale: 1.05 } : undefined}
                  className="relative w-[76px] min-[390px]:w-[86px] sm:w-[94px] aspect-[759/694] select-none"
                >
                  <Image
                    src="/images/vansh-signature.png"
                    alt="Handwritten signature of Vansh"
                    fill
                    unoptimized
                    sizes="(max-width: 390px) 76px, (max-width: 640px) 86px, 94px"
                    className="object-contain object-left-bottom drop-shadow-[0_4px_12px_rgba(249,115,22,0.3)]"
                  />
                </motion.div>
                <span className="block text-[10px] font-mono text-[#D1D5DB]/75 pt-0.5">
                  Vansh K. Kesarwani
                </span>
              </div>

              {/* Right 3D Portrait & Precessing Halo */}
              <div className="relative w-32 min-[390px]:w-36 sm:w-44 h-36 min-[390px]:h-40 sm:h-44 flex items-end justify-center shrink-0 perspective-800 preserve-3d">
                {/* 3D Precessing Gyroscope Ring behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute right-1 bottom-1 w-28 min-[390px]:w-32 sm:w-36 h-28 min-[390px]:h-32 sm:h-36 preserve-3d pointer-events-none"
                  style={{ transform: "rotateX(58deg) rotateY(-18deg) translateZ(-14px)" }}
                >
                  <motion.div
                    animate={staticMode ? undefined : { rotateZ: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    className="relative w-full h-full rounded-full border-2 border-[#F97316]/75 shadow-[0_0_24px_rgba(249,115,22,0.32)]"
                  >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FDE68A] shadow-[0_0_10px_2px_rgba(249,115,22,0.9)]" />
                  </motion.div>
                </div>

                {/* Secondary Outer Counter-Orbit */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 w-32 min-[390px]:w-36 sm:w-40 h-32 min-[390px]:h-36 sm:h-40 preserve-3d pointer-events-none"
                  style={{ transform: "rotateX(68deg) rotateY(18deg) translateZ(-24px)" }}
                >
                  <motion.div
                    animate={staticMode ? undefined : { rotateZ: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="w-full h-full rounded-full border border-white/15"
                  />
                </div>

                <motion.div
                  whileHover={interactive ? { scale: 1.05, y: -4 } : undefined}
                  transition={{ type: "spring", stiffness: 240, damping: 20 }}
                  style={interactive ? { transform: "translateZ(30px)" } : undefined}
                  className="relative w-32 min-[390px]:w-36 sm:w-44 h-36 min-[390px]:h-40 sm:h-44 z-10"
                >
                  <Image
                    src="/images/vansh-beyond-hd.png"
                    alt="Vansh Kumar Kesarwani monochrome upward portrait"
                    fill
                    unoptimized
                    sizes="(max-width: 390px) 128px, (max-width: 640px) 144px, 176px"
                    className="object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#06070A] to-transparent pointer-events-none"
                  />
                </motion.div>
              </div>
            </div>
          </TiltGlassPanel>
        </div>
      </div>
    </section>
  );
}
