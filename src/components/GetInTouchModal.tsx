"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, X } from "lucide-react";
import { COMPANY } from "@/data/company";

const STORAGE_KEY = "helox-lead-submitted";
const DISMISS_SESSION_KEY = "helox-popup-dismissed-v1";
const POPUP_DELAY_MS = 15_000;

export const OPEN_GET_IN_TOUCH_EVENT = "helox:open-get-in-touch";

export function openGetInTouchModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_GET_IN_TOUCH_EVENT));
  }
}

export default function GetInTouchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);

  // Listen for manual Get in Touch button clicks
  useEffect(() => {
    const handleOpen = () => {
      setSubmitted(false);
      setIsOpen(true);
    };
    window.addEventListener(OPEN_GET_IN_TOUCH_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_GET_IN_TOUCH_EVENT, handleOpen);
  }, []);

  // Timed popup if user hasn't already submitted or dismissed in this session
  useEffect(() => {
    let skip = false;
    try {
      skip =
        window.localStorage.getItem(STORAGE_KEY) === "1" ||
        window.sessionStorage.getItem(DISMISS_SESSION_KEY) === "1";
    } catch {
      skip = false;
    }
    if (skip) return;

    const timer = window.setTimeout(() => {
      setSubmitted(false);
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  // Lock background scroll & support Escape key while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        try {
          window.sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
        } catch {
          // ignore storage errors
        }
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    try {
      window.sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send Us a Message"
      onClick={handleClose}
      className="fixed inset-0 z-[100] bg-[#080B12]/75 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-3xl bg-white shadow-[0_32px_90px_-20px_rgba(8,11,18,0.65)] grid grid-cols-1 md:grid-cols-12 my-auto"
      >
        {/* Close button always visible on both phone and laptop */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close message dialog"
          className="fixed sm:absolute top-5 right-5 sm:top-4 sm:right-4 z-30 h-10 w-10 rounded-full border border-[#E5E9F0] bg-white text-[#080B12] flex items-center justify-center hover:bg-[#EAF2FF] hover:text-[#176BFF] transition-colors shadow-md"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Dark Info Column */}
        <div className="relative overflow-hidden md:col-span-5 bg-[#080B12] text-white p-7 sm:p-9 flex flex-col justify-between gap-8">
          {/* Decorative Helox X + Lightning Watermark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute -bottom-8 -right-6 w-52 h-52 opacity-[0.09]"
            fill="none"
          >
            {/* Stylized X */}
            <path
              d="M28 48 L64 48 L104 106 L144 48 L180 48 L122 126 L184 206 L146 206 L104 146 L62 206 L24 206 L86 126 Z"
              fill="#347BEA"
            />
            {/* Lightning Bolt Accent at Top Right of X */}
            <path
              d="M172 10 L142 64 L166 64 L152 108 L198 46 L172 46 Z"
              fill="#BFE0F0"
            />
          </svg>

          <div className="relative z-10 space-y-6">
            <Image
              src={COMPANY.logos.lightText}
              alt="Helox Power"
              width={160}
              height={46}
              className="h-10 w-auto object-contain"
            />

            <div className="space-y-3">
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold leading-tight">
                Let&apos;s Build a Cleaner Future Together
              </h2>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Have a question about residential, commercial, or industrial solar
                inverter conversion? Our experts are here to design a custom pathway
                optimized for your operational yield.
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-4 text-xs sm:text-sm">
            <a
              href={COMPANY.phoneHref}
              className="flex items-start gap-3 text-white/90 hover:text-[#176BFF] transition-colors"
            >
              <span className="h-8 w-8 rounded-full bg-[#176BFF]/15 border border-[#176BFF]/35 flex items-center justify-center text-[#176BFF] shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798] block">
                  CALL DIRECT
                </span>
                <span className="font-medium">{COMPANY.phone}</span>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY.emailInfo}`}
              className="flex items-start gap-3 text-white/90 hover:text-[#176BFF] transition-colors"
            >
              <span className="h-8 w-8 rounded-full bg-[#176BFF]/15 border border-[#176BFF]/35 flex items-center justify-center text-[#176BFF] shrink-0">
                <Mail className="w-3.5 h-3.5" />
              </span>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798] block">
                  EMAIL INQUIRIES
                </span>
                <span className="font-medium">{COMPANY.emailInfo}</span>
              </div>
            </a>

            <div className="flex items-start gap-3 text-white/85">
              <span className="h-8 w-8 rounded-full bg-[#176BFF]/15 border border-[#176BFF]/35 flex items-center justify-center text-[#176BFF] shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798] block">
                  HELOX POWER HQ
                </span>
                <span className="text-xs leading-relaxed block text-[#CBD5E1]">
                  {COMPANY.address}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right White Form Column */}
        <div className="md:col-span-7 p-7 sm:p-9 text-[#080B12] flex flex-col justify-center">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#176BFF] mx-auto" />
              <h3 className="font-sans text-2xl font-semibold">Message Received</h3>
              <p className="text-sm text-[#7D8798] max-w-sm mx-auto">
                Thank you, {fullName || "partner"}. A Helox Power solar engineer will
                contact you shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white px-7 py-3 text-sm font-medium transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="font-sans text-2xl font-semibold text-[#080B12]">
                  Send Us a Message
                </h3>
                <p className="text-xs sm:text-sm text-[#7D8798] mt-1">
                  Fill out the details below and an energy consultant will respond.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#080B12] font-semibold block mb-1.5">
                    FULL NAME *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Arvind Sharma"
                    className="w-full rounded-xl bg-[#F4F6FA] border border-[#E5E9F0] px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#080B12] font-semibold block mb-1.5">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. arvind@corporate.com"
                    className="w-full rounded-xl bg-[#F4F6FA] border border-[#E5E9F0] px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#080B12] font-semibold block mb-1.5">
                    CONTACT NUMBER *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full rounded-xl bg-[#F4F6FA] border border-[#E5E9F0] px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#080B12] font-semibold block mb-1.5">
                    SUBJECT *
                  </label>
                  <input
                    required
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Commercial Solar EPC"
                    className="w-full rounded-xl bg-[#F4F6FA] border border-[#E5E9F0] px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#080B12] font-semibold block mb-1.5">
                  YOUR MESSAGE *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your facility, current energy load, or any questions..."
                  className="w-full rounded-xl bg-[#F4F6FA] border border-[#E5E9F0] px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#5C6676] cursor-pointer select-none">
                <input
                  required
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="h-4 w-4 rounded border-[#E5E9F0] accent-[#176BFF]"
                />
                <span>
                  I agree to the privacy policy and consent to receiving consultation
                  emails.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white py-3.5 px-6 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shadow-[0_12px_28px_-8px_rgba(23,107,255,0.55)]"
              >
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
