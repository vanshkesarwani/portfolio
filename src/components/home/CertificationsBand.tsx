"use client";

import React, { useEffect, useState } from "react";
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
  Award,
  BadgeCheck,
  ExternalLink,
  Eye,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { CertificationItem, portfolioData } from "@/data/portfolioData";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";

interface CertificationsBandProps {
  calmMode: boolean;
}

export function CertificationsBand({ calmMode }: CertificationsBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  const [activeId, setActiveId] = useState<string>(
    portfolioData.certifications[0].id
  );
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(
    null
  );

  const activeCert =
    portfolioData.certifications.find((c) => c.id === activeId) ??
    portfolioData.certifications[0];

  // Subtle 3D tilt + spotlight for the active credential stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.14), transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    glareX.set(x * 100);
    glareY.set(y * 100);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [previewCert]);

  return (
    <section
      id="certifications"
      className="relative py-16 sm:py-24 lg:py-28 overflow-x-clip"
    >
      {/* Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-0 w-[340px] sm:w-[520px] h-[340px] sm:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.08),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-10 sm:space-y-12">
        {/* Editorial Chapter Header */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.07] pb-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
              <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
              <span>05. Certifications</span>
            </div>
            <h2 className="font-[family-name:var(--font-editorial)] font-bold text-[clamp(1.75rem,4.5vw,2.875rem)] leading-[1.08] tracking-tight text-[#F7F4ED]">
              Verified{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Credentials.
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
            Select any credential to inspect skills covered, preview inline, or open on Google Drive.
          </p>
        </motion.div>

        {/* Interactive Split Showcase */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-7 items-stretch perspective-1200">
          {/* Left Interactive Selector Rail */}
          <div
            role="tablist"
            aria-label="Certifications selector"
            className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3"
          >
            {portfolioData.certifications.map((cert, idx) => {
              const isActive = cert.id === activeCert.id;
              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  initial={staticMode ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onClick={() => setActiveId(cert.id)}
                  className={`relative w-full min-h-[58px] sm:min-h-[68px] p-3 sm:p-4 rounded-2xl text-left border transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#F97316]/55 text-[#F7F4ED]"
                      : "bg-[#0C0F14]/65 border-white/[0.08] text-[#9CA3AF] hover:border-white/20 hover:text-[#F7F4ED]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCertTab"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#F97316]/14 via-[#F59E0B]/8 to-transparent border border-[#F97316]/45 shadow-[0_12px_30px_rgba(249,115,22,0.12)]"
                    />
                  )}

                  <div className="relative z-10 flex items-start sm:items-center justify-between gap-2 sm:gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-[11px] sm:text-xs sm:pt-0.5 shrink-0 ${
                          isActive ? "text-[#F97316] font-bold" : "text-[#6B7280]"
                        }`}
                      >
                        {cert.index}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-base font-semibold leading-snug line-clamp-2 sm:truncate">
                          {cert.title}
                        </div>
                        <div className="text-[10.5px] sm:text-xs font-mono text-[#9CA3AF] mt-0.5 truncate">
                          {cert.issuer}
                          <span className="hidden sm:inline"> · {cert.category}</span>
                        </div>
                      </div>
                    </div>

                    <BadgeCheck
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-colors ${
                        isActive ? "text-[#F97316]" : "text-white/20"
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Interactive Credential Stage */}
          <motion.div
            onMouseMove={interactive ? handleMouseMove : undefined}
            onMouseLeave={interactive ? handleMouseLeave : undefined}
            style={
              interactive
                ? {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
                : undefined
            }
            className="lg:col-span-7 group relative rounded-3xl glass-surface p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden hover:border-[#F97316]/40 transition-colors"
          >
            {interactive && (
              <motion.div
                aria-hidden="true"
                style={{ background: glareBg }}
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            )}

            {/* Ambient Corner Glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#F97316]/12 blur-3xl pointer-events-none"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCert.id}
                initial={
                  staticMode
                    ? false
                    : { opacity: 0, rotateY: -14, rotateX: 5, scale: 0.96, y: 10 }
                }
                animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1, y: 0 }}
                exit={
                  staticMode
                    ? undefined
                    : { opacity: 0, rotateY: 14, rotateX: -4, scale: 0.96, y: -8 }
                }
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex-1 flex flex-col justify-between gap-7 preserve-3d"
              >
                {/* Top Credential Seal & Metadata */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F97316]/12 border border-[#F97316]/35 text-xs font-mono text-[#FBBF24]">
                      <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                      <span>Verified Credential #{activeCert.index}</span>
                    </div>

                    <span className="font-mono text-xs text-[#9CA3AF]">
                      Issued by{" "}
                      <strong className="text-[#F7F4ED]">{activeCert.issuer}</strong>
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                      {activeCert.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-editorial)] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight text-[#F7F4ED]">
                      {activeCert.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#9CA3AF] leading-relaxed pt-1">
                      {activeCert.scope}
                    </p>
                  </div>

                  {/* Verified Skill Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#06070A]/85 border border-white/10 text-[#D1D5DB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 sm:pt-5 border-t border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(activeCert)}
                      className="btn-shimmer inline-flex items-center justify-center gap-2 h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 shadow-[0_8px_22px_rgba(249,115,22,0.28)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>Preview</span>
                    </button>

                    <a
                      href={activeCert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs sm:text-[13px] font-medium glass-surface border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:text-[#FBBF24] active:scale-[0.97] transition-all"
                    >
                      <span>Open Drive</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#9CA3AF]">
                    <Award className="w-4 h-4 text-[#F59E0B]" />
                    <span>Verified Credential</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* In-App Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] perspective-1200"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewCert.title} certificate preview`}
            onClick={() => setPreviewCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24, rotateX: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14, rotateX: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="w-full max-w-4xl h-[88dvh] flex flex-col rounded-3xl glass-surface bg-[#0C0F14]/95 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#06070A]/90 border-b border-white/[0.08]">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-[#F97316]">
                    {previewCert.issuer} · {previewCert.category}
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#F7F4ED] truncate">
                    {previewCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewCert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer inline-flex items-center gap-1.5 h-9 sm:h-10 px-4 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 active:scale-[0.97] transition"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.96] transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Embedded Google Drive Document Preview */}
              <div className="flex-1 bg-[#06070A] p-2 sm:p-4 overflow-hidden">
                <iframe
                  src={previewCert.previewUrl}
                  title={`${previewCert.title} certificate`}
                  className="w-full h-full rounded-2xl border border-white/10 bg-[#111419]"
                  allow="autoplay"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
