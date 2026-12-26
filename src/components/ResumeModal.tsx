"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { portfolioData, ResumeTrack } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  selectedResumeId: ResumeTrack["id"];
  onSelectResumeId: (id: ResumeTrack["id"]) => void;
  onClose: () => void;
}

export function ResumeModal({
  isOpen,
  selectedResumeId,
  onSelectResumeId,
  onClose,
}: ResumeModalProps) {
  const [frameLoaded, setFrameLoaded] = useState(true);

  const activeResume =
    portfolioData.resumes.find((r) => r.id === selectedResumeId) ??
    portfolioData.resumes[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="w-full max-w-5xl h-[90dvh] flex flex-col rounded-3xl glass-surface bg-[#0C0F14]/95 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Action Rail */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#06070A]/90 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/30 shrink-0">
                  {activeResume.badge}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#F7F4ED] truncate">
                    {activeResume.nameLabel} — {activeResume.role}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeResume.file}
                  download={activeResume.downloadName}
                  className="btn-shimmer inline-flex items-center gap-1.5 min-h-[44px] px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] hover:brightness-105 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={activeResume.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-mono border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 transition cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3-Resume Track Switcher Bar */}
            <div
              role="tablist"
              aria-label="Select resume version"
              className="flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-[#06070A]/70 border-b border-white/[0.06] overflow-x-auto"
            >
              {portfolioData.resumes.map((track) => {
                const isActive = track.id === activeResume.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFrameLoaded(true);
                      onSelectResumeId(track.id);
                    }}
                    className={`relative inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#06070A] font-semibold"
                        : "text-[#D1D5DB] bg-[#0C0F14] border border-white/10 hover:border-[#F97316]/50"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="resumeModalTrackPill"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316] to-[#F59E0B]"
                      />
                    )}
                    <FileText className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">{track.role}</span>
                  </button>
                );
              })}
            </div>

            {/* Original PDF Preview Stage */}
            <div className="flex-1 bg-[#06070A] p-2 sm:p-4 overflow-hidden flex flex-col">
              {frameLoaded ? (
                <iframe
                  key={activeResume.file}
                  src={`${activeResume.file}#view=FitH`}
                  title={`${activeResume.nameLabel} ${activeResume.role} Resume PDF`}
                  onError={() => setFrameLoaded(false)}
                  className="w-full flex-1 rounded-2xl border border-white/10 bg-[#111419]"
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-6">
                  <p className="text-sm text-[#9CA3AF]">
                    Inline PDF preview is unavailable on this browser.
                  </p>
                  <a
                    href={activeResume.file}
                    download={activeResume.downloadName}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {activeResume.role} PDF</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
