"use client";

import Image from "next/image";
import { COMPANY } from "@/data/company";

const HELOX_MARQUEE_SLOTS = Array.from({ length: 12 }, (_, idx) => idx);

export default function TrustedMarqueeSection() {
  return (
    <section className="bg-white text-[#080B12] py-16 sm:py-20 border-b border-[#E5E9F0] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF2FF] border border-[#176BFF]/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#176BFF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#176BFF]" />
          TRUSTED ACROSS SECTORS
        </span>

        <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#080B12]">
          Trusted by Businesses Across India
        </h2>

        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#7D8798] leading-relaxed">
          From family homes to large industrial plants, organizations across sectors rely
          on Helox Power for dependable solar energy solutions.
        </p>
      </div>

      {/* Infinite Helox-Only Logo Marquee with Subtle Connecting Line & Hover Illumination */}
      <div className="relative mt-12">
        {/* Subtle horizontal electrical bus connecting partner logos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#176BFF]/18 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/4 w-32 top-1/2 -translate-y-1/2 h-[1.5px] bg-gradient-to-r from-transparent via-[#176BFF]/55 to-transparent animate-pulse"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="hx-marquee-track items-center">
          {HELOX_MARQUEE_SLOTS.map((slot) => (
            <div
              key={slot}
              className="group relative shrink-0 px-8 sm:px-12 py-3 flex flex-col items-center justify-center opacity-85 hover:opacity-100 transition-opacity"
            >
              <Image
                src={COMPANY.logos.darkText}
                alt="Helox Power"
                width={150}
                height={44}
                className="relative z-10 h-9 sm:h-11 w-auto object-contain"
              />
              {/* Subtle connecting path illumination on logo hover */}
              <span
                aria-hidden="true"
                className="mt-2 h-[1.5px] w-0 bg-gradient-to-r from-transparent via-[#176BFF] to-transparent group-hover:w-full transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
