"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const FAQS = [
  {
    q: "What inverter capacities does Helox Power manufacture?",
    a: "Helox Power offers grid-tie solar inverters ranging from 1.2 kW – 6 kW single-phase models (X1 Mini G4, X1 Boost G4) for residential rooftops up to 3 kW – 60 kW three-phase models (X3 MIC G2, X3 Pro G2, X3 MGA – G2) for commercial and industrial plants.",
  },
  {
    q: "How does 50V low start-up voltage benefit my solar system?",
    a: "A 50V start-up threshold allows the inverter to wake up earlier in the morning and stay connected later into the evening compared to higher-voltage units, capturing more daily energy under low-irradiance conditions.",
  },
  {
    q: "Are Helox inverters built for outdoor Indian weather conditions?",
    a: "Yes. Helox inverters feature IP66 weatherproof enclosures, integrated Type II surge protection (SPD), and wide operating temperature ranges engineered for Indian heat, dust, and monsoon humidity.",
  },
  {
    q: "How do I monitor inverter performance remotely?",
    a: "Every Helox grid-tie inverter supports real-time cloud telemetry via Wi-Fi/monitoring dongles, giving owners and EPC partners instant visibility into live generation, grid voltage, and string diagnostics.",
  },
  {
    q: "What warranty coverage comes with Helox Power inverters?",
    a: "Helox Power provides up to 10 years of warranty coverage on eligible inverter series, covering manufacturing defects, authorized labour expenses, and unit replacement terms as detailed in our Warranty Policy.",
  },
  {
    q: "How quickly are technical issues or complaints resolved?",
    a: "Complaints can be registered 24/7 online or by calling +91 7600 185 183. Our system generates an automatic ticket, our remote telemetry desk resolves most grid/firmware issues in one call, and persistent factory defects are backed by our 72-hour replacement terms.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white text-[#080B12] py-20 sm:py-24 lg:py-32 border-b border-[#E5E9F0]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Intro */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
            [10] FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-light leading-[1.05] tracking-[-0.02em]">
            Clear answers on{" "}
            <span className="italic text-[#176BFF]">Helox technology.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7D8798] leading-relaxed max-w-md">
            Everything homeowners, commercial facility managers, and EPC partners ask
            before sizing and commissioning a Helox Power grid-tie system.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="hx-pill-effect [--hx-pill-fill:#080B12] inline-flex items-center gap-2 rounded-full bg-[#176BFF] text-white px-6 py-3 text-xs font-mono uppercase tracking-[0.14em] transition-colors"
            >
              ASK AN ENGINEER
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Accordion List */}
        <div className="lg:col-span-7 divide-y divide-[#E5E9F0] border-t border-b border-[#E5E9F0]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-start justify-between gap-4 text-left group"
                >
                  <span className="font-sans text-lg sm:text-xl font-medium text-[#080B12] group-hover:text-[#176BFF] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`mt-1 h-7 w-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#176BFF] border-[#176BFF] text-white"
                        : "border-[#E5E9F0] text-[#080B12] group-hover:border-[#176BFF] group-hover:text-[#176BFF]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-10 text-sm sm:text-base text-[#5C6676] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
