"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, GraduationCap, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function ExperienceAndBeyondBand() {
  const reduced = useReducedMotion();
  const { experienceTimeline, education } = portfolioData;

  return (
    <section id="experience" className="relative py-6 sm:py-8">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Panel: 03. My Experience (VastoraTech Connected Timeline) + Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 rounded-2xl bg-[#0C0F14]/95 border border-white/[0.08] p-6 sm:p-8 relative overflow-hidden"
          >
            {/* Bottom-Left Warm Orange Arc Glow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -left-16 w-64 h-44 rounded-full bg-[#F97316]/25 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 grid sm:grid-cols-12 gap-6 items-start">
              {/* Left Editorial Heading */}
              <div className="sm:col-span-5 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F59E0B]">
                  <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
                  <span>03. My Experience</span>
                </div>

                <h2 className="font-[family-name:var(--font-editorial)] font-bold text-2xl sm:text-[30px] leading-[1.12] text-[#F7F4ED]">
                  Building
                  <br />
                  Solutions at{" "}
                  <span className="text-[#F97316]">
                    {experienceTimeline.company}.
                  </span>
                </h2>
              </div>

              {/* Right Connected Timeline: VastoraTech (Full-time & Internship) + Education (MCA & BCA) */}
              <div className="sm:col-span-7 relative pl-6 border-l border-white/15 space-y-5">
                {/* Connected VastoraTech Employment Block */}
                <div className="relative space-y-3">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#F97316] ring-4 ring-[#0C0F14]"
                  />

                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#F7F4ED]">
                      {experienceTimeline.company}
                    </span>
                  </div>

                  {/* Two Distinct Connected Positions */}
                  <div className="space-y-2.5 pl-1 border-l border-[#F97316]/35 ml-1.5">
                    {experienceTimeline.positions.map((pos) => (
                      <div key={pos.title} className="pl-3 space-y-0.5">
                        <div className="text-xs sm:text-[13px] font-semibold text-[#F7F4ED]">
                          {pos.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#F59E0B]">
                          {pos.period}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education Block (MCA & BCA) */}
                <div className="relative space-y-2.5 pt-1">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-2.5 w-2.5 h-2.5 rounded-full bg-[#FBBF24] ring-4 ring-[#0C0F14]"
                  />

                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#F7F4ED]">
                      Education
                    </span>
                  </div>

                  <div className="space-y-2">
                    {education.map((edu) => (
                      <div key={edu.id} className="space-y-0.5">
                        <div className="text-xs sm:text-[13px] font-semibold text-[#F7F4ED]">
                          {edu.shortDegree}
                          {edu.specialization ? ` — ${edu.specialization}` : ""}
                        </div>
                        <div className="text-[11px] text-[#9CA3AF]">
                          {edu.institution} · {edu.period} ·{" "}
                          <span className="text-[#F7F4ED] font-medium">
                            CGPA: {edu.cgpa}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Panel: 04. Beyond the Code */}
          <motion.div
            id="beyond"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6 rounded-2xl bg-[#0C0F14]/95 border border-white/[0.08] p-6 sm:p-8 relative overflow-hidden flex items-center"
          >
            <div className="grid sm:grid-cols-12 gap-4 items-center w-full relative z-10">
              <div className="sm:col-span-7 space-y-3">
                <span className="text-xs font-medium text-[#F59E0B] block">
                  04. Beyond the Code
                </span>

                <h2 className="text-xl sm:text-2xl font-bold leading-snug text-[#F7F4ED]">
                  A Learner. A Creator.
                  <br />A Dreamer.
                </h2>

                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {portfolioData.personal.beyondBio}
                </p>

                <div className="pt-1 flex justify-end sm:justify-start">
                  <span className="font-[family-name:var(--font-script)] text-3xl text-[#FBBF24]/90 -rotate-6 inline-block">
                    Vansh
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5 relative h-44 sm:h-52 flex items-end justify-center">
                {/* Glowing Orange Arc Behind Upward Portrait */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 w-40 h-40 rounded-full border-r-2 border-t-2 border-[#F97316]/75 shadow-[0_0_24px_rgba(249,115,22,0.35)] pointer-events-none"
                />

                <motion.div
                  whileHover={reduced ? undefined : { scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-40 h-44 sm:w-44 sm:h-48"
                >
                  <Image
                    src="/images/vansh-beyond-hd.png"
                    alt="Vansh Kumar Kesarwani monochrome upward portrait"
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 160px, 176px"
                    className="object-contain object-bottom"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
