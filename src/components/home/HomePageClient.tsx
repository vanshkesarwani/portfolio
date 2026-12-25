"use client";

import React, { useCallback, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";
import { ResumeModal } from "@/components/ResumeModal";
import { ProjectSimulatorModal } from "@/components/ProjectSimulatorModal";
import { HomeHeader } from "./HomeHeader";
import { HomeHero } from "./HomeHero";
import { AboutAndSkillsBand } from "./AboutAndSkillsBand";
import { ProjectsShowcaseBand } from "./ProjectsShowcaseBand";
import { ExperienceAndBeyondBand } from "./ExperienceAndBeyondBand";
import { ClosingCtaFooter } from "./ClosingCtaFooter";
import { ContactModal } from "./ContactModal";

export function HomePageClient() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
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

  return (
    <div className="min-h-screen bg-[#06070A] text-[#F7F4ED] relative overflow-x-hidden">
      <HomeHeader />

      <main>
        <HomeHero
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutAndSkillsBand onKnowMore={() => setResumeOpen(true)} />
        <ProjectsShowcaseBand onOpenSimulator={setSimulatorProject} />
        <ExperienceAndBeyondBand />
      </main>

      <ClosingCtaFooter
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <ProjectSimulatorModal
        project={simulatorProject}
        onClose={() => setSimulatorProject(null)}
        onNotify={handleNotify}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0C0F14] border border-[#F97316]/50 text-xs text-[#F7F4ED] shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F97316]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
