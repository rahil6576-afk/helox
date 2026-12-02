import type { Metadata } from "next";
import { ArrowUpRight, Phone, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { COMPANY, SUPPORT_STEPS } from "@/data/company";

export const metadata: Metadata = {
  title: "After-Sales Support",
  description:
    "24/7 complaint registration, automatic ticket generation, remote monitoring, field engineer visits, and 72-hour replacement terms.",
};

export default function SupportPage() {
  return (
    <>
      <PageHeader
        eyebrow="AFTER-SALES SUPPORT"
        title="Support that"
        italicWord="stays with you."
        breadcrumb="SUPPORT"
        description="Structured five-stage service architecture combining real-time remote telemetry, field engineering, and rapid replacement backing."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUPPORT_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-8 border border-[#E5E9F0] bg-white hover:border-[#176BFF] transition-colors space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl text-[#176BFF]">{s.step}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                    {s.subtitle}
                  </span>
                </div>
                <h2 className="font-serif text-3xl text-[#080B12]">{s.title}</h2>
                <p className="text-sm text-[#7D8798] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#080B12] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                DIRECT ENGINEERING DESK
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl">
                Need immediate technical assistance?
              </h3>
              <div className="flex flex-wrap gap-6 pt-2 font-mono text-xs text-[#EAF2FF]">
                <a href={COMPANY.phoneHref} className="inline-flex items-center gap-2 hover:text-[#176BFF]">
                  <Phone className="w-4 h-4 text-[#176BFF]" />
                  {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.emailSupport}`}
                  className="inline-flex items-center gap-2 hover:text-[#176BFF]"
                >
                  <Mail className="w-4 h-4 text-[#176BFF]" />
                  {COMPANY.emailSupport}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <MagneticButton href="/register-complaint" variant="primary">
                REGISTER COMPLAINT
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="/warranty" variant="dark">
                VIEW WARRANTY POLICY
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
