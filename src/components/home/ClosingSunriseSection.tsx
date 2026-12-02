"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import MagneticButton from "@/components/MagneticButton";

export default function ClosingSunriseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const diamondRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      // Reference 05: Slow continuous rotation of the floating diamond
      if (diamondRef.current) {
        gsap.to(diamondRef.current, {
          rotation: 360,
          duration: 28,
          repeat: -1,
          ease: "none",
        });

        // Scroll-linked vertical & subtle horizontal drift
        gsap.fromTo(
          diamondRef.current,
          { y: 40, x: -16 },
          {
            y: -48,
            x: 16,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Glowing solar horizon rise
      if (sunRef.current) {
        gsap.fromTo(
          sunRef.current,
          { y: 60, scale: 0.92, opacity: 0.7 },
          {
            y: -15,
            scale: 1.05,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "center center",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88vh] bg-[#080B12] text-white overflow-hidden flex items-center justify-center py-28 lg:py-36"
    >
      {/* Atmospheric Dawn Photograph */}
      <Image
        src="/assets/scenes/solar-horizon-dawn.jpg"
        alt="Helox Power Solar Horizon"
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />

      {/* Luminous Blue-White Horizon Glow & Sun */}
      <div
        ref={sunRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(234,242,255,0.55) 26%, rgba(23,107,255,0.28) 56%, rgba(8,11,18,0) 76%)",
          filter: "blur(6px)",
        }}
      />

      {/* Dark Horizon Vignette & Reflective Foreground Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B12]/70 via-transparent to-[#080B12]"
      />

      {/* Floating Rotating Diamond Above the Sun (Reference 05) */}
      <div
        ref={diamondRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[22%] -translate-x-1/2 w-12 h-12 sm:w-16 sm:h-16 border border-[#EAF2FF]/75 bg-[#176BFF]/20 backdrop-blur-sm shadow-[0_0_40px_rgba(23,107,255,0.65)]"
        style={{ transform: "rotate(45deg)" }}
      >
        <div className="w-full h-full border border-white/30 scale-75" />
      </div>

      {/* Foreground Editorial Statement */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-8 pt-24">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.24em] text-[#EAF2FF]/80">
          [09] THE NEXT HORIZON
        </span>

        <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.0] tracking-[-0.02em] text-white">
          The future runs on <span className="italic text-[#EAF2FF]">better energy.</span>
        </h2>

        <p className="text-base sm:text-lg text-[#EAF2FF]/80 max-w-xl mx-auto leading-relaxed">
          Let&apos;s build a smarter, more sustainable energy future together.
        </p>

        <div className="pt-2">
          <MagneticButton href="/contact" variant="primary">
            CONTACT HELOX POWER
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
