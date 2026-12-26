"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Copy,
  Download,
  FileText,
  Mail,
  Phone,
  Search,
  Sparkles,
  VolumeX,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface CommandAction {
  id: string;
  group: "Navigate" | "Actions" | "Projects" | "Vibe";
  label: string;
  hint: string;
  keywords: string;
  Icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onCopy: (text: string, label: string) => void;
  calmMode: boolean;
  onToggleCalmMode: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenResume,
  onOpenContact,
  onCopy,
  calmMode,
  onToggleCalmMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      handleClose();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "nav-hero",
        group: "Navigate",
        label: "Go to Hero",
        hint: "#hero",
        keywords: "home top hero intro",
        Icon: Compass,
        run: () => jump("hero"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "Go to 01. About Me",
        hint: "#about",
        keywords: "about bio mca bca",
        Icon: Compass,
        run: () => jump("about"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: "Go to Core Skills",
        hint: "#skills",
        keywords: "skills react nextjs python ml docker sql",
        Icon: Compass,
        run: () => jump("skills"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Go to 02. Selected Works",
        hint: "#projects",
        keywords: "projects velura wanderlust resume matcher analytics",
        Icon: Compass,
        run: () => jump("projects"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Go to 03. Experience & Education",
        hint: "#experience",
        keywords: "experience vastora tech internship mca bca",
        Icon: Compass,
        run: () => jump("experience"),
      },
      {
        id: "nav-beyond",
        group: "Navigate",
        label: "Go to 04. Beyond the Code",
        hint: "#beyond",
        keywords: "beyond learner creator vibe",
        Icon: Compass,
        run: () => jump("beyond"),
      },
      {
        id: "nav-certifications",
        group: "Navigate",
        label: "Go to 05. Certifications & Credentials",
        hint: "#certifications",
        keywords: "certifications certificates apna college codewithharry vastora",
        Icon: Compass,
        run: () => jump("certifications"),
      },
      {
        id: "act-contact",
        group: "Actions",
        label: "Open Contact Form",
        hint: "Message Vansh",
        keywords: "contact email message hire",
        Icon: Mail,
        run: () => {
          handleClose();
          onOpenContact();
        },
      },
      {
        id: "act-resume-preview",
        group: "Actions",
        label: "Preview & Switch Resumes (3 PDFs)",
        hint: "ASE · AI/ML · Data Analyst",
        keywords: "resume cv preview aiml data analyst associate software engineer",
        Icon: FileText,
        run: () => {
          handleClose();
          onOpenResume();
        },
      },
      ...portfolioData.resumes.map((track) => ({
        id: `act-resume-dl-${track.id}`,
        group: "Actions" as const,
        label: `Download ${track.role} Resume`,
        hint: track.downloadName,
        keywords: `download pdf resume cv ${track.role.toLowerCase()} ${track.badge.toLowerCase()}`,
        Icon: Download,
        run: () => {
          handleClose();
          const a = document.createElement("a");
          a.href = track.file;
          a.download = track.downloadName;
          a.click();
        },
      })),
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: portfolioData.personal.contact.email,
        keywords: "copy email mail",
        Icon: Copy,
        run: () => {
          onCopy(portfolioData.personal.contact.email, "Email copied");
          handleClose();
        },
      },
      {
        id: "act-copy-phone",
        group: "Actions",
        label: "Copy Phone Number",
        hint: portfolioData.personal.contact.phone,
        keywords: "copy phone mobile call",
        Icon: Phone,
        run: () => {
          onCopy(portfolioData.personal.contact.phone, "Phone copied");
          handleClose();
        },
      },
      {
        id: "vibe-calm",
        group: "Vibe",
        label: calmMode
          ? "Enable Ambient Motion & 3D Tilt"
          : "Switch to Calm Mode (Reduced Motion)",
        hint: calmMode ? "Currently Calm" : "3D Active",
        keywords: "calm reduced motion animation accessibility 3d toggle",
        Icon: calmMode ? Sparkles : VolumeX,
        run: () => {
          onToggleCalmMode();
          handleClose();
        },
      },
    ];
  }, [calmMode, handleClose, onCopy, onOpenContact, onOpenResume, onToggleCalmMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.keywords.includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, handleClose, isOpen, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pt-[10dvh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[82dvh] flex flex-col rounded-3xl glass-surface bg-[#0C0F14]/95 overflow-hidden shadow-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-[#F97316] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section, copy email, preview CV..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[#F7F4ED] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="w-11 h-11 -mr-2 rounded-full flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Action Results */}
            <div className="overflow-y-auto overscroll-contain p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#9CA3AF]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.Icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.run}
                      className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#F97316]/15 border border-[#F97316]/45 text-[#F7F4ED]"
                          : "border border-transparent text-[#D1D5DB] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            active
                              ? "bg-[#F97316] text-[#06070A]"
                              : "bg-[#06070A] border border-white/10 text-[#F59E0B]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">
                            {action.label}
                          </div>
                          <div className="font-mono text-[11px] text-[#9CA3AF] truncate">
                            {action.hint}
                          </div>
                        </div>
                      </div>

                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          active ? "text-[#F97316] translate-x-0.5" : "text-[#6B7280]"
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="hidden sm:flex items-center justify-between px-5 py-2.5 bg-[#06070A]/80 border-t border-white/[0.07] font-mono text-[11px] text-[#9CA3AF]">
              <span>↑↓ navigate · ↵ execute · esc close</span>
              <span className="text-[#F59E0B]">⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
