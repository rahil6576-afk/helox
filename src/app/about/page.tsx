import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { COMPANY, WHY_HELOX } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Helox Power Pvt. Ltd., an Indian solar inverter and energy technology company headquartered in Gandhinagar, Gujarat.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="ABOUT HELOX POWER"
        title="Energy solutions."
        italicWord="Engineered with purpose."
        breadcrumb="ABOUT US"
        description="Helox Power delivers dependable grid-tie solar inverter technology across India—supporting the transition to clean, reliable energy for homes, businesses, and industry."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-[#E5E9F0] bg-[#101B32]">
            <Image
              src="/assets/scenes/engineering-telemetry.jpg"
              alt="Helox Power Engineering Facility"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              COMPANY OVERVIEW
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04]">
              Precision power conversion for Indian grids.
            </h2>
            <p className="text-base text-[#7D8798] leading-relaxed">
              Headquartered in Gandhinagar, Gujarat, {COMPANY.legalName} provides a versatile range
              of grid-tie solar inverters spanning 1.2 kW single-phase units for residential rooftops
              up to 60 kW three-phase systems for industrial facilities.
            </p>
            <p className="text-base text-[#7D8798] leading-relaxed">
              Every Helox inverter is backed by real-time remote monitoring, 24/7 complaint
              registration, field engineering support, and a structured warranty framework designed
              for long-term reliability.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E5E9F0]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                  REGISTERED OFFICE
                </span>
                <p className="text-sm text-[#080B12] mt-1">{COMPANY.shortAddress}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                  OPERATING HOURS
                </span>
                <p className="text-sm text-[#080B12] mt-1">{COMPANY.hours}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <MagneticButton href="/single-phase" variant="primary">
                EXPLORE PRODUCTS
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="/contact" variant="secondary">
                CONTACT US
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EAF2FF]/40 py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              ENGINEERING PILLARS
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#080B12]">
              Why partners choose Helox Power.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_HELOX.map((item) => (
              <div key={item.index} className="bg-white border border-[#E5E9F0] p-8 space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-[#176BFF]">{item.tag}</span>
                  <span className="text-[#7D8798]">{item.index}</span>
                </div>
                <h3 className="font-serif text-3xl text-[#080B12]">{item.title}</h3>
                <p className="text-sm text-[#7D8798] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
