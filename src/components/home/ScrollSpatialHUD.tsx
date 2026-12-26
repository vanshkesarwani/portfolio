"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const WAYPOINTS = [
  { id: "hero", code: "00", label: "Intro" },
  { id: "about", code: "01", label: "About" },
  { id: "skills", code: "02", label: "Skills" },
  { id: "projects", code: "03", label: "Projects" },
  { id: "experience", code: "04", label: "Experience" },
  { id: "certifications", code: "05", label: "Certificates" },
];

export function ScrollSpatialHUD({ calmMode }: { calmMode: boolean }) {
  const prefersReduced = useReducedMotion();
  const staticMode = Boolean(prefersReduced) || calmMode;
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const barScaleX = staticMode ? scrollYProgress : smoothProgress;
  const dotLeft = useTransform(barScaleX, [0, 1], ["0%", "100%"]);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    for (const wp of WAYPOINTS) {
      const el = document.getElementById(wp.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top Precision Kinetic Scroll Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-50 h-[2px] bg-white/[0.04] pointer-events-none"
      >
        <motion.div
          style={{ scaleX: barScaleX }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] shadow-[0_0_12px_rgba(249,115,22,0.8)]"
        />
        {!staticMode && (
          <motion.span
            style={{ left: dotLeft }}
            className="hidden sm:block absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FDE68A] shadow-[0_0_14px_3px_rgba(249,115,22,0.95)]"
          />
        )}
      </div>

      {/* Desktop Right-Edge Spatial Depth Compass */}
      <aside
        aria-label="Section depth navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 pointer-events-auto"
      >
        {WAYPOINTS.map((wp) => {
          const isActive = activeId === wp.id;
          return (
            <a
              key={wp.id}
              href={`#${wp.id}`}
              aria-label={`Jump to ${wp.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-wider transition-all duration-200 ${
                  isActive
                    ? "opacity-100 translate-x-0 text-[#FBBF24]"
                    : "opacity-0 translate-x-2 text-[#9CA3AF] group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {wp.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 h-1.5 bg-gradient-to-r from-[#F97316] to-[#F59E0B] shadow-[0_0_10px_rgba(249,115,22,0.8)]"
                    : "w-2 h-1.5 bg-white/20 group-hover:w-4 group-hover:bg-white/50"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
