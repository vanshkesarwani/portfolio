"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolioData";
import { GithubIcon } from "@/components/BrandIcons";

interface ProjectsShowcaseBandProps {
  onOpenSimulator: (project: ProjectItem) => void;
}

function ProjectCardArtwork({ project }: { project: ProjectItem }) {
  if (project.previewType === "ai-matcher") {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#071127] via-[#0B1B3B] to-[#060913] overflow-hidden p-4 flex items-center justify-center">
        {/* Angled Dark Dashboard Panels Matching Screenshot 01 */}
        <div className="w-[112%] -rotate-6 flex gap-2.5 opacity-95">
          <div className="flex-1 rounded-lg bg-[#0D1F45]/90 border border-sky-400/25 p-2.5 space-y-1.5 shadow-xl">
            <div className="h-1.5 w-12 rounded bg-sky-400/70" />
            <div className="h-1 w-full rounded bg-white/15" />
            <div className="h-1 w-4/5 rounded bg-white/10" />
            <div className="pt-1 flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded bg-sky-400/20 text-[8px] font-mono text-sky-200">
                91% Fit
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-[8px] font-mono text-amber-200">
                PyTorch
              </span>
            </div>
          </div>
          <div className="flex-1 rounded-lg bg-[#0A1633]/90 border border-indigo-400/25 p-2.5 space-y-1.5 translate-y-2 shadow-xl">
            <div className="h-1.5 w-10 rounded bg-indigo-400/70" />
            <div className="h-1 w-full rounded bg-white/15" />
            <div className="h-1 w-3/4 rounded bg-white/10" />
            <div className="h-5 rounded bg-sky-500/15 border border-sky-400/20" />
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === "velura") {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#160B35] via-[#28135E] to-[#0B0917] overflow-hidden flex items-end justify-center pt-4 px-4 gap-2.5">
        {/* Dual Angled Phone Mockups Matching Screenshot 02 */}
        <div className="w-20 h-28 rounded-t-xl bg-gradient-to-b from-[#6D28D9] to-[#3B0764] border border-violet-300/35 p-2 -rotate-6 translate-y-2 shadow-2xl">
          <div className="w-6 h-1 rounded-full bg-white/40 mx-auto mb-2" />
          <div className="h-7 rounded bg-white/15 mb-1.5" />
          <div className="h-1.5 w-10 rounded bg-white/50 mb-1" />
          <div className="h-1 w-12 rounded bg-white/25" />
        </div>
        <div className="w-22 h-32 rounded-t-xl bg-[#F8FAFC] border border-white/60 p-2 rotate-6 translate-y-1 shadow-2xl">
          <div className="w-7 h-1 rounded-full bg-slate-300 mx-auto mb-2" />
          <div className="h-9 rounded bg-violet-100 border border-violet-200 mb-1.5" />
          <div className="h-1.5 w-12 rounded bg-slate-700 mb-1" />
          <div className="h-1 w-10 rounded bg-slate-400" />
        </div>
      </div>
    );
  }

  if (project.previewType === "wanderlust") {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <Image
          src="/images/project-wanderlust.jpg"
          alt="Wanderlust alpine vacation rental destination"
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0F14]/80 via-transparent to-black/25" />
      </div>
    );
  }

  // E-Commerce Analytics (04)
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#060C1F] via-[#0B1738] to-[#080B14] overflow-hidden p-4 flex items-center justify-center">
      <div className="w-full flex items-center gap-2 -rotate-3">
        <div className="w-1/2 rounded-lg bg-[#091533] border border-cyan-400/25 p-2.5 flex flex-col items-center justify-center gap-1.5">
          <div className="w-9 h-9 rounded-full border-[3px] border-cyan-400/80 border-t-amber-400 flex items-center justify-center text-[8px] font-mono text-cyan-200">
            110K+
          </div>
          <div className="h-1 w-12 rounded bg-white/25" />
        </div>
        <div className="w-1/2 rounded-lg bg-[#F8FAFC] border border-white/50 p-2 space-y-1.5">
          <div className="h-1.5 w-10 rounded bg-indigo-600" />
          <div className="h-11 flex items-end gap-1 pt-1">
            <div className="flex-1 h-4 rounded-t bg-indigo-500/70" />
            <div className="flex-1 h-7 rounded-t bg-indigo-600" />
            <div className="flex-1 h-5 rounded-t bg-violet-500" />
            <div className="flex-1 h-9 rounded-t bg-indigo-700" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TiltProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      style={{ transformPerspective: 900 }}
      className="group rounded-2xl bg-[#0C0F14]/95 border border-white/[0.09] hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between transition-colors shadow-xl"
    >
      {/* Thumbnail + Number Badge */}
      <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-white/[0.06]">
        <ProjectCardArtwork project={project} />
        <span className="absolute top-3 left-3 z-10 w-7 h-7 rounded-full bg-gradient-to-br from-[#F97316] to-[#D97706] text-[#F7F4ED] font-mono text-[11px] font-semibold flex items-center justify-center shadow-lg">
          {project.index}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#F7F4ED] group-hover:text-[#FBBF24] transition-colors">
            {project.shortTitle}
          </h3>
          <p className="text-xs text-[#9CA3AF] mt-0.5">{project.shortSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F59E0B] hover:text-[#FBBF24] transition-colors pt-1 cursor-pointer self-start"
        >
          <span>View Project</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export function ProjectsShowcaseBand({
  onOpenSimulator,
}: ProjectsShowcaseBandProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section id="projects" className="relative py-8 sm:py-12">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* Top Row: View All Projects */}
        <div className="flex justify-end mb-3">
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1D5DB] hover:text-[#F97316] transition-colors cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          {/* Left Editorial Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3 space-y-3"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#F59E0B]">
              <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
              <span>02. My Projects</span>
            </div>

            <h2 className="font-[family-name:var(--font-editorial)] font-bold text-3xl sm:text-[34px] leading-[1.12] text-[#F7F4ED]">
              Turning Ideas
              <br />
              into Real{" "}
              <span className="text-[#F97316]">Solutions.</span>
            </h2>
          </motion.div>

          {/* Right 4 Project Cards */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {portfolioData.projects.map((project) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Single Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#0C0F14] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-xs text-[#F97316]">
                  {selectedProject.index} {"//"} {selectedProject.statusLabel}
                </span>
                <h3 className="font-[family-name:var(--font-editorial)] text-2xl sm:text-3xl font-bold text-[#F7F4ED] mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#9CA3AF] mt-0.5">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
              {selectedProject.description}
            </p>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-2.5">
                Key Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {selectedProject.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#F7F4ED]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-2.5">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#06070A] border border-white/12 text-[#D1D5DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A]"
                >
                  <span>Visit Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {selectedProject.supportsSimulator && selectedProject.liveUrl && (
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedProject;
                    setSelectedProject(null);
                    onOpenSimulator(target);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-[#F97316]/60 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Device Simulator</span>
                </button>
              )}

              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-white/40"
                >
                  <GithubIcon size={14} />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* All Projects Summary Drawer */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label="All projects overview"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl bg-[#0C0F14] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-xs text-[#F97316]">
                  Selected Engineering Portfolio
                </span>
                <h3 className="font-[family-name:var(--font-editorial)] text-2xl font-bold text-[#F7F4ED]">
                  All Four Projects
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Close all projects modal"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {portfolioData.projects.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-xl bg-[#06070A] border border-white/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#F97316]">{p.index}</span>
                    <span className="text-[#9CA3AF]">{p.statusLabel}</span>
                  </div>
                  <h4 className="text-base font-semibold text-[#F7F4ED]">{p.title}</h4>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {p.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#0C0F14] border border-white/10 text-[#D1D5DB]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAllModal(false);
                      setSelectedProject(p);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#F59E0B] hover:underline pt-1 cursor-pointer"
                  >
                    <span>Inspect Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
