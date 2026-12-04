"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import MagneticButton from "@/components/MagneticButton";

const SCENES = [
  {
    index: "01",
    tag: "RESIDENTIAL ARCHITECTURE",
    title: "Seamless rooftop integration for modern Indian homes.",
    metric: "1.2 – 6 kW SINGLE PHASE",
    image: "/assets/scenes/hero-solar-architecture.jpg",
  },
  {
    index: "02",
    tag: "PRECISION HARDWARE",
    title: "High-density power conversion engineered for 98.5% peak efficiency.",
    metric: "IP66 • GLOBAL MPP SCAN",
    image: "/assets/scenes/engineering-telemetry.jpg",
  },
  {
    index: "03",
    tag: "COMMERCIAL & INDUSTRIAL",
    title: "Scalable three-phase architecture for factories and enterprise campuses.",
    metric: "3 – 60 kW THREE PHASE",
    image: "/assets/scenes/industrial-inverters.jpg",
  },
  {
    index: "04",
    tag: "CONTINUOUS TELEMETRY",
    title: "Real-time cloud diagnostics backed by 24/7 engineering support.",
    metric: "72-HR REPLACEMENT BACKING",
    image: "/assets/scenes/commercial-inverter.jpg",
  },
];

export default function HeroCinematic() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      // Initial entrance choreography
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.15,
      });

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(14% 12% 14% 12%)", scale: 1.08, opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.3,
            ease: "power3.inOut",
          }
        );
      }

      // Reference 03: Scroll-driven scene progression on desktop
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!sectionRef.current) return;
        gsap.to(".hero-parallax-img", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-cycle scene subtle indicator if user hasn't clicked, or allow manual scene switching
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % SCENES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const current = SCENES[activeScene];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[#080B12] text-white pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-tech-grid"
    >
      {/* Controlled electric-blue ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[#176BFF]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Bar */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#176BFF] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EAF2FF]/80">
              HELOX POWER • INDIA&apos;S GRID-TIE SOLAR ARCHITECTURE
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D8798]">
            GANDHINAGAR, GUJARAT • 23.1791° N, 72.6306° E
          </span>
        </div>

        {/* Main Asymmetric Editorial + Central Vertical Frame (Reference 03) */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4 space-y-7 order-1">
            <div className="hero-stagger space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                SOLAR INVERTER SYSTEMS
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl xl:text-[74px] leading-[0.98] tracking-[-0.02em] text-white">
                Powering a <span className="italic text-[#EAF2FF]">brighter</span> future.
              </h1>
              <p className="text-base sm:text-lg text-[#7D8798] leading-relaxed max-w-md">
                Intelligent solar energy solutions engineered for reliable performance, efficiency
                and a more sustainable tomorrow.
              </p>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton href="/single-phase" variant="primary">
                EXPLORE PRODUCTS
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="#brand-introduction" variant="dark">
                DISCOVER HELOX
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Center Vertical Cinematic Frame (Reference 03 focal point) */}
          <div className="lg:col-span-4 order-3 lg:order-2 flex justify-center">
            <div
              ref={frameRef}
              className="relative w-full max-w-[440px] aspect-[3/4] overflow-hidden border border-white/15 bg-[#101B32] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
            >
              {SCENES.map((scene, idx) => (
                <div
                  key={scene.index}
                  className={`absolute inset-0 transition-all duration-1000 ease-out ${
                    idx === activeScene
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                >
                  <Image
                    src={scene.image}
                    alt={scene.title}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="hero-parallax-img object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B12] via-[#080B12]/15 to-transparent" />
                </div>
              ))}

              {/* Floating Inverter Cutout Overlay */}
              <div className="absolute top-5 right-5 w-24 h-24 sm:w-28 sm:h-28 bg-white/95 backdrop-blur-md p-2.5 border border-white/30 shadow-xl flex flex-col items-center justify-center">
                <Image
                  src="/assets/products/x3-pro-g2.webp"
                  alt="Helox X3 Pro G2 Inverter"
                  width={90}
                  height={90}
                  className="w-full h-16 object-contain"
                />
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#080B12] mt-1">
                  X3 PRO G2
                </span>
              </div>

              {/* Bottom Scene Caption inside Central Frame */}
              <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAF2FF]/80">
                  <span>{current.tag}</span>
                  <span>{current.index} / 04</span>
                </div>
                <p className="text-sm text-white/90 leading-snug">{current.title}</p>
              </div>
            </div>
          </div>

          {/* Right Asymmetric Technical & Scene Switcher Column */}
          <div className="lg:col-span-4 order-2 lg:order-3 space-y-8 lg:pl-8">
            <div className="hero-stagger border-l border-white/15 pl-6 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798]">
                ACTIVE ARCHITECTURE
              </span>
              <p className="font-mono text-sm text-[#EAF2FF] tracking-wide">{current.metric}</p>
              <p className="text-sm text-[#7D8798] leading-relaxed">
                From 1 kW residential single-phase rooftops to 60 kW industrial three-phase plants,
                Helox converts solar DC into grid-synchronized AC with minimal loss.
              </p>
            </div>

            {/* Scene Selector Controls */}
            <div className="hero-stagger space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798] block mb-3">
                NARRATIVE SCENES
              </span>
              {SCENES.map((scene, idx) => (
                <button
                  key={scene.index}
                  type="button"
                  onClick={() => setActiveScene(idx)}
                  className={`w-full text-left px-4 py-3 border transition-all duration-300 flex items-center justify-between ${
                    idx === activeScene
                      ? "border-[#176BFF] bg-[#101B32]/80 text-white"
                      : "border-white/10 bg-transparent text-[#7D8798] hover:border-white/25 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#176BFF]">{scene.index}</span>
                    <span className="text-xs font-medium tracking-wide">{scene.tag}</span>
                  </div>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      idx === activeScene ? "bg-[#176BFF]" : "bg-white/20"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
