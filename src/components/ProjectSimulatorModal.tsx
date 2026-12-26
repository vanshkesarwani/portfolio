"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Lock,
  Monitor,
  RefreshCw,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";

interface ProjectSimulatorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const DEVICES = [
  { id: "desktop", Icon: Monitor, label: "Desktop", width: "100%" },
  { id: "tablet", Icon: Tablet, label: "Tablet", width: "768px" },
  { id: "mobile", Icon: Smartphone, label: "Mobile", width: "390px" },
] as const;

export function ProjectSimulatorModal({
  project,
  onClose,
  onNotify,
}: ProjectSimulatorModalProps) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [frameKey, setFrameKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const liveUrl = project?.liveUrl ?? "";

  const handleCopy = async () => {
    if (!liveUrl) return;
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      onNotify("Live URL copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(liveUrl);
    }
  };

  const activeWidth =
    DEVICES.find((d) => d.id === device)?.width ?? "100%";

  return (
    <AnimatePresence>
      {project && project.liveUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} live preview`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="w-full max-w-6xl h-[90dvh] flex flex-col rounded-3xl glass-surface bg-[#0C0F14]/95 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[#06070A]/90 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F97316]" />
                </span>
                <span className="text-sm font-semibold text-[#F7F4ED] truncate">
                  {project.title}
                </span>
              </div>

              {/* Sliding Device Switcher */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-[#0C0F14] border border-white/10">
                {DEVICES.map(({ id, Icon, label }) => {
                  const isActive = device === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDevice(id)}
                      className={`relative inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-mono cursor-pointer transition-colors ${isActive
                          ? "text-[#06070A] font-semibold"
                          : "text-[#9CA3AF] hover:text-[#F7F4ED]"
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="simulatorDevicePill"
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316] to-[#F59E0B]"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5" />
                      <span className="relative z-10 hidden sm:inline">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFrameKey((k) => k + 1)}
                  aria-label="Reload preview"
                  className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 w-9 sm:w-auto sm:px-3 rounded-full text-xs font-mono border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.96] transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reload</span>
                </button>

                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 sm:px-4 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 active:scale-[0.97] transition"
                >
                  <span>Open</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close live preview"
                  className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.96] transition-all cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Address Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2 bg-[#06070A]/60 border-b border-white/[0.07] font-mono text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-[#9CA3AF] truncate">{liveUrl}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 min-h-[36px] px-2 text-[#9CA3AF] hover:text-[#F7F4ED] shrink-0 cursor-pointer transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Animated Responsive Viewport Stage */}
            <div className="flex-1 bg-[#06070A] p-3 sm:p-6 overflow-auto flex justify-center items-stretch">
              <motion.div
                layout
                animate={{ width: activeWidth }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                style={{ maxWidth: "100%" }}
                className={`h-full flex flex-col overflow-hidden bg-white shadow-[0_25px_70px_rgba(0,0,0,0.8)] border border-white/15 ${device === "mobile"
                    ? "rounded-[32px] ring-4 ring-[#12161E]"
                    : device === "tablet"
                      ? "rounded-[24px] ring-4 ring-[#12161E]"
                      : "rounded-xl"
                  }`}
              >
                {device !== "desktop" && (
                  <div className="h-5 bg-[#0C0F14] flex items-center justify-center shrink-0">
                    <span className="w-14 h-1 rounded-full bg-white/20" />
                  </div>
                )}
                <iframe
                  key={frameKey}
                  src={liveUrl}
                  title={`${project.title} live application`}
                  className="w-full flex-1 border-0"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
