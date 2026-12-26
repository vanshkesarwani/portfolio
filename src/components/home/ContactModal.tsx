"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopy: (text: string, label: string) => void;
}

const WHATSAPP_NUMBER = portfolioData.personal.contact.phoneRaw.replace(/\D/g, "");

export function ContactModal({ isOpen, onClose, onCopy }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    // Silently ignore bot honeypot submissions
    if (formData.website.trim().length > 0) {
      setStatus("success");
      setFeedback("Message received.");
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (message.length < 5) {
      setStatus("error");
      setFeedback("Please write a brief message (at least 5 characters).");
      return;
    }

    const whatsappText = [
      "Hello Vansh, I visited your portfolio.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "Message:",
      message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappText
    )}`;

    setLastWhatsappUrl(whatsappUrl);
    setStatus("success");
    setFeedback(
      `WhatsApp opened for +91 ${WHATSAPP_NUMBER.slice(2)} with your message.`
    );
    setFormData({ name: "", email: "", message: "", website: "" });

    // Launch synchronously inside submit handler so mobile/desktop browsers don't block it
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] perspective-1200"
          role="dialog"
          aria-modal="true"
          aria-label="Contact Vansh Kumar Kesarwani"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 22, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12, rotateX: -4 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto overscroll-contain rounded-3xl glass-surface bg-[#0C0F14]/95 p-5 sm:p-8 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-[#F97316]/15 blur-3xl pointer-events-none"
            />

            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F59E0B]">
                  <Sparkles className="w-3.5 h-3.5 fill-[#F59E0B]" />
                  <span>Let&apos;s Connect</span>
                </div>
                <h3 className="font-[family-name:var(--font-editorial)] text-2xl sm:text-3xl font-bold text-[#F7F4ED] mt-1">
                  Send a Message
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.96] transition-all cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 text-xs text-[#9CA3AF]">
              <button
                type="button"
                onClick={() =>
                  onCopy(portfolioData.personal.contact.email, "Email copied")
                }
                className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 rounded-full bg-[#06070A]/80 border border-white/10 hover:border-[#F97316]/50 hover:text-[#F7F4ED] active:scale-[0.97] transition-all cursor-pointer max-w-full"
              >
                <Mail className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                <span className="truncate">{portfolioData.personal.contact.email}</span>
                <Copy className="w-3 h-3 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onCopy(portfolioData.personal.contact.phone, "Phone copied")
                }
                className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 rounded-full bg-[#06070A]/80 border border-white/10 hover:border-[#F59E0B]/50 hover:text-[#F7F4ED] active:scale-[0.97] transition-all cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>{portfolioData.personal.contact.phone}</span>
                <Copy className="w-3 h-3 shrink-0" />
              </button>
            </div>

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 py-6 text-center space-y-4"
              >
                <CheckCircle2 className="w-11 h-11 text-[#25D366] mx-auto" />
                <p className="text-sm text-[#F7F4ED]">{feedback}</p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shimmer inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-xs font-semibold bg-[#25D366] text-[#06070A] hover:brightness-105 active:scale-[0.97] transition"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="h-10 px-5 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.97] transition cursor-pointer"
                  >
                    Send Again
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, website: e.target.value }))
                  }
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="space-y-1.5">
                  <label htmlFor="modal-name" className="text-xs text-[#9CA3AF]">
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#06070A]/90 border border-white/12 text-sm text-[#F7F4ED] placeholder:text-[#6B7280] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-email" className="text-xs text-[#9CA3AF]">
                    Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#06070A]/90 border border-white/12 text-sm text-[#F7F4ED] placeholder:text-[#6B7280] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-msg" className="text-xs text-[#9CA3AF]">
                    Message *
                  </label>
                  <textarea
                    id="modal-msg"
                    required
                    minLength={5}
                    rows={4}
                    placeholder="Share your project idea or opportunity..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#06070A]/90 border border-white/12 text-sm text-[#F7F4ED] placeholder:text-[#6B7280] focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 transition-all resize-y"
                  />
                </div>

                {status === "error" && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-400/30 text-xs text-red-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="space-y-2 pt-0.5">
                  <button
                    type="submit"
                    className="btn-shimmer w-full h-10 sm:h-11 inline-flex items-center justify-center gap-2 px-6 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 shadow-[0_10px_28px_rgba(249,115,22,0.3)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <p className="text-center font-mono text-[10.5px] text-[#9CA3AF]">
                    Sends directly to +91 8756433837 on WhatsApp
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
