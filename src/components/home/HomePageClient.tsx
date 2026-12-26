"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ProjectItem, ResumeTrack } from "@/data/portfolioData";
import { ResumeModal } from "@/components/ResumeModal";
import { ProjectSimulatorModal } from "@/components/ProjectSimulatorModal";
import { HomeHeader } from "./HomeHeader";
import { HomeHero } from "./HomeHero";
import { KineticMarquee } from "./KineticMarquee";
import { AboutAndSkillsBand } from "./AboutAndSkillsBand";
import { ProjectsShowcaseBand } from "./ProjectsShowcaseBand";
import { ExperienceAndBeyondBand } from "./ExperienceAndBeyondBand";
import { CertificationsBand } from "./CertificationsBand";
import { ClosingCtaFooter } from "./ClosingCtaFooter";
import { ContactModal } from "./ContactModal";
import { CommandPalette } from "./CommandPalette";

export function HomePageClient() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedResumeId, setSelectedResumeId] =
    useState<ResumeTrack["id"]>("ase");
  const [contactOpen, setContactOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [calmMode, setCalmMode] = useState(false);
  const [simulatorProject, setSimulatorProject] = useState<ProjectItem | null>(
    null
  );
  const [toast, setToast] = useState<string | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        handleNotify(`${label}: ${text}`);
      } catch {
        handleNotify(text);
      }
    },
    [handleNotify]
  );

  const handleOpenResume = useCallback((resumeId: ResumeTrack["id"] = "ase") => {
    setSelectedResumeId(resumeId);
    setResumeOpen(true);
  }, []);

  // Global ⌘K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion={calmMode ? "always" : "user"}>
      <div className="min-h-screen bg-[#06070A] text-[#F7F4ED] relative overflow-x-clip">
        <HomeHeader
          onPreviewResume={handleOpenResume}
          onOpenContact={() => setContactOpen(true)}
          onCopy={handleCopy}
        />

        <main>
          <HomeHero
            onOpenContact={() => setContactOpen(true)}
            onOpenResume={() => handleOpenResume("ase")}
            onCopy={handleCopy}
            calmMode={calmMode}
          />
          <KineticMarquee calmMode={calmMode} />
          <AboutAndSkillsBand
            onKnowMore={() => handleOpenResume("ase")}
            calmMode={calmMode}
          />
          <ProjectsShowcaseBand
            onOpenSimulator={setSimulatorProject}
            calmMode={calmMode}
          />
          <ExperienceAndBeyondBand calmMode={calmMode} />
          <CertificationsBand calmMode={calmMode} />
        </main>

        <ClosingCtaFooter
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => handleOpenResume("ase")}
          onCopy={handleCopy}
          calmMode={calmMode}
        />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenResume={() => handleOpenResume("ase")}
          onOpenContact={() => setContactOpen(true)}
          onCopy={handleCopy}
          calmMode={calmMode}
          onToggleCalmMode={() => {
            setCalmMode((prev) => {
              const next = !prev;
              handleNotify(
                next ? "Calm Mode enabled (motion reduced)" : "3D & Ambient Motion enabled"
              );
              return next;
            });
          }}
        />

        <ResumeModal
          isOpen={resumeOpen}
          selectedResumeId={selectedResumeId}
          onSelectResumeId={setSelectedResumeId}
          onClose={() => setResumeOpen(false)}
        />
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          onCopy={handleCopy}
        />
        <ProjectSimulatorModal
          project={simulatorProject}
          onClose={() => setSimulatorProject(null)}
          onNotify={handleNotify}
        />

        {/* Tactile Spring Floating Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)] flex items-center gap-2.5 px-4 py-3 rounded-full glass-surface bg-[#0C0F14]/95 border-[#F97316]/50 text-xs font-medium text-[#F7F4ED] shadow-2xl"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" />
              <span className="truncate">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
