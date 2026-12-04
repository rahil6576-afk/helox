"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import { CONFIGURABLE_STATS } from "@/data/company";
import MagneticButton from "@/components/MagneticButton";
import { updateParticleEngineState } from "@/lib/particleEngine";

function BenchmarkIllustration({
  id,
  active,
  delayMs,
}: {
  id: string;
  active: boolean;
  delayMs: number;
}) {
  const strokeDelay = `${delayMs + 420}ms`;

  if (id === "inverter-models") {
    // Technical line illustration of a solar inverter
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
        <rect
          x="8"
          y="6"
          width="24"
          height="26"
          rx="2.5"
          stroke="#347BEA"
          strokeWidth="1.35"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
        <rect
          x="13"
          y="11"
          width="14"
          height="7"
          rx="1"
          stroke="#347BEA"
          strokeWidth="1.2"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
        <path
          d="M15 24 L21 24 M15 27 L25 27 M14 32 L14 36 M26 32 L26 36"
          stroke="#347BEA"
          strokeWidth="1.3"
          strokeLinecap="round"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
      </svg>
    );
  }

  if (id === "peak-efficiency") {
    // Circular efficiency gauge with 98.5% SVG progress ring
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="15"
          stroke="#E5E9F0"
          strokeWidth="2.2"
        />
        <circle
          cx="20"
          cy="20"
          r="15"
          stroke="#347BEA"
          strokeWidth="2.2"
          strokeLinecap="round"
          pathLength={100}
          transform="rotate(-90 20 20)"
          className={active ? "hx-energy-ring" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
        <path
          d="M21.5 13.5 L17 20.5 H20.5 L18.5 26.5 L23 19.5 H19.5 Z"
          stroke="#347BEA"
          strokeWidth="1.2"
          strokeLinejoin="round"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
      </svg>
    );
  }

  if (id === "customers") {
    // Connected customer network icon
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
        <path
          d="M20 14 L10 28 M20 14 L30 28 M10 28 L30 28"
          stroke="#347BEA"
          strokeWidth="1.2"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
        <circle
          cx="20"
          cy="11"
          r="3.5"
          fill="#FFFFFF"
          stroke="#347BEA"
          strokeWidth="1.35"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
        <circle
          cx="10"
          cy="29"
          r="3.5"
          fill="#FFFFFF"
          stroke="#347BEA"
          strokeWidth="1.35"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
        <circle
          cx="30"
          cy="29"
          r="3.5"
          fill="#FFFFFF"
          stroke="#347BEA"
          strokeWidth="1.35"
          pathLength={100}
          className={active ? "hx-energy-stroke" : "opacity-0"}
          style={{ animationDelay: strokeDelay }}
        />
      </svg>
    );
  }

  // Completed Projects: Solar installation illustration
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
      <circle
        cx="29"
        cy="10"
        r="3.2"
        stroke="#347BEA"
        strokeWidth="1.3"
        pathLength={100}
        className={active ? "hx-energy-stroke" : "opacity-0"}
        style={{ animationDelay: strokeDelay }}
      />
      <path
        d="M8 29 L13 17 H30 L25 29 Z"
        stroke="#347BEA"
        strokeWidth="1.35"
        strokeLinejoin="round"
        pathLength={100}
        className={active ? "hx-energy-stroke" : "opacity-0"}
        style={{ animationDelay: strokeDelay }}
      />
      <path
        d="M10.5 23 H27.5 M19 17 L16 29 M24 17 L21 29 M14 33 H24"
        stroke="#347BEA"
        strokeWidth="1.2"
        strokeLinecap="round"
        pathLength={100}
        className={active ? "hx-energy-stroke" : "opacity-0"}
        style={{ animationDelay: strokeDelay }}
      />
    </svg>
  );
}

function AnimatedStatNumber({
  value,
  active,
  delayMs = 0,
}: {
  value: string | number;
  active: boolean;
  delayMs?: number;
}) {
  const raw = String(value);
  const numericTarget = Number.parseFloat(raw.replace(/[^0-9.]/g, ""));
  const decimals = raw.includes(".") ? raw.split(".")[1]?.length ?? 0 : 0;
  const [display, setDisplay] = useState(raw);

  useEffect(() => {
    if (!active || Number.isNaN(numericTarget) || prefersReducedMotion()) {
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const startAt = performance.now() + delayMs;

    const tick = (now: number) => {
      if (now < startAt) {
        setDisplay(decimals > 0 ? (0).toFixed(decimals) : "0");
        rafId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (now - startAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericTarget * eased;
      setDisplay(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(raw);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, numericTarget, decimals, delayMs, raw]);

  return <>{active ? display : decimals > 0 ? (0).toFixed(decimals) : "0"}</>;
}

export default function BrandIntroAndStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const benchmarksRef = useRef<HTMLDivElement>(null);
  const [benchmarksVisible, setBenchmarksVisible] = useState(false);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Intersection Observer for Statistics Number & Particle Ring Synchronization
  useEffect(() => {
    if (prefersReducedMotion()) {
      const raf = requestAnimationFrame(() => {
        setBenchmarksVisible(true);
        updateParticleEngineState({ statsActivated: true });
      });
      return () => cancelAnimationFrame(raf);
    }

    const target = benchmarksRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBenchmarksVisible(true);
          updateParticleEngineState({ statsActivated: true });
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setBenchmarksVisible(false);
          updateParticleEngineState({ statsActivated: false });
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="brand-introduction"
      ref={sectionRef}
      className="bg-white text-[#080B12] py-24 lg:py-36 border-b border-[#E5E9F0]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Brand Introduction */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Large Installation Image + Overlapping Supporting Inverter Image */}
          <div className="lg:col-span-6 relative">
            <div className="intro-reveal relative aspect-[4/3] w-full overflow-hidden border border-[#E5E9F0] bg-[#EAF2FF]">
              <Image
                src="/assets/scenes/residential-inverter.jpg"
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
                BRAND INTRODUCTION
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

        {/* Blue Energy Formation Benchmarks Row */}
        <div className="mt-24 lg:mt-32 pt-12 border-t border-[#E5E9F0]">
          <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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

          <div ref={benchmarksRef} className="relative z-20 overflow-hidden bg-white">
            {/* Horizontal Electric-Blue Scanning Beam */}
            {benchmarksVisible && (
              <div
                aria-hidden="true"
                className="hx-scan-beam pointer-events-none absolute inset-y-0 left-0 w-24 z-20 bg-gradient-to-r from-transparent via-[#347BEA]/20 to-transparent border-r border-[#347BEA]"
              />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E9F0] border border-[#E5E9F0]">
              {CONFIGURABLE_STATS.map((stat, idx) => {
                const delayMs = idx * 200;
                return (
                  <div
                    key={stat.id}
                    data-stat-card={idx}
                    className="relative p-7 lg:p-9 bg-white flex flex-col justify-between min-h-[176px]"
                  >
                    {/* Animated Blue Border-Drawing SVG Overlay */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                      preserveAspectRatio="none"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="calc(100% - 1px)"
                        height="calc(100% - 1px)"
                        fill="none"
                        strokeWidth="1.5"
                        pathLength={100}
                        className={benchmarksVisible ? "hx-energy-border" : "opacity-0"}
                        style={{ animationDelay: `${delayMs}ms` }}
                      />
                    </svg>

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
                        {stat.label}
                      </span>
                      <BenchmarkIllustration
                        id={stat.id}
                        active={benchmarksVisible}
                        delayMs={delayMs}
                      />
                    </div>

                    {stat.verified && stat.value !== null ? (
                      <div
                        className={`relative z-10 mt-6 ${
                          benchmarksVisible ? "hx-energy-stat" : "opacity-0"
                        }`}
                        style={{ animationDelay: `${delayMs + 520}ms` }}
                      >
                        <div className="flex items-baseline gap-1">
                          <span className="font-serif text-5xl lg:text-6xl text-[#080B12] tabular-nums">
                            <AnimatedStatNumber
                              value={stat.value}
                              active={benchmarksVisible}
                              delayMs={delayMs + 300}
                            />
                          </span>
                          {stat.suffix && (
                            <span className="font-serif text-3xl text-[#347BEA]">
                              {stat.suffix}
                            </span>
                          )}
                        </div>
                        {stat.unit && (
                          <p className="font-mono text-[11px] text-[#7D8798] mt-2">
                            {stat.unit}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="relative z-10 mt-6 space-y-2">
                        <span className="inline-block px-2.5 py-1 bg-[#EAF2FF] text-[#176BFF] font-mono text-[10px] uppercase tracking-[0.14em]">
                          CONFIGURABLE PLACEHOLDER
                        </span>
                        <p className="font-mono text-xs text-[#7D8798]">
                          {stat.pendingMessage}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
