"use client";

import React, { useEffect, useState } from "react";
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

export function ProjectSimulatorModal({
  project,
  onClose,
  onNotify,
}: ProjectSimulatorModalProps) {
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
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

  if (!project || !project.liveUrl) return null;

  const liveUrl = project.liveUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      onNotify("Live URL copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(liveUrl);
    }
  };

  const widthClass =
    device === "desktop"
      ? "w-full"
      : device === "tablet"
      ? "w-[768px] max-w-full"
      : "w-[390px] max-w-full";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} live preview`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[88vh] flex flex-col rounded-2xl bg-[#111419] border border-[#F4F4F0]/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#090B0E] border-b border-[#F4F4F0]/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse shrink-0" />
            <span className="text-sm font-medium text-[#F7F4ED] truncate">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-full bg-[#111419] border border-[#F4F4F0]/12">
            {(
              [
                { id: "desktop", Icon: Monitor, label: "Desktop" },
                { id: "tablet", Icon: Tablet, label: "Tablet" },
                { id: "mobile", Icon: Smartphone, label: "Mobile" },
              ] as const
            ).map(({ id, Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono cursor-pointer transition-colors ${
                  device === id
                    ? "bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] font-semibold"
                    : "text-[#92969E] hover:text-[#F7F4ED]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFrameKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-[#F4F4F0]/15 text-[#F4F4F0] hover:border-[#F4F4F0]/40 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reload</span>
            </button>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A]"
            >
              <span>Open Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#F4F4F0]/15 text-[#92969E] hover:text-[#F4F4F0] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Address Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-2 bg-[#090B0E]/70 border-b border-[#F4F4F0]/10 font-mono text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Lock className="w-3.5 h-3.5 text-[#C5F36A] shrink-0" />
            <span className="text-[#92969E] truncate">{liveUrl}</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-[#92969E] hover:text-[#F4F4F0] shrink-0 cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#C5F36A]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Viewport */}
        <div className="flex-1 bg-[#090B0E] p-3 sm:p-5 overflow-auto flex justify-center">
          <div
            className={`${widthClass} h-full rounded-xl overflow-hidden border border-[#F4F4F0]/15 bg-white transition-all duration-300`}
          >
            <iframe
              key={frameKey}
              src={liveUrl}
              title={`${project.title} live application`}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
