"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ensureGsap, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

export interface TimelapseLayer {
  id: string;
  src: string;
  alt: string;
  /** Progress anchor (0..1) where this layer reaches full opacity */
  at: number;
}

export interface StoryStep {
  id: string;
  /** [minProgress, maxProgress] range for this text step */
  range: [number, number];
  headlineLines: string[];
  body: string;
}

export interface FloatingNavItem {
  label: string;
  href: string;
}

export interface PinnedStorySectionProps {
  id?: string;
  layers?: TimelapseLayer[];
  steps?: StoryStep[];
  ctaLabel?: string;
  ctaHref?: string;
  navItems?: [FloatingNavItem, FloatingNavItem];
}

// ---------------------------------------------------------------------------
// Editable Config: 4 Timelapse Layers (public/images/files/) & 3 Text Steps
// ---------------------------------------------------------------------------
const DEFAULT_LAYERS: TimelapseLayer[] = [
  {
    id: "day",
    src: "/images/files/home-day.jpg",
    alt: "Modern pitched-roof home at daytime under a clear blue sky",
    at: 0.0,
  },
  {
    id: "golden",
    src: "/images/files/home-golden.jpg",
    alt: "Modern pitched-roof home bathed in warm golden-hour sunlight",
    at: 0.33,
  },
  {
    id: "dusk",
    src: "/images/files/home-dusk.jpg",
    alt: "Modern pitched-roof home at dusk with pink-orange sky and lit interior",
    at: 0.66,
  },
  {
    id: "night",
    src: "/images/files/home-night.jpg",
    alt: "Modern pitched-roof home at night with glowing warm interior",
    at: 1.0,
  },
];

const DEFAULT_STEPS: StoryStep[] = [
  {
    id: "future",
    range: [0.0, 0.33],
    headlineLines: ["build", "for the", "future"],
    body: "A new pathway to having a home and building wealth, without a deposit, mortgage or stamp duty.",
  },
  {
    id: "freedom",
    range: [0.33, 0.75],
    headlineLines: ["the", "freedom", "to move"],
    body: "Stay for as long as you like, make your home your own, or move as life changes. Your wealth moves with you.",
  },
  {
    id: "living",
    range: [0.75, 1.0],
    headlineLines: ["a home", "made for", "living"],
    body: "Quality homes designed to be lived in, loved and made your own, with more of the everyday costs taken care of.",
  },
];

const DEFAULT_NAV_ITEMS: [FloatingNavItem, FloatingNavItem] = [
  { label: "ASK NAT", href: "/contact" },
  { label: "REGISTER", href: "/register-complaint" },
];

const COOKIE_STORAGE_KEY = "helox-story-cookie-dismissed";
const DESKTOP_MEDIA = "(min-width: 900px)";
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Map continuous scroll progress (0..1) to the active step index */
function getStepForProgress(progress: number, steps: StoryStep[]): number {
  for (let i = steps.length - 1; i >= 0; i--) {
    if (progress >= steps[i].range[0]) return i;
  }
  return 0;
}

export default function PinnedStorySection({
  id = "pinned-story",
  layers = DEFAULT_LAYERS,
  steps = DEFAULT_STEPS,
  ctaLabel = "HOW IT WORKS",
  ctaHref = "#how-it-works",
  navItems = DEFAULT_NAV_ITEMS,
}: PinnedStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headlineWrapRef = useRef<HTMLHeadingElement>(null);
  const bodyWrapRef = useRef<HTMLDivElement>(null);
  const edgeLineRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [displayedStep, setDisplayedStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(true);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  // Sync reduced-motion preference & localStorage cookie bar state on mount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    const raf = requestAnimationFrame(() => {
      sync();
      try {
        setCookieDismissed(window.localStorage.getItem(COOKIE_STORAGE_KEY) === "1");
      } catch {
        setCookieDismissed(false);
      }
    });
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  // Preload upcoming timelapse layers to prevent crossfade flicker
  useEffect(() => {
    const nextIdx = Math.min(layers.length - 1, Math.floor(scrollProgress * (layers.length - 1)) + 1);
    const nextSrc = layers[nextIdx]?.src;
    if (!nextSrc) return;
    const img = new window.Image();
    img.src = nextSrc;
  }, [scrollProgress, layers]);

  // GSAP ScrollTrigger pin (~400vh total scroll) + scrubbed 4-layer timelapse crossfade
  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsap();

    const mm = gsap.matchMedia();
    mm.add(DESKTOP_MEDIA, () => {
      const stage = stageRef.current;
      if (!stage) return;

      const trigger = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: "+=300%", // 100svh pinned stage + 300% scroll = ~400vh total distance
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);

          // Map scroll progress (0..1) to text step index
          const nextStep = getStepForProgress(p, steps);
          setActiveStep((prev) => (prev !== nextStep ? nextStep : prev));

          // Update thin far-right vertical scroll-progress line
          if (edgeLineRef.current) {
            edgeLineRef.current.style.transform = `scaleY(${p})`;
          }

          // Map scroll progress (0..1) across the 4 stacked timelapse layers:
          // progress 0.00 -> layer 0, 0.33 -> layer 1, 0.66 -> layer 2, 1.00 -> layer 3
          const totalIntervals = Math.max(1, layers.length - 1);
          const segmentPos = p * totalIntervals;
          const scale = 1 + p * 0.05; // subtle scale 1.00 -> 1.05
          const parallaxY = (0.5 - p) * 20; // subtle parallax max +-10px (20px range)

          imageLayerRefs.current.forEach((layerEl, idx) => {
            if (!layerEl) return;
            const opacity = Math.max(0, Math.min(1, 1 - Math.abs(segmentPos - idx)));
            layerEl.style.opacity = String(opacity);
            layerEl.style.transform = `translate3d(0, ${parallaxY}px, 0) scale(${scale})`;
          });
        },
      });

      triggerRef.current = trigger;
      return () => {
        trigger.kill();
        triggerRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, [layers.length, steps]);

  // Headline & body transition on step change:
  // Old lines slide up 12px + fade + blur out, then new lines fade in from +12px with 60ms stagger.
  useEffect(() => {
    if (reducedMotion || activeStep === displayedStep) return;

    const headlineEl = headlineWrapRef.current;
    const bodyEl = bodyWrapRef.current;
    if (!headlineEl) {
      const raf = requestAnimationFrame(() => setDisplayedStep(activeStep));
      return () => cancelAnimationFrame(raf);
    }

    ensureGsap();
    const oldLines = headlineEl.querySelectorAll<HTMLElement>("[data-story-line]");

    const tl = gsap.timeline();
    if (oldLines.length) {
      tl.to(oldLines, {
        opacity: 0,
        y: -12,
        filter: "blur(6px)",
        duration: 0.25,
        stagger: 0.04,
        ease: EASING,
      });
    }
    if (bodyEl) {
      tl.to(
        bodyEl,
        {
          opacity: 0,
          y: -8,
          duration: 0.22,
          ease: EASING,
        },
        0
      );
    }
    tl.add(() => {
      setDisplayedStep(activeStep);
    });

    return () => {
      tl.kill();
    };
  }, [activeStep, displayedStep, reducedMotion]);

  // Animate newly mounted step lines & body in
  useEffect(() => {
    if (reducedMotion) return;
    const headlineEl = headlineWrapRef.current;
    const bodyEl = bodyWrapRef.current;
    if (!headlineEl) return;

    ensureGsap();
    const newLines = headlineEl.querySelectorAll<HTMLElement>("[data-story-line]");

    if (newLines.length) {
      gsap.fromTo(
        newLines,
        { opacity: 0, y: 12, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: 0.06,
          ease: EASING,
          overwrite: "auto",
        }
      );
    }

    if (bodyEl) {
      gsap.fromTo(
        bodyEl,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay: 0.15,
          ease: EASING,
          overwrite: "auto",
        }
      );
    }
  }, [displayedStep, reducedMotion]);

  const jumpToStep = (index: number) => {
    const trigger = triggerRef.current;
    const step = steps[index];
    if (!trigger || !step) return;
    const targetProgress =
      index === 0 ? 0.02 : index === steps.length - 1 ? 0.96 : (step.range[0] + step.range[1]) / 2;
    const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const dismissCookieBar = () => {
    setCookieDismissed(true);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
  };

  const current = steps[displayedStep] ?? steps[0];

  // Reduced-motion fallback: disable pinning & scrub, show all 4 images and 3 steps stacked
  if (reducedMotion) {
    return (
      <section
        id={id}
        className="relative w-full py-16 px-5 sm:px-8 bg-[#16170B]"
        style={{ backgroundColor: "var(--story-bg, #16170b)" }}
      >
        <div className="mx-auto max-w-5xl space-y-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {layers.map((layer) => (
              <div
                key={layer.id}
                className="relative aspect-[2/3] overflow-hidden rounded-[12px]"
              >
                <Image
                  src={layer.src}
                  alt={layer.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((step) => (
              <article key={step.id}>
                <h2
                  className="font-serif lowercase leading-[1.0] tracking-[-0.02em] text-[#BFE0F0]"
                  style={{ fontSize: "clamp(34px, 3.4vw, 48px)" }}
                >
                  {step.headlineLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="mt-4 font-serif text-[20px] leading-[1.35] text-[#F4F2EB]">
                  {step.body}
                </p>
                <Link
                  href={ctaHref}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#BFDFF5] text-[#16170B] font-mono text-[12px] uppercase tracking-[0.08em] px-[22px] py-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {ctaLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Home timelapse storytelling"
      className="relative w-full bg-[#16170B]"
      style={{ backgroundColor: "var(--story-bg, #16170b)" }}
    >
      {/* Desktop (>=900px): Pinned 100svh Stage | Mobile (<900px): Vertical Stack */}
      <div
        ref={stageRef}
        className="relative w-full min-[900px]:h-[100svh] overflow-hidden flex flex-col justify-between py-12 min-[900px]:py-0 bg-[#16170B]"
        style={{ backgroundColor: "var(--story-bg, #16170b)" }}
      >
        {/* Desktop (>=900px) 3-Column Stage */}
        <div className="hidden min-[900px]:grid flex-1 mx-auto w-full max-w-[1440px] px-10 xl:px-20 grid-cols-12 items-center gap-6">
          {/* Left of image: Right-aligned serif display headline */}
          <div className="col-span-4 flex justify-end pr-4 xl:pr-8">
            <h2
              ref={headlineWrapRef}
              aria-live="polite"
              className="font-serif lowercase text-right leading-[1.0] tracking-[-0.02em] text-[#BFE0F0]"
              style={{
                fontSize: "clamp(38px, 3.35vw, 48px)",
                color: "var(--story-headline, #bfe0f0)",
              }}
            >
              {current.headlineLines.slice(0, 3).map((line, idx) => (
                <span
                  key={`${current.id}-${idx}`}
                  data-story-line
                  className="block will-change-[transform,opacity,filter]"
                >
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Center: Fixed portrait frame (~380x555, aspect 2:3, 12px radius) with 4 stacked timelapse layers */}
          <div className="col-span-4 flex justify-center">
            <div
              className="relative w-[320px] xl:w-[380px] aspect-[380/555] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
              style={{ borderRadius: "var(--story-frame-radius, 12px)" }}
            >
              {layers.map((layer, idx) => (
                <div
                  key={layer.id}
                  ref={(el) => {
                    imageLayerRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 will-change-[transform,opacity]"
                  style={{ opacity: idx === 0 ? 1 : 0 }}
                >
                  <Image
                    src={layer.src}
                    alt={layer.alt}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="380px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right of image, positioned lower than center: serif body + light-blue CTA pill */}
          <div className="col-span-4 pl-4 xl:pl-8 self-center translate-y-16 xl:translate-y-20">
            <div ref={bodyWrapRef} className="will-change-[transform,opacity]">
              <p
                className="font-serif text-[20px] leading-[1.35] max-w-[260px] text-[#F4F2EB]"
                style={{ color: "var(--story-body, #f4f2eb)" }}
              >
                {current.body}
              </p>
              <Link
                href={ctaHref}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#BFDFF5] text-[#16170B] font-mono text-[12px] uppercase tracking-[0.08em] px-[22px] py-[14px] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{
                  backgroundColor: "var(--story-pill-bg, #bfdff5)",
                  color: "var(--story-pill-ink, #16170b)",
                }}
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet (<900px) Vertical Stack */}
        <div className="min-[900px]:hidden w-full px-[20px] space-y-16 pb-28">
          {steps.map((step, idx) => {
            const mobileLayer = layers[Math.min(layers.length - 1, idx === 2 ? 3 : idx)];
            return (
              <article key={step.id} className="flex flex-col items-start">
                <div
                  className="relative w-full max-w-[380px] mx-auto aspect-[2/3] overflow-hidden mb-6"
                  style={{ borderRadius: "var(--story-frame-radius, 12px)" }}
                >
                  <Image
                    src={mobileLayer.src}
                    alt={mobileLayer.alt}
                    fill
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 900px) calc(100vw - 40px), 380px"
                    className="object-cover"
                  />
                </div>

                <h2
                  className="font-serif lowercase text-left leading-[1.0] tracking-[-0.02em] text-[#BFE0F0]"
                  style={{
                    fontSize: "clamp(36px, 9vw, 48px)",
                    color: "var(--story-headline, #bfe0f0)",
                  }}
                >
                  {step.headlineLines.slice(0, 3).map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>

                <p
                  className="mt-4 font-serif text-[20px] leading-[1.35] max-w-[300px] text-[#F4F2EB]"
                  style={{ color: "var(--story-body, #f4f2eb)" }}
                >
                  {step.body}
                </p>

                <Link
                  href={ctaHref}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#BFDFF5] text-[#16170B] font-mono text-[12px] uppercase tracking-[0.08em] px-[22px] py-[14px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{
                    backgroundColor: "var(--story-pill-bg, #bfdff5)",
                    color: "var(--story-pill-ink, #16170b)",
                  }}
                >
                  {ctaLabel}
                </Link>
              </article>
            );
          })}
        </div>

        {/* Far Right Vertical Pill Progress Indicator (3 dots, desktop >=900px) */}
        <div
          aria-label="Story step progress"
          className="hidden min-[900px]:flex flex-col items-center gap-2 absolute right-7 xl:right-11 top-1/2 -translate-y-1/2 rounded-full px-2 py-2.5 backdrop-blur-md z-20"
          style={{
            backgroundColor: "var(--story-glass-bg, rgba(28, 29, 17, 0.72))",
            border: "1px solid var(--story-glass-border, rgba(255, 255, 255, 0.14))",
          }}
        >
          {steps.map((step, idx) => {
            const isActive = idx === activeStep;
            const localDist = Math.abs(scrollProgress * (steps.length - 1) - idx);
            const heightPx = isActive ? Math.round(20 - Math.min(1, localDist) * 6) : 6;
            return (
              <button
                key={step.id}
                type="button"
                aria-label={`Jump to step ${idx + 1}: ${step.headlineLines.join(" ")}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => jumpToStep(idx)}
                className="w-1.5 rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{
                  height: `${heightPx}px`,
                  backgroundColor: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.35)",
                  transitionTimingFunction: EASING,
                }}
              />
            );
          })}
        </div>

        {/* Thin Vertical Scroll-Progress Line at Far Right Screen Edge (desktop >=900px) */}
        <div
          aria-hidden="true"
          className="hidden min-[900px]:block absolute right-0 top-0 bottom-0 w-[2px] bg-white/10 z-20"
        >
          <div
            ref={edgeLineRef}
            className="w-full h-full bg-[#BFE0F0] origin-top"
            style={{ transform: "scaleY(0)" }}
          />
        </div>

        {/* Bottom Area: Mobile stacks full-width cookie bar above centered glass nav; Desktop places nav center & cookie right */}
        <div className="min-[900px]:contents flex flex-col items-center gap-3 px-4 pb-2">
          {!cookieDismissed && (
            <div
              role="region"
              aria-label="Cookie preferences"
              className="w-full min-[900px]:w-auto min-[900px]:absolute min-[900px]:bottom-5 min-[900px]:right-7 xl:right-11 z-30 flex items-center justify-between min-[900px]:justify-start gap-2.5 rounded-full pl-4 pr-1.5 py-1.5 backdrop-blur-md"
              style={{
                backgroundColor: "var(--story-glass-bg, rgba(28, 29, 17, 0.72))",
                border: "1px solid var(--story-glass-border, rgba(255, 255, 255, 0.14))",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/75">
                  COOKIE PREFERENCES
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-white/20" />
                <button
                  type="button"
                  onClick={dismissCookieBar}
                  className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/90 hover:text-white underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                >
                  MANAGE
                </button>
              </div>
              <button
                type="button"
                onClick={dismissCookieBar}
                className="rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ backgroundColor: "var(--story-cookie-btn, #5f6046)" }}
              >
                OKAY
              </button>
            </div>
          )}

          <nav
            aria-label="Quick actions"
            className="min-[900px]:absolute min-[900px]:bottom-5 min-[900px]:left-1/2 min-[900px]:-translate-x-1/2 z-30 flex items-center rounded-full px-4 py-2 shadow-lg"
            style={{
              backgroundColor: "var(--story-glass-bg, rgba(28, 29, 17, 0.72))",
              border: "1px solid var(--story-glass-border, rgba(255, 255, 255, 0.14))",
              backdropFilter: "blur(12px)",
            }}
          >
            <Link
              href={navItems[0].href}
              className="px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/90 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-full"
            >
              {navItems[0].label}
            </Link>
            <span
              aria-hidden="true"
              className="h-3.5 w-px mx-1"
              style={{
                backgroundColor: "var(--story-glass-border, rgba(255, 255, 255, 0.14))",
              }}
            />
            <Link
              href={navItems[1].href}
              className="px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/90 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-full"
            >
              {navItems[1].label}
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
