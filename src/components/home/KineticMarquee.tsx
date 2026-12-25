"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";

interface KineticMarqueeProps {
  calmMode?: boolean;
}

export function KineticMarquee({ calmMode = false }: KineticMarqueeProps) {
  const items = portfolioData.personal.marqueeItems;

  return (
    <div
      aria-label="Core engineering focus highlights"
      className={`marquee-wrap relative w-full overflow-hidden border-y border-white/[0.07] bg-[#0C0F14]/55 py-3.5 sm:py-4 select-none ${
        calmMode ? "marquee-paused" : ""
      }`}
    >
      {/* Subtle Left & Right Edge Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#06070A] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#06070A] to-transparent z-10"
      />

      <div className="marquee-track">
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0"
          >
            {items.map((label, idx) => (
              <React.Fragment key={`${loopIndex}-${label}-${idx}`}>
                <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#E5E7EB] whitespace-nowrap">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs text-[#F97316] leading-none"
                >
                  ✦
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
