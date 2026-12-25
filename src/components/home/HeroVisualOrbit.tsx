"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface HeroVisualOrbitProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

export function HeroVisualOrbit({ parallaxX, parallaxY }: HeroVisualOrbitProps) {
  const reduced = useReducedMotion();

  return (
    <div className="relative h-[430px] sm:h-[520px] lg:h-[580px] flex items-end justify-center select-none">
      {/* Large Outlined VK Watermark Behind Portrait */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { x: parallaxX, y: parallaxY }}
        className="absolute top-6 right-2 sm:right-6 font-sans font-extrabold text-[120px] sm:text-[170px] leading-none tracking-tighter text-transparent pointer-events-none opacity-30"
      >
        <span
          style={{
            WebkitTextStroke: "1.5px rgba(245, 158, 11, 0.32)",
          }}
        >
          VK
        </span>
      </motion.div>

      {/* Deep Orange & Amber Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-12 bottom-6 rounded-full bg-[radial-gradient(circle_at_54%_52%,rgba(249,115,22,0.42),rgba(245,158,11,0.14)_46%,transparent_72%)] blur-2xl pointer-events-none"
      />

      {/* Floating 3D Glass Cube (Upper Left Near Rings) */}
      <motion.div
        aria-hidden="true"
        animate={
          reduced
            ? undefined
            : {
                y: [-6, 8, -6],
                rotateZ: [0, 8, 0],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute top-10 left-4 lg:left-2 z-20 perspective-800 pointer-events-none"
      >
        <div
          className="relative w-12 h-12 preserve-3d"
          style={{ transform: "rotateX(-24deg) rotateY(32deg)" }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 border border-white/40 bg-gradient-to-br from-white/15 via-transparent to-[#F97316]/30 backdrop-blur-[2px]"
            style={{ transform: "translateZ(24px)" }}
          />
          {/* Back */}
          <div
            className="absolute inset-0 border border-[#F59E0B]/30 bg-[#F97316]/10"
            style={{ transform: "rotateY(180deg) translateZ(24px)" }}
          />
          {/* Right */}
          <div
            className="absolute inset-0 border border-[#F97316]/50 bg-gradient-to-b from-[#FBBF24]/25 to-[#F97316]/35"
            style={{ transform: "rotateY(90deg) translateZ(24px)" }}
          />
          {/* Left */}
          <div
            className="absolute inset-0 border border-white/25 bg-white/5"
            style={{ transform: "rotateY(-90deg) translateZ(24px)" }}
          />
          {/* Top */}
          <div
            className="absolute inset-0 border border-white/45 bg-white/15"
            style={{ transform: "rotateX(90deg) translateZ(24px)" }}
          />
          {/* Bottom */}
          <div
            className="absolute inset-0 border border-[#F97316]/45 bg-[#F97316]/25"
            style={{ transform: "rotateX(-90deg) translateZ(24px)" }}
          />
        </div>
      </motion.div>

      {/* Layered 3D Orbital Rings Behind Portrait */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { x: parallaxX, y: parallaxY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        {/* Primary Glowing Golden-Orange Diagonal Orbital Ring */}
        <motion.div
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full"
          style={{
            border: "2px solid rgba(251, 146, 60, 0.72)",
            boxShadow:
              "0 0 42px rgba(249, 115, 22, 0.45), inset 0 0 36px rgba(249, 115, 22, 0.22)",
            transform: "rotateX(64deg) rotateY(-18deg)",
          }}
        />

        {/* Crisp Ice-White Secondary Orbital Ring */}
        <motion.div
          animate={reduced ? undefined : { rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          className="absolute w-[370px] h-[370px] sm:w-[490px] sm:h-[490px] rounded-full"
          style={{
            border: "1.25px solid rgba(247, 244, 237, 0.28)",
            transform: "rotateX(70deg) rotateY(22deg)",
          }}
        />

        {/* Inner Warm Amber Halo Ring */}
        <motion.div
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="absolute w-[270px] h-[270px] sm:w-[350px] sm:h-[350px] rounded-full"
          style={{
            border: "1.5px solid rgba(245, 158, 11, 0.45)",
            transform: "rotateX(58deg) rotateY(10deg)",
          }}
        />
      </motion.div>

      {/* Actual Smiling Portrait of Vansh Kumar Kesarwani */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        whileHover={reduced ? undefined : { scale: 1.02, y: -4 }}
        className="relative z-10 w-[290px] sm:w-[350px] lg:w-[390px] h-[390px] sm:h-[470px] lg:h-[520px] transition-transform duration-300"
      >
        <Image
          src="/images/vansh-hero-hd.png"
          alt="Vansh Kumar Kesarwani smiling portrait"
          fill
          priority
          unoptimized
          sizes="(max-width: 640px) 290px, (max-width: 1024px) 350px, 390px"
          className="object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
        />
      </motion.div>

      {/* Foreground Crossing Translucent Orange Light Streak */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 180"
        className="hidden sm:block absolute bottom-20 left-0 right-0 w-full z-20 pointer-events-none opacity-85"
      >
        <defs>
          <linearGradient id="heroArcGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(249,115,22,0)" />
            <stop offset="35%" stopColor="rgba(251,146,60,0.55)" />
            <stop offset="70%" stopColor="rgba(251,191,36,0.9)" />
            <stop offset="100%" stopColor="rgba(249,115,22,0)" />
          </linearGradient>
        </defs>
        <path
          d="M 18 115 Q 260 175 505 42"
          fill="none"
          stroke="url(#heroArcGrad)"
          strokeWidth="2"
        />
      </svg>

      {/* Script Callout: Build Innovate Grow */}
      <div className="hidden sm:flex flex-col items-start absolute right-0 bottom-36 z-20 -rotate-6 pointer-events-none">
        <span className="font-[family-name:var(--font-script)] text-2xl sm:text-[28px] leading-[0.95] text-[#F7F4ED]/90">
          Build
        </span>
        <span className="font-[family-name:var(--font-script)] text-2xl sm:text-[28px] leading-[0.95] text-[#F7F4ED]/90 ml-1">
          Innovate
        </span>
        <span className="font-[family-name:var(--font-script)] text-2xl sm:text-[28px] leading-[0.95] text-[#F7F4ED]/90 ml-2">
          Grow
        </span>
        <svg viewBox="0 0 80 12" className="w-16 h-3 mt-0.5 text-[#F97316]">
          <path
            d="M4 8 Q 40 2 76 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Bottom Right Scroll Down Indicator */}
      <a
        href="#about"
        className="hidden sm:inline-flex items-center gap-2.5 absolute right-0 bottom-4 z-20 text-xs text-[#9CA3AF] hover:text-[#F7F4ED] transition-colors group"
      >
        <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#F97316] transition-colors">
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </span>
        <span>Scroll Down</span>
      </a>
    </div>
  );
}
