import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import LeadershipGrid from "@/components/LeadershipGrid";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the engineering, operations, and regional leadership guiding Helox Power Pvt. Ltd. across India.",
};

const GUIDING_PRINCIPLES = [
  {
    title: "Engineering Accountability",
    description:
      "Every X1 and X3 inverter series is backed by verifiable efficiency benchmarks, transparent datasheets, and structured up-to-10-year warranty terms.",
  },
  {
    title: "Service-First Culture",
    description:
      "Leadership measures success by uptime in the field—combining remote diagnostics with responsive state and regional engineering teams.",
  },
  {
    title: "Collaborative Growth",
    description:
      "We empower fresh engineers, field technicians, and seasoned solar leaders alike to build India's clean energy infrastructure together.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="HELOX POWER LEADERSHIP"
        title="Guided by engineering"
        italicWord="and accountability."
        breadcrumb="LEADERSHIP"
        description={`At ${COMPANY.legalName}, our leadership team unites power-electronics engineering, national field service operations, and regional partner support across India.`}
      />

      {/* Executive Overview */}
      <section className="bg-white text-[#080B12] py-16 sm:py-20 lg:py-28 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-[#E5E9F0] bg-[#101B32]">
            <Image
              src="/assets/scenes/engineering-telemetry.jpg"
              alt="Helox Power Leadership & Telemetry Operations"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              LEADERSHIP PHILOSOPHY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.06]">
              Built for long-term grid reliability across India.
            </h2>
            <p className="text-sm sm:text-base text-[#7D8798] leading-relaxed">
              Operating from our corporate headquarters in Kudasan, Gandhinagar, Helox Power&apos;s
              leadership structure pairs deep inverter engineering expertise with boots-on-the-ground
              regional and state heads.
            </p>
            <p className="text-sm sm:text-base text-[#7D8798] leading-relaxed">
              From single-phase residential rooftops to 60 kW industrial solar arrays, our teams
              stay directly accountable for product performance, partner enablement, and 24/7
              after-sales support.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <MagneticButton href="/careers" variant="primary">
                JOIN OUR TEAM <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="/about" variant="secondary">
                ABOUT HELOX POWER
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Grid with Interactive Helox Detail Cards */}
      <LeadershipGrid />

      {/* Guiding Principles */}
      <section className="bg-[#080B12] text-white py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                CULTURE &amp; VALUES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
                How our teams lead in the field.
              </h2>
            </div>
            <MagneticButton href="/contact" variant="primary">
              CONNECT WITH LEADERSHIP <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUIDING_PRINCIPLES.map((principle, idx) => (
              <div
                key={principle.title}
                className="border border-white/10 bg-[#101B32]/45 p-7 space-y-4"
              >
                <span className="font-mono text-xs text-[#176BFF]">0{idx + 1}</span>
                <h3 className="font-serif text-2xl text-white">{principle.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
