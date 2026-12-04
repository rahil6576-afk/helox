"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ensureGsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

export interface RangeSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  leftImage: { src: string; alt: string };
  rightImage: { src: string; alt: string };
}

/**
 * Editable 4-slide array for "Discover the Helox range".
 * Slide N pairs with image N in the left column and image N in the right column.
 */
const RANGE_SLIDES: RangeSlide[] = [
  {
    id: "residential",
    eyebrow: "SINGLE PHASE • 1 – 6 kW",
    title: "Residential Solutions",
    description:
      "X1 Mini G4 and X1 Boost G4 deliver up to 98% efficiency with a 50V start-up voltage and real-time Wi-Fi monitoring for Indian homes.",
    href: "/single-phase",
    leftImage: {
      src: "/assets/scenes/residential-solar.jpg",
      alt: "Residential solar rooftop installation",
    },
    rightImage: {
      src: "/assets/products/x1-mini-g4.webp",
      alt: "Helox X1 Mini G4 single-phase inverter",
    },
  },
  {
    id: "commercial",
    eyebrow: "THREE PHASE • 3 – 15 kW",
    title: "Commercial & Industrial Solutions",
    description:
      "X3 MIC G2 pairs 200% DC oversizing and 98.3% peak efficiency with IP66 weatherproofing for commercial rooftops and offices.",
    href: "/products/x3-mic-g2",
    leftImage: {
      src: "/assets/scenes/commercial-solar.jpg",
      alt: "Commercial building rooftop solar array",
    },
    rightImage: {
      src: "/assets/products/x3-mic-g2.webp",
      alt: "Helox X3 MIC G2 three-phase inverter",
    },
  },
  {
    id: "utility",
    eyebrow: "ENTERPRISE • 8 – 30 kW",
    title: "Utility-Scale Plant Solutions",
    description:
      "X3 Pro G2 achieves up to 98.5% conversion efficiency with 32A per MPP tracker, intelligent load management, and built-in export control.",
    href: "/products/x3-pro-g2",
    leftImage: {
      src: "/assets/scenes/industrial-inverters.jpg",
      alt: "High-capacity industrial three-phase string inverters",
    },
    rightImage: {
      src: "/assets/products/x3-pro-g2.webp",
      alt: "Helox X3 Pro G2 inverter",
    },
  },
  {
    id: "smart-energy",
    eyebrow: "INDUSTRIAL • 40 – 60 kW",
    title: "Smart Energy Management",
    description:
      "X3 MGA – G2 delivers 98.4% efficiency, 180–1000 Vdc MPPT range, I-V curve diagnostics, and remote maintenance at industrial scale.",
    href: "/products/x3-mga-g2",
    leftImage: {
      src: "/assets/scenes/engineering-control.jpg",
      alt: "Smart inverter control and telemetry room",
    },
    rightImage: {
      src: "/assets/products/x3-mga-g2.webp",
      alt: "Helox X3 MGA G2 industrial inverter",
    },
  },
];

export default function HeloxRangePinned() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const mobileStripRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    const raf = requestAnimationFrame(() => setReduced(isReduced));
    if (isReduced) return () => cancelAnimationFrame(raf);

    ensureGsap();

    let trigger: ScrollTrigger | null = null;

    const setupScroll = () => {
      if (trigger) trigger.kill();

      const wrapper = wrapperRef.current;
      const sticky = stickyRef.current;
      const leftCol = leftColRef.current;
      const rightCol = rightColRef.current;
      const mobileStrip = mobileStripRef.current;
      if (!wrapper || !sticky) return;

      const vh = window.innerHeight;
      const isMob = window.innerWidth < 768;
      const n = isMob ? 2 : RANGE_SLIDES.length;
      const segSize = 1 / n;

      // Initialize slide 0 visible at progress 0
      const updateFromProgress = (progress: number) => {
        // 1. Translate left & right image columns in lockstep so both align with center text
        if (leftCol) {
          const leftDist = Math.max(0, leftCol.scrollHeight - vh);
          leftCol.style.transform = `translate3d(0, ${-leftDist * progress}px, 0)`;
        }
        if (rightCol) {
          const rightDist = Math.max(0, rightCol.scrollHeight - vh);
          rightCol.style.transform = `translate3d(0, ${-rightDist * progress}px, 0)`;
        }
        if (mobileStrip) {
          const maxMob = Math.max(0, mobileStrip.scrollWidth - window.innerWidth);
          mobileStrip.style.transform = `translate3d(${-maxMob * progress}px, 0, 0)`;
        }

        // 2. Subtle scale (0.96 -> 1) on images entering center band
        const cardImgs = sticky.querySelectorAll<HTMLElement>("[data-range-card]");
        const bandCenter = vh * 0.5;
        cardImgs.forEach((card) => {
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const dist = Math.min(1, Math.abs(cardCenter - bandCenter) / (vh * 0.6));
          const scale = 1 - dist * 0.04; // 0.96 at edges -> 1.0 at center
          card.style.transform = `scale(${scale.toFixed(4)})`;
        });

        // 3. Crossfade center text across N equal segments (15% fade in, hold, 15% fade out)
        const currentIdx = Math.min(n - 1, Math.floor(progress * n));
        setActiveIndex(currentIdx);

        slideRefs.current.forEach((el, idx) => {
          if (!el) return;
          const segStart = idx * segSize;
          const segEnd = (idx + 1) * segSize;
          const local = (progress - segStart) / segSize;

          let opacity = 0;
          let ty = 24;
          let blur = 8;

          if (idx === 0 && progress < segStart + segSize * 0.15) {
            // Keep slide 0 crisp right as section enters
            opacity = 1;
            ty = 0;
            blur = 0;
          } else if (local >= -0.05 && local <= 1.05) {
            if (local < 0.15) {
              const t = Math.max(0, Math.min(1, local / 0.15));
              opacity = t;
              ty = 24 * (1 - t);
              blur = 8 * (1 - t);
            } else if (local <= 0.85) {
              opacity = 1;
              ty = 0;
              blur = 0;
            } else if (idx === n - 1 && progress >= segEnd - segSize * 0.15) {
              // Hold final slide cleanly at the bottom
              opacity = 1;
              ty = 0;
              blur = 0;
            } else {
              const t = Math.max(0, Math.min(1, (1 - local) / 0.15));
              opacity = t;
              ty = -24 * (1 - t);
              blur = 8 * (1 - t);
            }
          }

          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
          el.style.filter = `blur(${blur.toFixed(1)}px)`;
        });
      };

      trigger = ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => updateFromProgress(self.progress),
      });

      updateFromProgress(0);
    };

    setupScroll();
    window.addEventListener("resize", setupScroll);

    return () => {
      window.removeEventListener("resize", setupScroll);
      if (trigger) trigger.kill();
    };
  }, []);

  // Reduced-motion fallback: normal stacked layout (image + text per slide)
  if (reduced) {
    return (
      <section id="helox-range" className="bg-white py-20 px-5 sm:px-8 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1200px] space-y-16">
          <div className="hidden md:block text-center">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#176BFF]">
              DISCOVER THE HELOX RANGE
            </span>
          </div>
          {RANGE_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${idx >= 2 ? "hidden md:grid" : ""
                }`}
            >
              <div className="relative aspect-[3/4] max-w-sm mx-auto w-full overflow-hidden rounded-[20px] bg-[#f8f9fb]">
                <Image
                  src={slide.leftImage.src}
                  alt={slide.leftImage.alt}
                  fill
                  sizes="380px"
                  className="object-cover"
                />
              </div>
              <div className="max-w-[380px] mx-auto space-y-4">
                <span className="block text-[13px] font-mono uppercase tracking-[0.14em] text-[#176BFF]">
                  {slide.eyebrow}
                </span>
                <h2
                  className="font-medium text-[#1a1a1a] leading-tight"
                  style={{ fontSize: "clamp(28px, 3vw, 44px)" }}
                >
                  {slide.title}
                </h2>
                <p className="text-[15px] text-[#6b7280] leading-relaxed line-clamp-3">
                  {slide.description}
                </p>
                <Link
                  href={slide.href}
                  className="hx-pill-effect [--hx-pill-fill:#176BFF] inline-flex items-center gap-3 rounded-full border border-[#1a1a1a]/20 hover:border-[#176BFF] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-[#1a1a1a] hover:text-white transition-colors"
                >
                  <span>Learn More</span>
                  <span className="w-6 h-6 rounded-full bg-[#176BFF] flex items-center justify-center text-white">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="helox-range"
      ref={wrapperRef}
      className="relative h-[240vh] md:h-[450vh] border-b border-[#E5E9F0]"
      style={{ backgroundColor: "var(--range-bg)" }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* Top subtle identifier (hidden on mobile) */}
        <div className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 z-20 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7D8798]">
          DISCOVER THE HELOX RANGE • 0{activeIndex + 1} / 0{RANGE_SLIDES.length}
        </div>

        {/* DESKTOP LEFT IMAGE COLUMN */}
        <div
          ref={leftColRef}
          className="hidden md:flex flex-col absolute left-6 lg:left-12 top-0 will-change-transform"
          style={{
            width: "22vw",
            gap: "var(--range-col-gap)",
            paddingTop: "calc(50vh - 14.67vw)",
            paddingBottom: "calc(50vh - 14.67vw)",
          }}
        >
          {RANGE_SLIDES.map((slide) => (
            <div
              key={`left-${slide.id}`}
              data-range-card
              className="relative w-full aspect-[3/4] overflow-hidden bg-[#f4f6f9] shadow-[0_20px_50px_-15px_rgba(16,27,50,0.14)] will-change-transform"
              style={{ borderRadius: "var(--range-card-radius)" }}
            >
              <Image
                src={slide.leftImage.src}
                alt={slide.leftImage.alt}
                fill
                sizes="22vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* DESKTOP RIGHT IMAGE COLUMN (aligned in lockstep with left & center) */}
        <div
          ref={rightColRef}
          className="hidden md:flex flex-col absolute right-6 lg:right-12 top-0 will-change-transform"
          style={{
            width: "22vw",
            gap: "var(--range-col-gap)",
            paddingTop: "calc(50vh - 14.67vw)",
            paddingBottom: "calc(50vh - 14.67vw)",
          }}
        >
          {RANGE_SLIDES.map((slide) => (
            <div
              key={`right-${slide.id}`}
              data-range-card
              className="relative w-full aspect-[3/4] overflow-hidden bg-[#EAF2FF]/45 border border-[#E5E9F0] p-6 flex items-center justify-center shadow-[0_20px_50px_-15px_rgba(16,27,50,0.12)] will-change-transform"
              style={{ borderRadius: "var(--range-card-radius)" }}
            >
              <Image
                src={slide.rightImage.src}
                alt={slide.rightImage.alt}
                fill
                sizes="22vw"
                className="object-contain p-6"
              />
            </div>
          ))}
        </div>

        {/* MOBILE HORIZONTAL IMAGE STRIP (above/behind center text) */}
        <div className="md:hidden absolute top-28 left-0 right-0 overflow-hidden h-[220px]">
          <div
            ref={mobileStripRef}
            className="flex gap-4 px-8 h-full will-change-transform"
          >
            {RANGE_SLIDES.slice(0, 2).map((slide) => (
              <div
                key={`mob-${slide.id}`}
                className="relative shrink-0 w-[68vw] h-full overflow-hidden bg-[#EAF2FF]/40 border border-[#E5E9F0]"
                style={{ borderRadius: "var(--range-card-radius)" }}
              >
                <Image
                  src={slide.leftImage.src}
                  alt={slide.leftImage.alt}
                  fill
                  sizes="68vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CENTER FIXED TEXT STACK (max-width ~380px, crossfades across slides) */}
        <div className="relative z-30 w-full max-w-[380px] mx-auto px-5 h-[260px] mt-44 md:mt-0 flex items-center justify-center text-center">
          {RANGE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                className={`absolute inset-0 flex-col items-center justify-center space-y-4 will-change-transform ${idx >= 2 ? "hidden md:flex" : "flex"
                  } ${isActive ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                style={{ opacity: idx === 0 ? 1 : 0 }}
              >
                <span
                  className="font-mono text-[13px] uppercase tracking-[0.14em]"
                  style={{ color: "var(--range-eyebrow)" }}
                >
                  {slide.eyebrow}
                </span>

                <h2
                  className="font-medium leading-[1.12] tracking-[-0.02em]"
                  style={{
                    fontSize: "clamp(28px, 3vw, 44px)",
                    color: "var(--range-title)",
                  }}
                >
                  {slide.title}
                </h2>

                <p
                  className="text-[14px] sm:text-[15px] leading-[1.55] line-clamp-3"
                  style={{ color: "var(--range-desc)" }}
                >
                  {slide.description}
                </p>

                <div className="pt-2">
                  <Link
                    href={slide.href}
                    tabIndex={isActive ? 0 : -1}
                    className="hx-pill-effect [--hx-pill-fill:#176BFF] inline-flex items-center gap-3 rounded-full border border-[#1a1a1a]/25 hover:border-[#176BFF] bg-white px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-[#1a1a1a] hover:text-white transition-colors"
                  >
                    <span>Learn More</span>
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: "var(--range-circle)" }}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
