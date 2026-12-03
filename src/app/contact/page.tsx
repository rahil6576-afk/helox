"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import ElectricBoltBackdrop from "@/components/ElectricBoltBackdrop";
import PageHeader from "@/components/PageHeader";
import { COMPANY } from "@/data/company";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="GET IN TOUCH"
        title="Contact"
        italicWord="Us"
        breadcrumb="CONTACT US"
        description="Reach our Gandhinagar headquarters for inverter enquiries, dealership partnerships, technical specifications, and project support."
      />

      <section className="bg-white text-[#080B12] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          {/* 2-Column Map + Dark Blue Solar Query Card (matching reference) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Interactive Google Map with Floating Address Card */}
            <div className="lg:col-span-6 relative min-h-[460px] sm:min-h-[540px] rounded-2xl overflow-hidden border border-[#E5E9F0] bg-[#F4F6FA] group">
              <iframe
                title="Helox Power Pvt. Ltd. Gandhinagar Location"
                src={`https://maps.google.com/maps?q=${COMPANY.coordinates.lat},${COMPANY.coordinates.lng}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none absolute inset-0 w-full h-full border-0"
              />
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Helox Power Pvt. Ltd. in Google Maps"
                className="absolute inset-0 z-[5] cursor-pointer"
              />

              {/* Floating Address Card (top-left) */}
              <div className="relative z-10 m-4 max-w-[290px] rounded-xl bg-white/95 backdrop-blur-md border border-[#E5E9F0] p-4 shadow-[0_14px_32px_-10px_rgba(8,11,18,0.25)] space-y-2.5">
                <h2 className="font-sans text-sm font-semibold text-[#080B12]">
                  {COMPANY.legalName}
                </h2>
                <p className="text-xs text-[#5C6676] leading-relaxed">
                  {COMPANY.address}
                </p>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white px-4 py-1.5 text-xs font-medium transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Open in Maps
                </a>
              </div>
            </div>

            {/* Right: Rounded Query Form Card with 3D Electric Lightning SVG Backdrop */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#060B17] text-white p-7 sm:p-10 flex flex-col justify-center">
              <ElectricBoltBackdrop />

              <div className="relative z-10 space-y-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#BFE0F0] text-[#080B12] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    ASK US
                  </span>
                  <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-[-0.02em]">
                    Contact Us For Any Queries?
                  </h2>
                </div>

                {submitted ? (
                  <div className="py-10 space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-[#176BFF]" />
                    <h3 className="font-sans text-2xl font-semibold">Query Received</h3>
                    <p className="text-sm text-[#CBD5E1] max-w-md">
                      Thank you, {form.name || "partner"}. Our engineering team in
                      Gandhinagar will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                      }}
                      className="rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white px-6 py-2.5 text-xs font-mono uppercase tracking-[0.14em]"
                    >
                      Send Another Query
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-white/90 block mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Enter your fullname"
                          className="w-full rounded-full bg-white px-5 py-3 text-base sm:text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#176BFF]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-white/90 block mb-1.5">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="Enter your email address"
                          className="w-full rounded-full bg-white px-5 py-3 text-base sm:text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#176BFF]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-white/90 block mb-1.5">
                          Contact Number
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="Enter your contact number"
                          className="w-full rounded-full bg-white px-5 py-3 text-base sm:text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#176BFF]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-white/90 block mb-1.5">
                          Subject
                        </label>
                        <input
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          placeholder="Enter your subject"
                          className="w-full rounded-full bg-white px-5 py-3 text-base sm:text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#176BFF]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-white/90 block mb-1.5">
                        Your Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Write your message or inquiry here..."
                        className="w-full rounded-2xl bg-white px-5 py-3.5 text-base sm:text-sm text-[#080B12] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#176BFF]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="hx-pill-effect [--hx-pill-fill:#176BFF] inline-flex items-center gap-2 rounded-full bg-[#080B12] text-white px-7 py-3 text-sm font-medium transition-colors shadow-lg"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Direct Contact Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <a
              href={COMPANY.phoneHref}
              className="border border-[#E5E9F0] p-6 flex items-center gap-4 hover:border-[#176BFF] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#176BFF] shrink-0" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798] block">
                  PHONE
                </span>
                <span className="font-mono text-sm text-[#080B12]">{COMPANY.phone}</span>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY.emailInfo}`}
              className="border border-[#E5E9F0] p-6 flex items-center gap-4 hover:border-[#176BFF] transition-colors"
            >
              <Mail className="w-5 h-5 text-[#176BFF] shrink-0" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798] block">
                  EMAIL
                </span>
                <span className="font-mono text-sm text-[#080B12]">{COMPANY.emailInfo}</span>
              </div>
            </a>

            <div className="border border-[#E5E9F0] p-6 flex items-center gap-4">
              <Clock className="w-5 h-5 text-[#176BFF] shrink-0" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798] block">
                  OFFICE HOURS
                </span>
                <span className="font-mono text-sm text-[#080B12]">{COMPANY.hours}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
