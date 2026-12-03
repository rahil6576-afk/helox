import type { Metadata } from "next";
import { CheckCircle2, XCircle, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { WARRANTY_COVERED, WARRANTY_EXCLUDED } from "@/data/company";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description:
    "Helox Power solar inverter warranty coverage, 10-year performance & software backing, replacement terms, and exclusions.",
};

export default function WarrantyPage() {
  return (
    <>
      <PageHeader
        eyebrow="WARRANTY POLICY"
        title="Built for reliability."
        italicWord="Backed for years."
        breakLine
        breadcrumb="WARRANTY"
        description="Transparent coverage for material factory defects, efficiency guarantees, replacement components, and authorized service labour."
      />

      <section className="bg-white text-[#080B12] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-12 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="/register-complaint" variant="primary">
            REGISTER A WARRANTY CLAIM
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton href="/contact" variant="secondary">
            CONTACT SUPPORT DESK
          </MagneticButton>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* What Warranty Covers */}
          <div className="border border-[#E5E9F0] p-8 sm:p-10 space-y-6">
            <div className="pb-4 border-b border-[#E5E9F0]">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#176BFF]">
                COVERAGE INCLUDED
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-1">What Warranty Covers</h2>
            </div>

            <div className="space-y-6">
              {WARRANTY_COVERED.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-[#176BFF] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-base text-[#080B12]">{item.title}</h3>
                    <p className="text-sm text-[#7D8798] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What Warranty Does NOT Cover */}
          <div className="border border-[#E5E9F0] bg-[#EAF2FF]/25 p-8 sm:p-10 space-y-6">
            <div className="pb-4 border-b border-[#E5E9F0]">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D8798]">
                EXCLUSIONS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-1">
                What Warranty Does Not Cover
              </h2>
            </div>

            <div className="space-y-6">
              {WARRANTY_EXCLUDED.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <XCircle className="w-5 h-5 text-[#7D8798] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-base text-[#080B12]">{item.title}</h3>
                    <p className="text-sm text-[#7D8798] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
