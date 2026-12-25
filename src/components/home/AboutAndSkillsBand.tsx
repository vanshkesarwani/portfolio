"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Container,
  Database,
  Infinity as InfinityIcon,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface AboutAndSkillsBandProps {
  onKnowMore: () => void;
}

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

export function AboutAndSkillsBand({ onKnowMore }: AboutAndSkillsBandProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-8 sm:py-10"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Monochrome Brush Portrait + Dream Big Code Bigger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3 relative min-h-[260px] sm:min-h-[300px] flex items-end justify-center overflow-hidden"
          >
            {/* Subtle orange arcs behind monochrome portrait */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
            >
              <path
                d="M 10 210 Q 130 165 265 185"
                fill="none"
                stroke="#F97316"
                strokeWidth="1.5"
              />
              <path
                d="M 15 245 Q 135 205 260 220"
                fill="none"
                stroke="rgba(251,146,60,0.45)"
                strokeWidth="1.2"
              />
            </svg>

            <motion.div
              whileHover={reduced ? undefined : { scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="relative w-[220px] sm:w-[245px] h-[250px] sm:h-[285px]"
            >
              <Image
                src="/images/vansh-about-hd.png"
                alt="Vansh Kumar Kesarwani monochrome portrait"
                fill
                unoptimized
                sizes="(max-width: 1024px) 245px, 260px"
                className="object-contain object-bottom"
              />
            </motion.div>

            {/* Handwritten Script Overlay */}
            <div className="absolute right-2 sm:right-3 bottom-7 z-10 -rotate-12 text-right pointer-events-none">
              <div className="font-[family-name:var(--font-script)] text-2xl leading-none text-[#F7F4ED]">
                Dream Big
              </div>
              <div className="font-[family-name:var(--font-script)] text-2xl leading-none text-[#F7F4ED] mt-0.5">
                Code Bigger
              </div>
            </div>
          </motion.div>

          {/* Center Column: 01. About Me Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 rounded-2xl bg-[#0C0F14]/90 border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#F97316]/[0.07] blur-3xl pointer-events-none"
            />

            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F59E0B]">
                <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
                <span>01. About Me</span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-bold leading-[1.2] tracking-tight text-[#F7F4ED]">
                A Passionate Developer
                <br />
                on a Journey to{" "}
                <span className="text-[#F97316]">Innovate.</span>
              </h2>

              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {portfolioData.personal.aboutCardBio}
              </p>
            </div>

            <div className="pt-6 relative z-10">
              <button
                type="button"
                onClick={onKnowMore}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-medium bg-[#06070A] border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                <span>Know More About Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: My Skills 3x3 Grid */}
          <motion.div
            id="skills"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-4 rounded-2xl bg-[#0C0F14]/90 border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F59E0B] mb-5">
              <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
              <span className="text-[#F7F4ED] text-sm font-semibold">My Skills</span>
            </div>

            <div className="grid grid-cols-3 gap-x-3 gap-y-4">
              {portfolioData.homeSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex flex-col items-center text-center gap-1.5 group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#07090D] border border-white/10 flex items-center justify-center shadow-inner group-hover:border-[#F97316]/55 group-hover:-translate-y-0.5 transition-all">
                    <SkillIconGlyph id={skill.id} />
                  </div>
                  <span className="text-[11px] font-medium text-[#D1D5DB] leading-tight group-hover:text-[#F7F4ED] transition-colors">
                    {skill.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
