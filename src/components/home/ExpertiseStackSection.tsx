"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";

const EXPERTISE_ITEMS = [
  {
    id: "residential",
    index: "01",
    tag: "SINGLE PHASE • 1 – 6 kW",
    title: "Residential Solar Solutions",
    description:
      "Convert rooftop solar DC into clean household AC, reducing grid dependence and lowering electricity bills with real-time app monitoring.",
    ctaLabel: "EXPLORE SINGLE PHASE",
    href: "/single-phase",
    image: "/assets/scenes/residential-inverter.jpg",
  },
  {
    id: "commercial",
    index: "02",
    tag: "THREE PHASE • 3 – 30 kW",
    title: "Commercial Solar Solutions",
    description:
      "Built for offices, institutions, and commercial campuses with 200% DC oversizing, intelligent load management, and export power control.",
    ctaLabel: "EXPLORE THREE PHASE",
    href: "/three-phase",
    image: "/assets/scenes/commercial-inverter.jpg",
  },
  {
    id: "industrial",
    index: "03",
    tag: "INDUSTRIAL • 40 – 60 kW",
    title: "Industrial Solar Solutions",
    description:
      "High-power X3 MGA – G2 architecture with 180–1000 Vdc MPPT range, I-V curve diagnostics, and thermal engineering for heavy industry.",
    ctaLabel: "VIEW X3 MGA – G2",
    href: "/products/x3-mga-g2",
    image: "/assets/scenes/industrial-inverters.jpg",
  },
  {
    id: "support",
    index: "04",
    tag: "SERVICE • 24/7 INTAKE",
    title: "Technical Assistance & Support",
    description:
      "Always-on complaint registration, automatic ticketing, one-call remote diagnostics, field engineering visits, and 72-hour replacement terms.",
    ctaLabel: "VIEW SUPPORT JOURNEY",
    href: "/support",
    image: "/assets/scenes/engineering-telemetry.jpg",
  },
];

const STACK_IMAGES = [
  {
    src: "/assets/scenes/residential-inverter.jpg",
    alt: "Residential Solar Rooftop",
    baseClass: "top-4 left-4 sm:left-10 w-52 sm:w-64 aspect-[4/3] -rotate-6 z-10",
  },
  {
    src: "/assets/scenes/commercial-inverter.jpg",
    alt: "Commercial Solar Array",
    baseClass: "top-14 right-4 sm:right-12 w-56 sm:w-72 aspect-[4/3] rotate-3 z-20",
  },
  {
    src: "/assets/scenes/industrial-inverters.jpg",
    alt: "Industrial Solar Facility",
    baseClass: "bottom-8 left-10 sm:left-24 w-60 sm:w-72 aspect-[4/3] rotate-2 z-30",
  },
  {
    src: "/assets/scenes/engineering-telemetry.jpg",
    alt: "Inverter Engineering Wall",
    baseClass: "bottom-2 right-8 sm:right-20 w-52 sm:w-64 aspect-[4/3] -rotate-3 z-40",
  },
];

export default function ExpertiseStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      // Reference 01: Staggered layered stack entrance & scroll spread
      gsap.from(".stack-card", {
        y: 60,
        scale: 0.88,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stack-stage",
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(".stack-card-0", {
        x: -24,
        y: -18,
        rotation: -8,
        scrollTrigger: {
          trigger: ".stack-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".stack-card-1", {
        x: 26,
        y: -12,
        rotation: 6,
        scrollTrigger: {
          trigger: ".stack-stage",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Reference 04: Concentric SVG circular typography slow rotation
      gsap.to(".svg-ring-cw", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 46,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".svg-ring-ccw", {
        rotation: -360,
        transformOrigin: "50% 50%",
        duration: 62,
        repeat: -1,
        ease: "none",
      });

      gsap.from(".circular-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".circular-stage",
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    if (trackRef.current) {
      const card = trackRef.current.children[idx] as HTMLElement | undefined;
      if (card) {
        card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  };

  return (
    <section ref={sectionRef} className="bg-white text-[#080B12] overflow-hidden">
      {/* PART A — REFERENCE 01: LAYERED IMAGE STACK & EDITORIAL EXPERTISE CAROUSEL */}
      <div className="py-24 lg:py-32 border-b border-[#E5E9F0] bg-tech-grid-light">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Layered Floating Image Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-6 stack-stage relative h-[380px] sm:h-[460px]">
              {STACK_IMAGES.map((img, i) => (
                <div
                  key={img.alt}
                  className={`stack-card stack-card-${i} absolute ${img.baseClass} overflow-hidden border-2 border-white shadow-[0_24px_60px_-15px_rgba(16,27,50,0.22)] bg-[#101B32]`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 240px, 300px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                OUR EXPERTISE
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em]">
                Engineered for{" "}
                <span className="italic text-[#101B32]">every energy need.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#7D8798] leading-relaxed max-w-xl">
                Every installation demands its own electrical architecture. Select a sector below to
                inspect how Helox Power adapts across residential, commercial, industrial, and
                after-sales ecosystems.
              </p>

              {/* Carousel Controls */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelect((activeIndex - 1 + EXPERTISE_ITEMS.length) % EXPERTISE_ITEMS.length)
                  }
                  aria-label="Previous expertise card"
                  className="w-11 h-11 border border-[#E5E9F0] bg-white hover:border-[#176BFF] hover:text-[#176BFF] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect((activeIndex + 1) % EXPERTISE_ITEMS.length)}
                  aria-label="Next expertise card"
                  className="w-11 h-11 border border-[#E5E9F0] bg-white hover:border-[#176BFF] hover:text-[#176BFF] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-[#7D8798] ml-2">
                  0{activeIndex + 1} / 0{EXPERTISE_ITEMS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Row of Editorial Expertise Cards (Active card becomes Dark Elevated) */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
          >
            {EXPERTISE_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") handleSelect(idx);
                  }}
                  className={`snap-center shrink-0 w-[85vw] sm:w-[380px] lg:w-[calc(25%-18px)] min-w-[290px] p-6 sm:p-7 border transition-all duration-500 cursor-pointer flex flex-col justify-between ${isActive
                    ? "bg-[#080B12] text-white border-[#176BFF] -translate-y-2 shadow-[0_28px_70px_-16px_rgba(16,27,50,0.45)]"
                    : "bg-white text-[#080B12] border-[#E5E9F0] hover:border-[#176BFF]/50"
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] mb-5">
                      <span className={isActive ? "text-[#176BFF]" : "text-[#7D8798]"}>
                        {item.tag}
                      </span>
                      <span className={isActive ? "text-white/60" : "text-[#7D8798]"}>
                        {item.index}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden mb-6 bg-[#101B32]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 85vw, 360px"
                        className={`object-cover transition-transform duration-700 ${isActive ? "scale-105" : "scale-100"
                          }`}
                      />
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl leading-tight mb-3">
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${isActive ? "text-[#7D8798]" : "text-[#7D8798]"
                        }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-current/10">
                    <Link
                      href={item.href}
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${isActive
                        ? "text-[#176BFF] hover:text-white"
                        : "text-[#080B12] hover:text-[#176BFF]"
                        }`}
                    >
                      {item.ctaLabel}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* PART B — REFERENCE 04: OVERSIZED CIRCULAR SVG TYPOGRAPHY & SPLIT EDITORIAL */}
      <div className="circular-stage relative py-24 lg:py-36 bg-[#EAF2FF]/45 border-b border-[#E5E9F0] overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Concentric Rotating SVG Circular Typography + Rounded Image Composition */}
            <div className="lg:col-span-6 flex items-center justify-center relative">
              <div className="relative w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] lg:w-[520px] lg:h-[520px] flex items-center justify-center">
                <svg
                  viewBox="0 0 600 600"
                  className="w-full h-full overflow-visible"
                  aria-label="Engineered for Energy, Powering Possibilities, Intelligent Energy Systems"
                >
                  <defs>
                    <path
                      id="circleOuter"
                      d="M 300,300 m -265,0 a 265,265 0 1,1 530,0 a 265,265 0 1,1 -530,0"
                    />
                    <path
                      id="circleMiddle"
                      d="M 300,300 m -208,0 a 208,208 0 1,1 416,0 a 208,208 0 1,1 -416,0"
                    />
                  </defs>

                  {/* Hairline concentric guide rings */}
                  <circle
                    cx="300"
                    cy="300"
                    r="265"
                    fill="none"
                    stroke="#101B32"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                  />
                  <circle
                    cx="300"
                    cy="300"
                    r="208"
                    fill="none"
                    stroke="#176BFF"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />

                  {/* Outer Ring Text */}
                  <g className="svg-ring-cw">
                    <text
                      fill="#101B32"
                      fontSize="21"
                      fontWeight="500"
                      letterSpacing="8"
                      className="font-mono uppercase"
                    >
                      <textPath href="#circleOuter" startOffset="0%">
                        ENGINEERED FOR ENERGY • POWERING POSSIBILITIES •
                      </textPath>
                    </text>
                  </g>

                  {/* Middle Ring Text */}
                  <g className="svg-ring-ccw">
                    <text
                      fill="#176BFF"
                      fontSize="16"
                      fontWeight="500"
                      letterSpacing="7"
                      className="font-mono uppercase"
                    >
                      <textPath href="#circleMiddle" startOffset="12%">
                        INTELLIGENT ENERGY SYSTEMS • HELOX POWER INDIA •
                      </textPath>
                    </text>
                  </g>
                </svg>

                {/* Central Circular Image */}
                <div className="absolute w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white shadow-[0_24px_60px_-15px_rgba(16,27,50,0.25)] bg-[#101B32]">
                  <Image
                    src="/assets/scenes/hero-solar-architecture.jpg"
                    alt="Intelligent Solar Energy Systems"
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right: Editorial Split Content */}
            <div className="lg:col-span-6 space-y-6 lg:pl-8">
              <span className="circular-reveal inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                CONTINUOUS HARVEST ARCHITECTURE
              </span>
              <h2 className="circular-reveal font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em] text-[#080B12]">
                Intelligent energy systems built to{" "}
                <span className="italic text-[#176BFF]">endure.</span>
              </h2>
              <p className="circular-reveal text-base sm:text-lg text-[#7D8798] leading-relaxed">
                Every Helox Power inverter pairs wide-window MPPT harvesting with integrated surge
                protection and cloud telemetry—transforming raw solar irradiance into stable,
                grid-compliant electricity day after day.
              </p>
              <div className="circular-reveal flex flex-wrap gap-3 pt-2">
                {["ENGINEERED FOR ENERGY", "POWERING POSSIBILITIES", "IP66 PROTECTION"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="px-3.5 py-2 bg-white border border-[#E5E9F0] font-mono text-[10px] uppercase tracking-[0.15em] text-[#101B32]"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
