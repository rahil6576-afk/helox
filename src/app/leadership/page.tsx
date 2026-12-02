import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Cpu, Globe2, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the engineering, operations, and regional leadership guiding Helox Power Pvt. Ltd. across India.",
};

const LEADERSHIP_PILLARS = [
  {
    index: "01",
    role: "Executive & Corporate Governance",
    location: "Gandhinagar HQ, Gujarat",
    icon: ShieldCheck,
    summary:
      "Directing long-term product strategy, BIS/grid compliance, partner ecosystems, and sustainable manufacturing standards from our Shreedhar Aurum headquarters.",
  },
  {
    index: "02",
    role: "Power Electronics & Telemetry R&D",
    location: "Engineering Control Center",
    icon: Cpu,
    summary:
      "Leading MPPT algorithm tuning, IP66 thermal-mechanical design, and real-time cloud telemetry diagnostics engineered for extreme Indian grid and ambient conditions.",
  },
  {
    index: "03",
    role: "Pan-India Field Service & Warranty",
    location: "National Service Desk",
    icon: Users,
    summary:
      "Overseeing 24/7 complaint intake, auto-ticketing, one-call remote resolution, rapid on-site field visits, and our 72-hour replacement commitment.",
  },
  {
    index: "04",
    role: "Regional & State Commercial Heads",
    location: "West • North • Pan-India",
    icon: Globe2,
    summary:
      "Driving residential, commercial, and industrial solar inverter adoption alongside EPC partners, distributors, and renewable energy expos nationwide.",
  },
];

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
              src="/assets/scenes/engineering-control.jpg"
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

      {/* Leadership Divisions */}
      <section className="bg-[#EAF2FF]/40 text-[#080B12] py-16 sm:py-20 lg:py-28 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              ORGANIZATIONAL STRUCTURE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
              Four pillars driving every deployment.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="bg-white border border-[#E5E9F0] p-7 sm:p-9 space-y-5 hover:border-[#176BFF] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 border border-[#E5E9F0] bg-[#EAF2FF]/60 flex items-center justify-center text-[#176BFF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#7D8798]">{item.index}</span>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#176BFF]">
                      {item.location}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#080B12] mt-1">
                      {item.role}
                    </h3>
                  </div>

                  <p className="text-sm text-[#7D8798] leading-relaxed">{item.summary}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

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
