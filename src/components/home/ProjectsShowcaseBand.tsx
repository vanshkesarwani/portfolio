"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolioData";
import { GithubIcon } from "@/components/BrandIcons";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";

interface ProjectsShowcaseBandProps {
  onOpenSimulator: (project: ProjectItem) => void;
  calmMode: boolean;
}

function ProjectCardArtwork({ project }: { project: ProjectItem }) {
  if (project.previewType === "ai-matcher") {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#071127] via-[#0B1B3B] to-[#060913] overflow-hidden p-4 sm:p-5 flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-sky-500/15 blur-2xl"
        />
        <div className="w-[104%] -rotate-2 sm:-rotate-3 sm:group-hover:rotate-0 sm:group-hover:scale-[1.03] transition-transform duration-500 flex gap-2.5 sm:gap-3 opacity-95">
          <div className="flex-1 rounded-xl bg-[#0D1F45]/90 border border-sky-400/25 p-3 sm:p-3.5 space-y-2 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="h-2 w-12 sm:w-14 rounded bg-sky-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
            </div>
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-4/5 rounded bg-white/10" />
            <div className="pt-1.5 flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md bg-sky-400/20 text-[9px] font-mono text-sky-200 border border-sky-400/20">
                91% Fit
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-400/20 text-[9px] font-mono text-amber-200 border border-amber-400/20">
                PyTorch
              </span>
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-[#0A1633]/90 border border-indigo-400/25 p-3 sm:p-3.5 space-y-2 translate-y-2 sm:translate-y-3 sm:group-hover:translate-y-1 transition-transform duration-500 shadow-2xl">
            <div className="h-2 w-10 sm:w-12 rounded bg-indigo-400/75" />
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-3/4 rounded bg-white/10" />
            <div className="h-7 sm:h-8 rounded-lg bg-sky-500/15 border border-sky-400/20 flex items-center px-2">
              <div className="h-1.5 w-2/3 rounded bg-sky-300/60" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === "velura") {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#160B35] via-[#28135E] to-[#0B0917] overflow-hidden flex items-end justify-center pt-6 px-4 sm:px-5 gap-3 sm:gap-3.5">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-28 rounded-full bg-violet-500/25 blur-2xl"
        />
        <div className="w-20 sm:w-24 h-32 sm:h-36 rounded-t-2xl bg-gradient-to-b from-[#6D28D9] to-[#3B0764] border border-violet-300/35 p-2.5 -rotate-6 translate-y-3 sm:group-hover:-rotate-3 sm:group-hover:translate-y-1 transition-transform duration-500 shadow-2xl">
          <div className="w-6 sm:w-7 h-1 rounded-full bg-white/40 mx-auto mb-2.5" />
          <div className="h-9 sm:h-10 rounded-lg bg-white/15 mb-2" />
          <div className="h-1.5 w-10 sm:w-12 rounded bg-white/55 mb-1.5" />
          <div className="h-1 w-12 sm:w-14 rounded bg-white/25" />
        </div>
        <div className="w-24 sm:w-28 h-36 sm:h-40 rounded-t-2xl bg-[#F8FAFC] border border-white/60 p-2.5 rotate-6 translate-y-2 sm:group-hover:rotate-3 sm:group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
          <div className="w-7 sm:w-8 h-1 rounded-full bg-slate-300 mx-auto mb-2.5" />
          <div className="h-10 sm:h-12 rounded-lg bg-violet-100 border border-violet-200 mb-2" />
          <div className="h-1.5 w-12 sm:w-14 rounded bg-slate-700 mb-1.5" />
          <div className="h-1 w-10 sm:w-12 rounded bg-slate-400" />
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
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover scale-105 sm:group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0F14] via-[#0C0F14]/20 to-black/20" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#060C1F] via-[#0B1738] to-[#080B14] overflow-hidden p-4 sm:p-5 flex items-center justify-center">
      <div className="w-full max-w-[280px] sm:max-w-[300px] flex items-center gap-2.5 sm:gap-3 -rotate-2 sm:group-hover:rotate-0 sm:group-hover:scale-[1.03] transition-transform duration-500">
        <div className="w-1/2 rounded-xl bg-[#091533] border border-cyan-400/25 p-3 sm:p-3.5 flex flex-col items-center justify-center gap-2 shadow-xl">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-[3.5px] border-cyan-400/80 border-t-amber-400 flex items-center justify-center text-[10px] font-mono text-cyan-200">
            110K+
          </div>
          <div className="h-1.5 w-12 sm:w-14 rounded bg-white/25" />
        </div>
        <div className="w-1/2 rounded-xl bg-[#F8FAFC] border border-white/50 p-2.5 sm:p-3 space-y-2 shadow-xl">
          <div className="h-1.5 w-10 sm:w-12 rounded bg-indigo-600" />
          <div className="h-12 sm:h-14 flex items-end gap-1.5 pt-1">
            <div className="flex-1 h-5 rounded-t bg-indigo-500/70" />
            <div className="flex-1 h-9 rounded-t bg-indigo-600" />
            <div className="flex-1 h-7 rounded-t bg-violet-500" />
            <div className="flex-1 h-12 rounded-t bg-indigo-700" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TiltProjectCard({
  project,
  index,
  onSelect,
  onOpenSimulator,
  interactive,
  staticMode,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
  onOpenSimulator: (project: ProjectItem) => void;
  interactive: boolean;
  staticMode: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.16), transparent 68%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    glareX.set(x * 100);
    glareY.set(y * 100);
  };

  const handleLeave = () => {
    if (!interactive) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={staticMode ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={interactive ? handleMove : undefined}
      onMouseLeave={interactive ? handleLeave : undefined}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className="group relative rounded-3xl glass-surface hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between transition-colors duration-300"
    >
      {interactive && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      {/* Visual Showcase Header */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.shortTitle} case study`}
        className="relative h-48 sm:h-56 lg:h-60 w-full overflow-hidden border-b border-white/[0.06] cursor-pointer text-left block"
      >
        <ProjectCardArtwork project={project} />

        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F97316] to-[#D97706] text-[#06070A] font-mono text-xs font-bold flex items-center justify-center shadow-[0_6px_18px_rgba(249,115,22,0.45)]">
            {project.index}
          </span>

          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#06070A]/75 backdrop-blur-md border border-white/12 text-[#E5E7EB]">
            {project.statusLabel}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="relative z-10 p-5 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2">
          <h3 className="font-[family-name:var(--font-editorial)] text-xl sm:text-2xl font-bold text-[#F7F4ED] group-hover:text-[#FBBF24] transition-colors leading-snug">
            {project.shortTitle}
          </h3>
          <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#06070A]/80 border border-white/[0.08] text-[#D1D5DB]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#F97316]/10 border border-[#F97316]/25 text-[#FBBF24]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Touch-Safe Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.07]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 sm:px-4 rounded-full text-[11.5px] sm:text-xs font-semibold bg-[#F97316]/12 border border-[#F97316]/35 text-[#FBBF24] hover:bg-[#F97316]/22 hover:border-[#F97316]/60 active:scale-[0.97] transition-all cursor-pointer group/btn"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>

          <div className="flex items-center gap-2">
            {project.supportsSimulator && project.liveUrl && (
              <button
                type="button"
                onClick={() => onOpenSimulator(project)}
                title="Open live preview"
                className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 rounded-full text-[11.5px] sm:text-xs font-medium bg-[#06070A]/85 border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:text-[#FBBF24] active:scale-[0.97] transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                <span>Live Preview</span>
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.shortTitle} GitHub repository`}
                className="group w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#06070A]/85 border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-white/40 hover:bg-[#181717] active:scale-[0.96] transition-all"
              >
                <GithubIcon size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsShowcaseBand({
  onOpenSimulator,
  calmMode,
}: ProjectsShowcaseBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [showAllModal, setShowAllModal] = useState(false);

  useEffect(() => {
    if (!selectedProject && !showAllModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setShowAllModal(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedProject, showAllModal]);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 lg:py-28 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[340px] sm:w-[520px] h-[340px] sm:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.09),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-10 sm:space-y-12">
        {/* Editorial Chapter Header */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-white/[0.07] pb-6"
        >
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
              <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
              <span>02. Selected Works</span>
            </div>

            <h2 className="font-[family-name:var(--font-editorial)] font-bold text-[clamp(1.75rem,4.5vw,2.875rem)] leading-[1.08] tracking-tight text-[#F7F4ED]">
              Turning Ideas into{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Real Solutions.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="btn-shimmer group self-start md:self-auto inline-flex items-center justify-center gap-2 h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs font-semibold glass-surface border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:text-[#FBBF24] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5 text-[#F97316]" />
            <span>All Projects</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* 2x2 Interactive Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 perspective-1200">
          {portfolioData.projects.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
              onOpenSimulator={onOpenSimulator}
              interactive={interactive}
              staticMode={staticMode}
            />
          ))}
        </div>
      </div>

      {/* Single Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} details`}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="w-full max-w-2xl rounded-3xl glass-surface bg-[#0C0F14]/95 p-5 sm:p-8 space-y-5 shadow-2xl max-h-[90dvh] overflow-y-auto overscroll-contain"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs text-[#F97316]">
                    {selectedProject.index} {"//"} {selectedProject.statusLabel}
                  </span>
                  <h3 className="font-[family-name:var(--font-editorial)] text-xl sm:text-3xl font-bold text-[#F7F4ED] mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9CA3AF] mt-0.5">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 transition-colors cursor-pointer shrink-0"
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
                <ul className="grid sm:grid-cols-2 gap-2.5">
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

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-3 border-t border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 active:scale-[0.97] transition"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {selectedProject.supportsSimulator &&
                  selectedProject.liveUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedProject;
                        setSelectedProject(null);
                        onOpenSimulator(target);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.97] transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Preview</span>
                    </button>
                  )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-white/40 active:scale-[0.97] transition"
                  >
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All Projects Summary Drawer */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            role="dialog"
            aria-modal="true"
            aria-label="All projects overview"
            onClick={() => setShowAllModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="w-full max-w-4xl rounded-3xl glass-surface bg-[#0C0F14]/95 p-5 sm:p-8 space-y-5 shadow-2xl max-h-[90dvh] overflow-y-auto overscroll-contain"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs text-[#F97316]">
                    Selected Engineering Portfolio
                  </span>
                  <h3 className="font-[family-name:var(--font-editorial)] text-xl sm:text-2xl font-bold text-[#F7F4ED]">
                    All Four Projects
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Close all projects modal"
                  className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {portfolioData.projects.map((p) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl bg-[#06070A]/85 border border-white/10 hover:border-[#F97316]/40 transition-colors space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#F97316]">{p.index}</span>
                      <span className="text-[#9CA3AF]">{p.statusLabel}</span>
                    </div>
                    <h4 className="text-base font-semibold text-[#F7F4ED]">
                      {p.title}
                    </h4>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed">
                      {p.description}
                    </p>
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
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full text-xs font-semibold bg-[#F97316]/12 border border-[#F97316]/35 text-[#FBBF24] hover:bg-[#F97316]/22 active:scale-[0.98] transition cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
