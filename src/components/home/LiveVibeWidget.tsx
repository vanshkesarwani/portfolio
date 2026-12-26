"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, RefreshCw } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function LiveVibeWidget() {
  const [istTime, setIstTime] = useState<string>("");
  const [vibeIndex, setVibeIndex] = useState(0);

  const states = portfolioData.personal.vibeStates;
  const active = states[vibeIndex];

  useEffect(() => {
    const update = () => {
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }) + " IST"
      );
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl bg-[#06070A]/80 border border-white/[0.08] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {/* Live IST + Availability */}
      <div className="flex flex-wrap items-center gap-2.5 text-xs">
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
          Live
        </span>
        <span className="text-white/20">•</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D1D5DB]">
          <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>{istTime || "IST"}</span>
        </span>
      </div>

      {/* Interactive Status Cycler */}
      <button
        type="button"
        onClick={() => setVibeIndex((i) => (i + 1) % states.length)}
        aria-label="Cycle current building or learning status"
        className="group min-h-[38px] sm:min-h-[40px] px-3 py-1.5 rounded-xl bg-[#0C0F14] border border-white/10 hover:border-[#F97316]/55 active:scale-[0.98] flex items-center justify-between sm:justify-start gap-2.5 text-left transition-all cursor-pointer"
      >
        <div className="min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#F97316] mr-1.5">
            {active.label}:
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={active.value}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="text-xs font-medium text-[#F7F4ED] inline-block"
            >
              {active.value}
            </motion.span>
          </AnimatePresence>
        </div>
        <RefreshCw className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#F97316] group-hover:rotate-90 transition-all shrink-0" />
      </button>
    </div>
  );
}
