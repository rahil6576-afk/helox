"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { COMPANY } from "@/data/company";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    interested: "Single Phase",
    quantity: "0-10",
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
        title="Let's connect on"
        italicWord="your solar project."
        breadcrumb="CONTACT US"
        description="Reach our Gandhinagar headquarters for inverter enquiries, dealership partnerships, technical specifications, and project support."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Verified Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 sm:p-10 bg-[#080B12] text-white space-y-8">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#176BFF]">
                  HEADQUARTERS
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl mt-2">{COMPANY.legalName}</h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#176BFF] shrink-0 mt-1" />
                  <div>
                    <p className="text-white/90 leading-relaxed">{COMPANY.address}</p>
                    <a
                      href={COMPANY.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#176BFF] hover:text-white mt-2"
                    >
                      Get Direction <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <a href={COMPANY.phoneHref} className="font-mono hover:text-[#176BFF]">
                    {COMPANY.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <div className="font-mono space-y-1">
                    <a href={`mailto:${COMPANY.emailInfo}`} className="block hover:text-[#176BFF]">
                      {COMPANY.emailInfo}
                    </a>
                    <a href={`mailto:${COMPANY.emailSupport}`} className="block text-[#7D8798] hover:text-white">
                      {COMPANY.emailSupport}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <span className="font-mono text-[#7D8798]">{COMPANY.hours}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#EAF2FF] hover:text-[#176BFF]"
                >
                  WhatsApp Direct Support <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#176BFF] bg-[#EAF2FF]/45 p-10 space-y-5">
                <CheckCircle2 className="w-10 h-10 text-[#176BFF]" />
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[#176BFF]">
                  ENQUIRY RECEIVED
                </span>
                <h2 className="font-serif text-4xl text-[#080B12]">
                  Thank you for connecting with Helox Power.
                </h2>
                <p className="text-base text-[#7D8798] leading-relaxed">
                  Our sales engineering team will reach out regarding your{" "}
                  <strong className="text-[#080B12]">{form.interested}</strong> requirement (
                  {form.quantity} units). You can also send this enquiry directly via email or call{" "}
                  {COMPANY.phone}.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <MagneticButton onClick={() => setSubmitted(false)} variant="secondary">
                    NEW ENQUIRY
                  </MagneticButton>
                  <MagneticButton
                    href={`mailto:${COMPANY.emailInfo}?subject=Product%20Enquiry%20-%20${encodeURIComponent(
                      form.interested
                    )}&body=Name:%20${encodeURIComponent(form.name)}%0ACompany:%20${encodeURIComponent(
                      form.company
                    )}%0APhone:%20${encodeURIComponent(form.phone)}%0AQuantity:%20${encodeURIComponent(
                      form.quantity
                    )}%0AMessage:%20${encodeURIComponent(form.message)}`}
                    variant="primary"
                  >
                    SEND VIA EMAIL CLIENT
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border border-[#E5E9F0] p-8 sm:p-10 space-y-6 bg-white"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="Full Name"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="Organization Name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Interested In
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {["Single Phase", "Three Phase"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm({ ...form, interested: opt })}
                          className={`py-3 px-3 border font-mono text-xs uppercase tracking-wider transition-colors ${
                            form.interested === opt
                              ? "border-[#176BFF] bg-[#EAF2FF] text-[#176BFF]"
                              : "border-[#E5E9F0] text-[#7D8798]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Quantity
                    </label>
                    <select
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#176BFF]"
                    >
                      {["0-10", "10-50", "50-100", "500+"].map((q) => (
                        <option key={q} value={q}>
                          {q} Units
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                    placeholder="Share your capacity requirements or project timeline..."
                  />
                </div>

                <MagneticButton type="submit" variant="primary">
                  SEND MESSAGE
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
