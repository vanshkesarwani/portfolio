"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, Phone, Send, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [showMailFallback, setShowMailFallback] = useState(false);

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

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setShowMailFallback(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        code?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message.");
        setShowMailFallback(data.code === "RESEND_NOT_CONFIGURED");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message delivered! Vansh will reply shortly.");
      setFormData({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or email directly.");
      setShowMailFallback(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Vansh Kumar Kesarwani"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#0C0F14] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-medium text-[#F59E0B]">
              Let&apos;s Connect
            </span>
            <h3 className="font-[family-name:var(--font-editorial)] text-2xl font-bold text-[#F7F4ED] mt-0.5">
              Send a Message
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-[#9CA3AF]">
          <a
            href={`mailto:${portfolioData.personal.contact.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#F7F4ED]"
          >
            <Mail className="w-3.5 h-3.5 text-[#F97316]" />
            <span>{portfolioData.personal.contact.email}</span>
          </a>
          <a
            href={`tel:${portfolioData.personal.contact.phoneRaw}`}
            className="inline-flex items-center gap-1.5 hover:text-[#F7F4ED]"
          >
            <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>{portfolioData.personal.contact.phone}</span>
          </a>
        </div>

        {status === "success" ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#F97316] mx-auto" />
            <p className="text-sm text-[#F7F4ED]">{feedback}</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="px-4 py-2 rounded-full text-xs border border-white/15 text-[#F7F4ED] cursor-pointer"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/12 text-sm text-[#F7F4ED] focus:outline-none focus:border-[#F97316]"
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/12 text-sm text-[#F7F4ED] focus:outline-none focus:border-[#F97316]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="modal-msg" className="text-xs text-[#9CA3AF]">
                Message *
              </label>
              <textarea
                id="modal-msg"
                required
                minLength={10}
                rows={4}
                placeholder="Share your project idea or opportunity..."
                value={formData.message}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, message: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#06070A] border border-white/12 text-sm text-[#F7F4ED] focus:outline-none focus:border-[#F97316] resize-y"
              />
            </div>

            {status === "error" && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-400/30 text-xs text-red-200 space-y-1">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
                {showMailFallback && (
                  <a
                    href={`mailto:${portfolioData.personal.contact.email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry from ${formData.name || "Visitor"}`
                    )}&body=${encodeURIComponent(formData.message)}`}
                    className="inline-block text-[#FBBF24] underline"
                  >
                    Email directly instead →
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] disabled:opacity-60 cursor-pointer"
            >
              <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
