"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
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
            className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-3xl glass-surface bg-[#0C0F14]/95 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Action Rail */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#06070A]/90 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/30">
                  Verified CV
                </span>
                <span className="text-sm font-semibold text-[#F7F4ED] truncate">
                  {portfolioData.personal.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={portfolioData.personal.contact.resumePdf}
                  download="Vansh_Kumar_Kesarwani_Resume.pdf"
                  className="btn-shimmer inline-flex items-center gap-1.5 min-h-[44px] px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] hover:brightness-105 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={portfolioData.personal.contact.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-mono border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-mono border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>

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

            {/* Resume Paper */}
            <div className="overflow-y-auto overscroll-contain p-3.5 sm:p-8 bg-[#06070A]/60">
              <div
                id="resume-printable-area"
                className="bg-[#F4F4F0] text-[#090B0E] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-6"
              >
                {/* Header */}
                <div className="border-b border-[#090B0E]/15 pb-5">
                  <h2 className="font-[family-name:var(--font-editorial)] text-2xl sm:text-3xl font-bold tracking-tight">
                    {portfolioData.personal.name}
                  </h2>
                  <p className="font-mono text-xs sm:text-sm text-[#4B5563] mt-1">
                    {portfolioData.personal.identities.join(" · ")}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs font-mono text-[#374151]">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {portfolioData.personal.contact.phone}
                    </span>
                    <a
                      href={`mailto:${portfolioData.personal.contact.email}`}
                      className="inline-flex items-center gap-1 underline"
                    >
                      <Mail className="w-3 h-3" /> {portfolioData.personal.contact.email}
                    </a>
                    <a
                      href={portfolioData.personal.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      GitHub
                    </a>
                    <a
                      href={portfolioData.personal.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      LinkedIn
                    </a>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {portfolioData.personal.location}
                    </span>
                  </div>
                </div>

                {/* Technical Expertise */}
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#4B5563] mb-2.5">
                    Technical Expertise
                  </h3>
                  <div className="space-y-1.5 text-xs sm:text-sm">
                    {portfolioData.skillDomains.map((domain) => (
                      <div key={domain.id} className="grid sm:grid-cols-[170px_1fr] gap-1">
                        <span className="font-semibold">{domain.name}:</span>
                        <span className="text-[#1F2937]">{domain.skills.join(", ")}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#4B5563] mb-2.5">
                    Experience — Vastora Tech Pvt. Ltd.
                  </h3>
                  <div className="space-y-2.5">
                    {portfolioData.experienceTimeline.positions.map((pos) => (
                      <div key={pos.title} className="space-y-1">
                        <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                          <span>{pos.title}</span>
                          <span className="font-mono text-xs text-[#4B5563]">
                            {pos.period}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#1F2937]">
                          {pos.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Projects */}
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#4B5563] mb-2.5">
                    Selected Projects
                  </h3>
                  <div className="space-y-3">
                    {portfolioData.projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
                          <span>
                            {proj.title}
                            {proj.liveUrl ? (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-2 text-xs font-mono underline text-[#2563EB]"
                              >
                                [Live Demo]
                              </a>
                            ) : null}
                          </span>
                          <span className="font-mono text-xs text-[#4B5563]">
                            {proj.year}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-[#4B5563] mt-0.5">
                          {proj.technologies.join(" · ")}
                        </p>
                        <p className="text-xs sm:text-sm text-[#1F2937] mt-1">
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education & Certifications */}
                <div className="grid sm:grid-cols-2 gap-6 pt-2 border-t border-[#090B0E]/15">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#4B5563] mb-2">
                      Education
                    </h3>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {portfolioData.education.map((edu) => (
                        <div key={edu.id}>
                          <div className="font-semibold">
                            {edu.degree}
                            {edu.specialization ? ` (${edu.specialization})` : ""}
                          </div>
                          <div className="text-[#374151]">
                            {edu.institution} · {edu.period} · CGPA: {edu.cgpa}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#4B5563] mb-2">
                      Certifications
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#1F2937]">
                      {portfolioData.certifications.map((cert) => (
                        <li key={cert.id}>
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline hover:text-[#2563EB]"
                          >
                            {cert.title}
                          </a>{" "}
                          — {cert.issuer}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
