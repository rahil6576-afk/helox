"use client";

import { useState } from "react";
import { WHY_HELOX } from "@/data/company";

export default function WhyHeloxSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      data-tech-section
      className="bg-white text-[#080B12] py-24 lg:py-32 border-b border-[#E5E9F0]"
    >
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              WHY HELOX POWER
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em]">
              Technology that makes a{" "}
              <span className="italic text-[#101B32]">difference.</span>
            </h2>
            <p className="text-base text-[#7D8798] leading-relaxed max-w-md">
              Five core engineering pillars power every single-phase and three-phase inverter we
              deploy across India.
            </p>

            {/* Active Pillar Spotlight Panel */}
            <div className="mt-8 p-7 bg-[#080B12] text-white border border-[#101B32] space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#176BFF]">{WHY_HELOX[active].tag}</span>
                <span className="text-white/60">PILLAR {WHY_HELOX[active].index}</span>
              </div>
              <div className="font-serif text-3xl sm:text-4xl text-[#EAF2FF]">
                {WHY_HELOX[active].metric}
              </div>
              <p className="text-sm text-[#7D8798] leading-relaxed">
                {WHY_HELOX[active].description}
              </p>
            </div>
          </div>

          {/* Right: Architectural List (Non-repetitive interactive rows) */}
          <div className="lg:col-span-7 divide-y divide-[#E5E9F0] border-t border-b border-[#E5E9F0]">
            {WHY_HELOX.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActive(idx)}
                  onMouseEnter={() => setActive(idx)}
                  className={`w-full text-left py-7 px-4 sm:px-6 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isSelected ? "bg-[#EAF2FF]/60" : "bg-white hover:bg-[#EAF2FF]/25"
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`font-mono text-xs pt-1 transition-colors ${
                        isSelected ? "text-[#176BFF]" : "text-[#7D8798]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#080B12]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#7D8798] mt-1.5 max-w-lg leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 sm:text-right pl-9 sm:pl-0">
                    <span
                      className={`inline-block font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 border transition-colors ${
                        isSelected
                          ? "border-[#176BFF] bg-[#176BFF] text-white"
                          : "border-[#E5E9F0] text-[#101B32]"
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
