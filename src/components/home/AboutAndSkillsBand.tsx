"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Code2,
  Container,
  Cpu,
  Database,
  Infinity as InfinityIcon,
  Layers,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";
import { LiveVibeWidget } from "./LiveVibeWidget";

interface AboutAndSkillsBandProps {
  onKnowMore: () => void;
  calmMode: boolean;
}

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: "Frontend Craft",
    desc: "Tactile interfaces built for 60fps flow and sharp hierarchy.",
  },
  {
    icon: Cpu,
    title: "AI & Data",
    desc: "Semantic search, ML workflows, and high-signal analytics.",
  },
  {
    icon: Layers,
    title: "Modern Stack",
    desc: "Resilient full-stack architecture from DB schema to edge deploy.",
  },
];

function SkillIconGlyph({ id }: { id: string }) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#38BDF8]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <span className="font-sans font-bold text-lg text-[#F7F4ED] tracking-tighter">
          N
        </span>
      );
    case "react-native":
      return <Smartphone className="w-5 h-5 text-[#38BDF8]" />;
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path
            d="M12 3c-2.8 0-4.5 1.1-4.5 3.2V8h4.6v1H6.2C4.3 9 3 10.4 3 12.8c0 2.3 1.2 3.7 3.1 3.7h1.4v-2.1c0-1.9 1.5-3.4 3.5-3.4h4.5c1.5 0 2.5-1 2.5-2.4V6.2C18 4.1 15.8 3 12 3Zm-1.8 1.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#60A5FA"
          />
          <path
            d="M12 21c2.8 0 4.5-1.1 4.5-3.2V16h-4.6v-1h5.9c1.9 0 3.2-1.4 3.2-3.8 0-2.3-1.2-3.7-3.1-3.7h-1.4v2.1c0 1.9-1.5 3.4-3.5 3.4H8.5c-1.5 0-2.5 1-2.5 2.4v2.4C6 19.9 8.2 21 12 21Zm1.8-1.9a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FBBF24"
          />
        </svg>
      );
    case "ml":
      return <Brain className="w-5 h-5 text-[#C084FC]" />;
    case "analytics":
      return <BarChart3 className="w-5 h-5 text-[#F59E0B]" />;
    case "docker":
      return <Container className="w-5 h-5 text-[#38BDF8]" />;
    case "cicd":
      return <InfinityIcon className="w-5 h-5 text-[#38BDF8]" />;
    case "sql":
      return <Database className="w-5 h-5 text-[#F97316]" />;
    default:
      return null;
  }
}

function TiltBentoCard({
  children,
  className = "",
  delay = 0,
  interactive,
  staticMode,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  interactive: boolean;
  staticMode: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.14), transparent 70%)`;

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
      initial={staticMode ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={interactive ? handleMouseLeave : undefined}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`group relative rounded-3xl glass-surface overflow-hidden transition-colors duration-300 hover:border-[#F97316]/35 ${className}`}
    >
      {interactive && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      {children}
    </motion.div>
  );
}

export function AboutAndSkillsBand({
  onKnowMore,
  calmMode,
}: AboutAndSkillsBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 lg:py-28 overflow-x-clip"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[520px] sm:w-[780px] h-[360px] sm:h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.08),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-10 sm:space-y-14">
        {/* Top Editorial Chapter Header */}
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
              <span>01. About Me &amp; Craft</span>
            </div>
            <h2 className="font-[family-name:var(--font-editorial)] text-[clamp(1.75rem,4.5vw,2.875rem)] font-bold leading-[1.08] tracking-tight text-[#F7F4ED]">
              Engineering with{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Design Precision.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
            Zero fluff, clean architecture, and interfaces engineered to feel effortless.
          </p>
        </motion.div>

        {/* ROW 1: Tall 3D Portrait Showcase + Editorial Bio Bento */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch perspective-1200">
          {/* Left Column: 3D Monochrome Portrait Stage Card */}
          <TiltBentoCard
            interactive={interactive}
            staticMode={staticMode}
            className="lg:col-span-5 min-h-[380px] sm:min-h-[460px] flex flex-col items-center justify-center p-6 sm:p-8"
          >
            {/* Volumetric Breathing Glow */}
            <motion.div
              aria-hidden="true"
              animate={
                staticMode
                  ? undefined
                  : { scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.26),rgba(245,158,11,0.08)_50%,transparent_72%)] blur-2xl pointer-events-none"
            />

            {/* Background 3D Tilted Orbital Halo Rings */}
            <div
              aria-hidden="true"
              style={interactive ? { transform: "translateZ(-18px)" } : undefined}
              className="absolute inset-0 flex items-center justify-center pointer-events-none preserve-3d"
            >
              <div
                className="w-[250px] h-[250px] min-[390px]:w-[290px] min-[390px]:h-[290px] sm:w-[340px] sm:h-[340px] preserve-3d"
                style={{ transform: "rotateX(68deg) rotateY(-16deg)" }}
              >
                <motion.div
                  animate={staticMode ? undefined : { rotateZ: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="relative w-full h-full rounded-full border border-[#F97316]/55 shadow-[0_0_28px_rgba(249,115,22,0.28)]"
                >
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FDE68A] shadow-[0_0_14px_3px_rgba(249,115,22,0.9)]" />
                </motion.div>
              </div>

              <div
                className="absolute w-[220px] h-[220px] min-[390px]:w-[255px] min-[390px]:h-[255px] sm:w-[300px] sm:h-[300px] preserve-3d"
                style={{ transform: "rotateX(70deg) rotateY(18deg)" }}
              >
                <motion.div
                  animate={staticMode ? undefined : { rotateZ: -360 }}
                  transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full rounded-full border border-white/20"
                />
              </div>
            </div>

            {/* 3D Depth Stack: Centered Portrait + Motto Directly Below */}
            <motion.div
              initial={
                staticMode
                  ? false
                  : { opacity: 0, y: 24, rotateX: 14, rotateY: -10, scale: 0.94 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 130, damping: 20 }}
              className="relative z-10 flex flex-col items-center justify-center gap-3 sm:gap-4 preserve-3d"
            >
              {/* Centered Portrait Layer */}
              <motion.div
                whileHover={interactive ? { scale: 1.045, y: -6 } : undefined}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                style={interactive ? { transform: "translateZ(42px)" } : undefined}
                className="relative mx-auto w-[210px] min-[390px]:w-[245px] sm:w-[280px] aspect-square"
              >
                <Image
                  src="/images/vansh-about-hd.png"
                  alt="Vansh Kumar Kesarwani monochrome portrait"
                  fill
                  unoptimized
                  sizes="(max-width: 390px) 210px, (max-width: 1024px) 280px, 300px"
                  className="object-contain object-center drop-shadow-[0_24px_45px_rgba(0,0,0,0.88)]"
                />
              </motion.div>

              {/* Handwritten Motto Directly Under Portrait */}
              <motion.div
                initial={staticMode ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                style={interactive ? { transform: "translateZ(64px)" } : undefined}
                className="text-center pointer-events-none select-none pt-1"
              >
                <div className="font-[family-name:var(--font-script)] text-2xl sm:text-[32px] leading-tight text-[#F7F4ED] drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
                  Dream Big{" "}
                  <span className="text-[#F59E0B]">Code Bigger</span>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  className="w-36 sm:w-44 h-2.5 mx-auto mt-0.5 text-[#F97316]"
                >
                  <motion.path
                    d="M6 8 Q 90 1 174 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={staticMode ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
                  />
                </svg>
              </motion.div>
            </motion.div>
          </TiltBentoCard>

          {/* Right Column: Spacious Editorial Bio + Core Pillars + Live Vibe */}
          <TiltBentoCard
            delay={0.08}
            interactive={interactive}
            staticMode={staticMode}
            className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 sm:gap-7"
          >
            <div className="space-y-4 sm:space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F97316]/10 border border-[#F97316]/25 text-xs font-medium text-[#FBBF24]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                <span>Who I Am</span>
              </div>

              <h3 className="text-[clamp(1.375rem,3.5vw,2.125rem)] font-bold leading-[1.18] tracking-tight text-[#F7F4ED]">
                A Passionate Developer on a Journey to{" "}
                <span className="text-[#F97316]">Innovate.</span>
              </h3>

              <p className="text-sm sm:text-[15.5px] text-[#9CA3AF] leading-[1.78]">
                {portfolioData.personal.aboutCardBio}
              </p>
            </div>

            {/* Live Status & Vibe Widget */}
            <div className="relative z-10">
              <LiveVibeWidget />
            </div>

            {/* 3 Clean Focus Pillars */}
            <div className="grid sm:grid-cols-3 gap-2.5 sm:gap-3.5 relative z-10">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-[#06070A]/75 border border-white/[0.07] p-3.5 sm:p-4 flex sm:flex-col items-start gap-3 sm:gap-2 hover:border-[#F97316]/40 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#F97316]/10 border border-[#F97316]/25 flex items-center justify-center text-[#F97316] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#F7F4ED]">
                        {pillar.title}
                      </div>
                      <p className="text-[11.5px] text-[#9CA3AF] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.06] relative z-10">
              <button
                type="button"
                onClick={onKnowMore}
                className="btn-shimmer group inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-5 sm:px-6 rounded-full text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 shadow-[0_8px_22px_rgba(249,115,22,0.26)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>View Resume</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-[11px] sm:text-xs text-[#9CA3AF]">
                3 Role Resumes · PDF Preview
              </span>
            </div>
          </TiltBentoCard>
        </div>

        {/* ROW 2: Dedicated Skills Showcase Band */}
        <div
          id="skills"
          className="scroll-mt-24 sm:scroll-mt-28 rounded-3xl glass-surface p-5 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/[0.07] blur-3xl pointer-events-none"
          />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Skills Intro */}
            <motion.div
              initial={staticMode ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-4 space-y-4"
            >
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
                <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
                <span>Technical Arsenal</span>
              </div>

              <h3 className="font-[family-name:var(--font-editorial)] text-[clamp(1.5rem,3.5vw,2rem)] font-bold text-[#F7F4ED] leading-tight">
                My Core <span className="text-[#F97316]">Skills</span>
              </h3>

              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Battle-tested tools I reach for to ship fast web apps, mobile
                products, and practical AI pipelines.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {["Web & Mobile", "AI & Data", "DevOps & DB"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#06070A]/80 border border-white/10 text-[#D1D5DB]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right 3x3 Interactive 3D Skill Cards */}
            <div className="lg:col-span-8 grid grid-cols-3 gap-2.5 sm:gap-4 perspective-800">
              {portfolioData.homeSkills.map((skill, idx) => (
                <motion.div
                  key={skill.id}
                  initial={staticMode ? false : { opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={
                    interactive
                      ? {
                          y: -6,
                          rotateX: 6,
                          rotateY: -4,
                          transition: { duration: 0.2 },
                        }
                      : undefined
                  }
                  className="group relative rounded-2xl bg-[#06070A]/80 border border-white/[0.08] p-3 sm:p-5 flex flex-col items-center justify-center text-center gap-2 sm:gap-3 hover:border-[#F97316]/55 hover:bg-[#0C0F14] hover:shadow-[0_14px_32px_rgba(249,115,22,0.12)] transition-all"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0C0F14] border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:border-[#F97316]/50 transition-all duration-300">
                    <SkillIconGlyph id={skill.id} />
                  </div>
                  <span className="text-[11px] sm:text-[13px] leading-tight font-medium text-[#D1D5DB] group-hover:text-[#F7F4ED] transition-colors">
                    {skill.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
