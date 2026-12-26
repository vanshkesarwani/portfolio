"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface HeroVisualOrbitProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  interactive: boolean;
  calmMode: boolean;
}

export function HeroVisualOrbit({
  parallaxX,
  parallaxY,
  rotateX,
  rotateY,
  interactive,
  calmMode,
}: HeroVisualOrbitProps) {
  const prefersReduced = useReducedMotion();
  const staticMode = Boolean(prefersReduced) || calmMode;

  return (
    <div className="relative h-[325px] min-[390px]:h-[385px] sm:h-[500px] lg:h-[580px] flex items-end justify-center select-none perspective-1200 overflow-x-clip">
      {/* Large Outlined VK Watermark Behind Portrait (Deepest Layer) */}
      <motion.div
        aria-hidden="true"
        style={interactive ? { x: parallaxX, y: parallaxY } : undefined}
        className="absolute top-4 sm:top-6 right-1 sm:right-6 font-sans font-extrabold text-[96px] min-[390px]:text-[118px] sm:text-[175px] leading-none tracking-tighter text-transparent pointer-events-none opacity-25"
      >
        <span
          style={{
            WebkitTextStroke: "1.5px rgba(245, 158, 11, 0.34)",
          }}
        >
          VK
        </span>
      </motion.div>

      {/* Breathing Deep Orange & Amber Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          staticMode
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.85, 1, 0.85],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-4 top-10 bottom-6 rounded-full bg-[radial-gradient(circle_at_54%_52%,rgba(249,115,22,0.44),rgba(245,158,11,0.16)_46%,transparent_72%)] blur-2xl pointer-events-none"
      />

      {/* Interactive 3D Tilting Stage */}
      <motion.div
        style={
          interactive
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative w-full h-full flex items-end justify-center preserve-3d"
      >
        {/* Dual-Core 3D Holographic Glass Tesseract Cube */}
        <motion.div
          aria-hidden="true"
          animate={staticMode ? undefined : { y: [-8, 10, -8] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute top-10 left-4 lg:left-2 z-20 perspective-800 pointer-events-none"
          style={interactive ? { transform: "translateZ(68px)" } : undefined}
        >
          <div className="relative w-12 h-12 flex items-center justify-center preserve-3d">
            {/* Outer Glass Cube */}
            <motion.div
              animate={
                staticMode
                  ? undefined
                  : {
                      rotateX: [-22, 338],
                      rotateY: [32, 392],
                    }
              }
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="relative w-12 h-12 preserve-3d"
            >
              <div
                className="absolute inset-0 border border-white/45 bg-gradient-to-br from-white/20 via-transparent to-[#F97316]/35 backdrop-blur-[2px]"
                style={{ transform: "translateZ(24px)" }}
              />
              <div
                className="absolute inset-0 border border-[#F59E0B]/35 bg-[#F97316]/12"
                style={{ transform: "rotateY(180deg) translateZ(24px)" }}
              />
              <div
                className="absolute inset-0 border border-[#F97316]/55 bg-gradient-to-b from-[#FBBF24]/25 to-[#F97316]/40"
                style={{ transform: "rotateY(90deg) translateZ(24px)" }}
              />
              <div
                className="absolute inset-0 border border-white/25 bg-white/5"
                style={{ transform: "rotateY(-90deg) translateZ(24px)" }}
              />
              <div
                className="absolute inset-0 border border-white/50 bg-white/15"
                style={{ transform: "rotateX(90deg) translateZ(24px)" }}
              />
              <div
                className="absolute inset-0 border border-[#F97316]/45 bg-[#F97316]/25"
                style={{ transform: "rotateX(-90deg) translateZ(24px)" }}
              />
            </motion.div>

            {/* Inner Counter-Rotating Amber Energy Core */}
            <motion.div
              animate={
                staticMode
                  ? undefined
                  : {
                      rotateX: [45, -315],
                      rotateY: [-45, -405],
                    }
              }
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute w-4 h-4 preserve-3d"
            >
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#FDE68A] to-[#F97316] opacity-90 shadow-[0_0_12px_rgba(249,115,22,0.85)]"
                style={{ transform: "translateZ(8px)" }}
              />
              <div
                className="absolute inset-0 bg-[#F59E0B]/80"
                style={{ transform: "rotateY(180deg) translateZ(8px)" }}
              />
              <div
                className="absolute inset-0 bg-[#F97316]/85"
                style={{ transform: "rotateY(90deg) translateZ(8px)" }}
              />
              <div
                className="absolute inset-0 bg-[#FBBF24]/85"
                style={{ transform: "rotateY(-90deg) translateZ(8px)" }}
              />
              <div
                className="absolute inset-0 bg-[#FDE68A]/90"
                style={{ transform: "rotateX(90deg) translateZ(8px)" }}
              />
              <div
                className="absolute inset-0 bg-[#EA580C]/90"
                style={{ transform: "rotateX(-90deg) translateZ(8px)" }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* True 3D Nested Orbital Rings (Containment-safe across 320px to 4K) */}
        <motion.div
          aria-hidden="true"
          style={
            interactive
              ? {
                  x: parallaxX,
                  y: parallaxY,
                  transform: "translateZ(-20px)",
                }
              : undefined
          }
          className="absolute inset-0 flex items-center justify-center pointer-events-none preserve-3d"
        >
          {/* Plane 1: Primary Golden-Orange Diagonal Orbit */}
          <div
            className="absolute w-[250px] h-[250px] min-[390px]:w-[310px] min-[390px]:h-[310px] sm:w-[440px] sm:h-[440px] preserve-3d"
            style={{ transform: "rotateX(66deg) rotateY(-18deg)" }}
          >
            <motion.div
              animate={staticMode ? undefined : { rotateZ: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
              className="relative w-full h-full rounded-full"
              style={{
                border: "2px solid rgba(251, 146, 60, 0.72)",
                boxShadow:
                  "0 0 42px rgba(249, 115, 22, 0.42), inset 0 0 36px rgba(249, 115, 22, 0.2)",
              }}
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#FDE68A] shadow-[0_0_16px_4px_rgba(249,115,22,0.95)]" />
            </motion.div>
          </div>

          {/* Plane 2: Crisp Ice-White Secondary Orbit */}
          <div
            className="absolute w-[280px] h-[280px] min-[390px]:w-[345px] min-[390px]:h-[345px] sm:w-[490px] sm:h-[490px] preserve-3d"
            style={{ transform: "rotateX(72deg) rotateY(22deg)" }}
          >
            <motion.div
              animate={staticMode ? undefined : { rotateZ: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
              className="relative w-full h-full rounded-full"
              style={{
                border: "1.25px solid rgba(247, 244, 237, 0.24)",
              }}
            >
              <span className="absolute bottom-2 left-1/4 w-2 h-2 rounded-full bg-[#F7F4ED] shadow-[0_0_12px_2px_rgba(247,244,237,0.85)]" />
            </motion.div>
          </div>

          {/* Plane 3: Inner Dashed Telemetry Gyroscope Orbit */}
          <div
            className="absolute w-[200px] h-[200px] min-[390px]:w-[250px] min-[390px]:h-[250px] sm:w-[355px] sm:h-[355px] preserve-3d"
            style={{ transform: "rotateX(58deg) rotateY(10deg)" }}
          >
            <motion.div
              animate={staticMode ? undefined : { rotateZ: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="relative w-full h-full rounded-full"
              style={{
                border: "1.5px dashed rgba(245, 158, 11, 0.52)",
              }}
            >
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-[#F97316] shadow-[0_0_10px_2px_rgba(249,115,22,0.9)]" />
            </motion.div>
          </div>
        </motion.div>

        {/* Portrait of Vansh Kumar Kesarwani */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 32, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          whileHover={interactive ? { scale: 1.025, y: -5 } : undefined}
          style={interactive ? { transform: "translateZ(35px)" } : undefined}
          className="relative z-10 w-[235px] min-[390px]:w-[285px] sm:w-[350px] lg:w-[395px] h-[320px] min-[390px]:h-[380px] sm:h-[470px] lg:h-[525px] transition-transform duration-300"
        >
          <Image
            src="/images/vansh-hero-hd.png"
            alt="Vansh Kumar Kesarwani smiling portrait"
            fill
            priority
            unoptimized
            sizes="(max-width: 390px) 235px, (max-width: 640px) 285px, (max-width: 1024px) 350px, 395px"
            className="object-contain object-bottom drop-shadow-[0_24px_55px_rgba(0,0,0,0.9)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#06070A] via-[#06070A]/40 to-transparent pointer-events-none"
          />
        </motion.div>

        {/* Foreground Crossing Translucent Orange Light Streak */}
        <svg
          aria-hidden="true"
          viewBox="0 0 520 180"
          style={interactive ? { transform: "translateZ(55px)" } : undefined}
          className="hidden sm:block absolute bottom-20 left-0 right-0 w-full z-20 pointer-events-none opacity-90"
        >
          <defs>
            <linearGradient id="heroArcGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(249,115,22,0)" />
              <stop offset="35%" stopColor="rgba(251,146,60,0.6)" />
              <stop offset="70%" stopColor="rgba(251,191,36,0.95)" />
              <stop offset="100%" stopColor="rgba(249,115,22,0)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 18 115 Q 260 175 505 42"
            fill="none"
            stroke="url(#heroArcGrad)"
            strokeWidth="2.2"
            initial={staticMode ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        {/* Script Callout: Build Innovate Grow */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          style={interactive ? { transform: "translateZ(65px)" } : undefined}
          className="hidden sm:flex flex-col items-start absolute right-0 bottom-36 z-20 -rotate-6 pointer-events-none"
        >
          <span className="font-[family-name:var(--font-script)] text-2xl sm:text-[28px] leading-[0.95] text-[#F7F4ED]/90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Build
          </span>
          <span className="font-[family-name:var(--font-script)] text-2xl sm:text-[28px] leading-[0.95] text-[#F7F4ED]/90 ml-1 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Innovate
          </span>
          <span className="font-[family-name:var(--font-script)] text-2xl sm:text-[28px] leading-[0.95] text-[#F7F4ED]/90 ml-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            Grow
          </span>
          <svg viewBox="0 0 80 12" className="w-16 h-3 mt-0.5 text-[#F97316]">
            <motion.path
              d="M4 8 Q 40 2 76 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={staticMode ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.75, ease: "easeOut" }}
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Mobile Compact Motto Badge */}
      <div className="flex sm:hidden items-center gap-2 absolute bottom-2 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1 rounded-full glass-surface text-[11px] font-mono tracking-wide text-[#F7F4ED]/85 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
        <span>Build · Innovate · Grow</span>
      </div>

      {/* Bottom Right Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={staticMode ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="hidden sm:inline-flex items-center gap-2.5 min-h-[44px] absolute right-0 bottom-3 z-30 text-xs text-[#9CA3AF] hover:text-[#F7F4ED] transition-colors group"
      >
        <span className="w-10 h-10 rounded-full glass-surface flex items-center justify-center group-hover:border-[#F97316]/70 transition-colors">
          <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </span>
        <span className="tracking-wide">Scroll Down</span>
      </motion.a>
    </div>
  );
}
