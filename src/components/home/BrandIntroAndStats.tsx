"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import { CONFIGURABLE_STATS } from "@/data/company";
import MagneticButton from "@/components/MagneticButton";

export default function BrandIntroAndStats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.from(".intro-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      // Count-up animation ONLY once when stats enter viewport
      const counters = document.querySelectorAll<HTMLElement>("[data-count-target]");
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.countTarget || "0");
        const decimals = target % 1 !== 0 ? 1 : 0;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="brand-introduction"
      ref={sectionRef}
      className="bg-white text-[#080B12] py-24 lg:py-36 border-b border-[#E5E9F0]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Brand Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Large Installation Image + Overlapping Supporting Inverter Image */}
          <div className="lg:col-span-6 relative">
            <div className="intro-reveal relative aspect-[4/3] w-full overflow-hidden border border-[#E5E9F0] bg-[#EAF2FF]">
              <Image
                src="/assets/scenes/residential-solar.jpg"
                alt="Helox Power Residential Solar Installation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Overlapping smaller supporting image */}
            <div className="intro-reveal hidden sm:flex flex-col justify-between absolute -bottom-10 -right-6 lg:-right-10 w-56 lg:w-64 bg-white border border-[#E5E9F0] p-5 shadow-[0_24px_60px_-15px_rgba(8,11,18,0.14)]">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                <span>HARDWARE</span>
                <span className="text-[#176BFF]">GRID-TIE</span>
              </div>
              <div className="my-4 flex justify-center">
                <Image
                  src="/assets/products/x1-mini-g4.webp"
                  alt="Helox X1 Mini G4 Inverter"
                  width={160}
                  height={160}
                  className="h-28 w-auto object-contain"
                />
              </div>
              <p className="font-mono text-[11px] text-[#080B12]">
                X1 &amp; X3 SERIES • 1.2 kW – 60 kW
              </p>
            </div>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-8 space-y-8">
            <div className="intro-reveal space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                [02] BRAND INTRODUCTION
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em] text-[#080B12]">
                Energy solutions.{" "}
                <span className="italic text-[#101B32]">Engineered with purpose.</span>
              </h2>
            </div>

            <p className="intro-reveal text-base sm:text-lg text-[#7D8798] leading-relaxed">
              Helox Power provides a versatile range of on-grid solar inverters engineered across
              India for residential, commercial, and industrial environments. Our lineup spans from
              compact 1.2 kW single-phase units for modern homes to high-capacity 60 kW+ three-phase
              systems built for demanding industrial operations.
            </p>

            <div className="intro-reveal grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#E5E9F0]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#080B12]">
                  PRECISION CONVERSION
                </p>
                <p className="text-sm text-[#7D8798] mt-1.5 leading-relaxed">
                  High-efficiency MPPT tracking with low start-up voltages to harvest energy across
                  varying irradiance.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#080B12]">
                  BUILT FOR INDIAN GRIDS
                </p>
                <p className="text-sm text-[#7D8798] mt-1.5 leading-relaxed">
                  IP66 weatherproof protection, integrated Type II SPD, and real-time remote
                  diagnostics.
                </p>
              </div>
            </div>

            <div className="intro-reveal pt-2">
              <MagneticButton href="/about" variant="secondary">
                ABOUT HELOX POWER
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Animated Statistics Row (Configurable & Verified-Only) */}
        <div className="mt-24 lg:mt-32 pt-12 border-t border-[#E5E9F0]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                VERIFIED TELEMETRY &amp; SCALE
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#080B12] mt-2">
                Measured engineering benchmarks.
              </h3>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798]">
              FIGURES SUBJECT TO PUBLISHED DATASHEETS
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E5E9F0] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E9F0]">
            {CONFIGURABLE_STATS.map((stat) => (
              <div key={stat.id} className="p-7 lg:p-9 bg-white flex flex-col justify-between min-h-[176px]">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
                  {stat.label}
                </span>

                {stat.verified && stat.value !== null ? (
                  <div className="mt-6">
                    <div className="flex items-baseline gap-1">
                      <span
                        data-count-target={stat.value}
                        className="font-serif text-5xl lg:text-6xl text-[#080B12] tabular-nums"
                      >
                        0
                      </span>
                      {stat.suffix && (
                        <span className="font-serif text-3xl text-[#176BFF]">{stat.suffix}</span>
                      )}
                    </div>
                    {stat.unit && (
                      <p className="font-mono text-[11px] text-[#7D8798] mt-2">{stat.unit}</p>
                    )}
                  </div>
                ) : (
                  <div className="mt-6 space-y-2">
                    <span className="inline-block px-2.5 py-1 bg-[#EAF2FF] text-[#176BFF] font-mono text-[10px] uppercase tracking-[0.14em]">
                      CONFIGURABLE PLACEHOLDER
                    </span>
                    <p className="font-mono text-xs text-[#7D8798]">{stat.pendingMessage}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
