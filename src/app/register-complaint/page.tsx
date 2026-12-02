"use client";

import { useState } from "react";
import { CheckCircle2, Phone, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { COMPANY } from "@/data/company";

export default function RegisterComplaintPage() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    location: "",
    contactNumber: "",
    inverterCapacity: "",
    email: "",
    serialNumber: "",
    remarks: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `HX-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generated);
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="24/7 COMPLAINT REGISTRATION"
        title="Register a"
        italicWord="service ticket."
        breadcrumb="REGISTER COMPLAINT"
        description="Submit your inverter capacity, serial number, and location details to generate an automatic service ticket with our engineering team."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 bg-[#080B12] text-white space-y-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#176BFF]">
                DIRECT COMPLAINT HELPLINE
              </span>
              <h2 className="font-serif text-3xl">Immediate Assistance</h2>
              <p className="text-sm text-[#7D8798] leading-relaxed">
                Once registered, an automatic ticket is created and routed to both you and our
                service engineering desk for remote telemetry review.
              </p>
              <div className="space-y-3 pt-4 border-t border-white/10 font-mono text-xs">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2.5 text-white hover:text-[#176BFF]"
                >
                  <Phone className="w-4 h-4 text-[#176BFF]" />
                  {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.emailSupport}`}
                  className="flex items-center gap-2.5 text-white hover:text-[#176BFF]"
                >
                  <Mail className="w-4 h-4 text-[#176BFF]" />
                  {COMPANY.emailSupport}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {submitted ? (
              <div className="border border-[#176BFF] bg-[#EAF2FF]/45 p-10 space-y-5">
                <CheckCircle2 className="w-10 h-10 text-[#176BFF]" />
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[#176BFF]">
                  TICKET GENERATED • {ticketId}
                </span>
                <h2 className="font-serif text-4xl text-[#080B12]">
                  Complaint logged successfully.
                </h2>
                <p className="text-base text-[#7D8798] leading-relaxed max-w-xl">
                  Thank you, {form.firstName}. Our engineering desk has received your ticket for{" "}
                  <strong className="text-[#080B12]">{form.inverterCapacity}</strong> (Serial:{" "}
                  <span className="font-mono">{form.serialNumber}</span>). For urgent escalation,
                  call {COMPANY.phone} or email {COMPANY.emailSupport} with reference{" "}
                  <span className="font-mono">{ticketId}</span>.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <MagneticButton
                    onClick={() => setSubmitted(false)}
                    variant="secondary"
                  >
                    SUBMIT ANOTHER TICKET
                  </MagneticButton>
                  <MagneticButton
                    href={`mailto:${COMPANY.emailSupport}?subject=Service%20Ticket%20${ticketId}&body=Serial:%20${encodeURIComponent(
                      form.serialNumber
                    )}%0ACapacity:%20${encodeURIComponent(
                      form.inverterCapacity
                    )}%0ALocation:%20${encodeURIComponent(form.location)}%0ARemarks:%20${encodeURIComponent(
                      form.remarks
                    )}`}
                    variant="primary"
                  >
                    EMAIL COPY TO SUPPORT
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
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="City, State"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.contactNumber}
                      onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Inverter Capacity *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.inverterCapacity}
                      onChange={(e) => setForm({ ...form, inverterCapacity: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                      placeholder="e.g. X3 Pro G2 — 15 kW"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                      Serial Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.serialNumber}
                      onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
                      className="w-full border border-[#E5E9F0] px-4 py-3 text-sm font-mono focus:outline-none focus:border-[#176BFF]"
                      placeholder="Inverter S/N"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798] mb-2">
                    Remarks / Issue Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.remarks}
                    onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                    className="w-full border border-[#E5E9F0] px-4 py-3 text-sm focus:outline-none focus:border-[#176BFF]"
                    placeholder="Describe any fault code, grid condition, or observation..."
                  />
                </div>

                <MagneticButton type="submit" variant="primary">
                  SUBMIT COMPLAINT TICKET
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
