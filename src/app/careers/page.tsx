"use client";

import { useState } from "react";
import { CheckCircle2, ArrowUpRight, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { CAREER_OPENINGS, COMPANY } from "@/data/company";

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(CAREER_OPENINGS[0].role);
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="CAREERS AT HELOX POWER"
        title="Join our team and"
        italicWord="accelerate your career."
        breadcrumb="CAREERS"
        description="Welcome to Helox Power. We are a leading provider of high-quality solar inverters across India, committed to delivering sustainable & reliable energy solutions. At Helox Power, we prioritize a culture of collaboration, growth, & excellence."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                VACANCIES OPEN
              </span>
              <h2 className="font-serif text-4xl mt-1">Current Opportunities</h2>
            </div>

            <div className="divide-y divide-[#E5E9F0] border-t border-b border-[#E5E9F0]">
              {CAREER_OPENINGS.map((job) => {
                const isSelected = selectedRole === job.role;
                return (
                  <div
                    key={job.role}
                    onClick={() => {
                      setSelectedRole(job.role);
                      setSubmitted(false);
                    }}
                    className={`py-6 px-4 -mx-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-all duration-300 border-l-4 ${
                      isSelected
                        ? "bg-[#EAF2FF]/80 border-l-[#176BFF]"
                        : "border-l-transparent hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3
                          className={`font-serif text-2xl transition-colors ${
                            isSelected ? "text-[#176BFF] font-semibold" : "text-[#080B12]"
                          }`}
                        >
                          {job.role}
                        </h3>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#176BFF] text-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                            SELECTED FOR FORM <ArrowRight className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-3 mt-1.5 font-mono text-xs text-[#7D8798]">
                        <span>Candidates: {job.positions}</span>
                        <span>•</span>
                        <span>{job.experience}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRole(job.role);
                        setSubmitted(false);
                      }}
                      className={`hx-pill-effect shrink-0 rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] border transition-colors ${
                        isSelected
                          ? "[--hx-pill-fill:#080B12] bg-[#176BFF] text-white border-[#176BFF]"
                          : "[--hx-pill-fill:#176BFF] border-[#E5E9F0] bg-white text-[#080B12] hover:text-white hover:border-[#176BFF]"
                      }`}
                    >
                      {isSelected ? "APPLYING NOW" : "APPLY NOW"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-2 border-[#176BFF]/30 p-8 bg-[#EAF2FF]/45 sticky top-28 space-y-6 shadow-[0_20px_50px_-24px_rgba(23,107,255,0.25)]">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#176BFF]">
                  APPLICATION FORM
                </span>
                <h3 className="font-serif text-3xl text-[#080B12]">Apply for Designation</h3>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#176BFF] text-white px-4 py-1.5 text-xs font-mono uppercase tracking-[0.12em]">
                  {selectedRole}
                </div>
              </div>

              {submitted ? (
                <div className="space-y-4 py-4">
                  <CheckCircle2 className="w-8 h-8 text-[#176BFF]" />
                  <p className="text-sm text-[#080B12]">
                    Your interest for <strong>{selectedRole}</strong> has been prepared. You can
                    also send your CV directly to{" "}
                    <a
                      href={`mailto:${COMPANY.emailInfo}?subject=Application%20for%20${encodeURIComponent(
                        selectedRole
                      )}`}
                      className="text-[#176BFF] underline"
                    >
                      {COMPANY.emailInfo}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    className="w-full border border-[#E5E9F0] bg-white px-4 py-3 text-base sm:text-sm focus:outline-none focus:border-[#176BFF]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    className="w-full border border-[#E5E9F0] bg-white px-4 py-3 text-base sm:text-sm focus:outline-none focus:border-[#176BFF]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    className="w-full border border-[#E5E9F0] bg-white px-4 py-3 text-base sm:text-sm focus:outline-none focus:border-[#176BFF]"
                  />
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#7D8798] mb-1.5">
                      Upload CV (PDF / DOCX)
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="w-full text-xs font-mono text-[#7D8798] file:mr-4 file:py-2 file:px-4 file:border file:border-[#E5E9F0] file:bg-white file:text-[#080B12]"
                    />
                  </div>
                  <MagneticButton type="submit" variant="primary" className="w-full">
                    SUBMIT APPLICATION <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
