"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import { PRODUCTS, Product } from "@/data/products";

const FLY_CONFIGS = [
  { flyX: "-140px", flyY: "-90px", flyRot: -12, settleRot: -2, floatDur: "4.8s", floatDelay: "0s" },
  { flyX: "0px", flyY: "110px", flyRot: 8, settleRot: 1, floatDur: "5.4s", floatDelay: "0.4s" },
  { flyX: "140px", flyY: "-80px", flyRot: 12, settleRot: 2, floatDur: "5.1s", floatDelay: "0.2s" },
  { flyX: "-120px", flyY: "95px", flyRot: -10, settleRot: -1, floatDur: "5.7s", floatDelay: "0.6s" },
  { flyX: "110px", flyY: "105px", flyRot: 10, settleRot: 1, floatDur: "5.0s", floatDelay: "0.8s" },
];

// Particle dot coordinates (0..100 x 0..120 viewBox) forming large numerals 1, 2, 3, 4, 5
const DIGIT_POINTS: Record<number, [number, number][]> = {
  1: [
    [36, 26], [44, 20], [52, 14], [52, 24], [52, 34], [52, 44], [52, 54], [52, 64],
    [52, 74], [52, 84], [52, 94], [52, 104], [34, 104], [43, 104], [61, 104], [70, 104],
    [48, 20], [56, 30], [48, 40], [56, 50], [48, 60], [56, 70], [48, 80], [56, 90],
  ],
  2: [
    [26, 28], [34, 18], [48, 14], [62, 16], [72, 24], [74, 36], [68, 48], [58, 58],
    [46, 68], [34, 80], [26, 92], [24, 104], [36, 104], [48, 104], [60, 104], [74, 104],
    [40, 22], [56, 20], [66, 30], [62, 52], [40, 74], [54, 98],
  ],
  3: [
    [28, 24], [40, 16], [56, 14], [68, 20], [72, 32], [66, 44], [54, 52], [44, 54],
    [58, 58], [70, 68], [74, 82], [68, 96], [56, 104], [40, 104], [28, 96], [48, 20],
    [64, 38], [66, 76], [48, 98],
  ],
  4: [
    [60, 14], [52, 26], [44, 38], [36, 50], [28, 62], [22, 72], [32, 72], [44, 72],
    [56, 72], [68, 72], [78, 72], [60, 28], [60, 42], [60, 56], [60, 72], [60, 84],
    [60, 96], [60, 106], [48, 44], [38, 66],
  ],
  5: [
    [72, 16], [60, 16], [46, 16], [32, 16], [30, 28], [28, 40], [28, 52], [40, 50],
    [54, 50], [66, 56], [74, 68], [74, 82], [68, 96], [56, 104], [40, 104], [28, 96],
    [52, 22], [34, 46], [62, 62], [64, 90],
  ],
};

// Precompute curved particle arrow points from top-right (1040, 88) bulging left-to-right toward ALL PRODUCTS (~980, 515)
function buildCurvedArrowDots() {
  const dots: { x: number; y: number; r: number; op: number }[] = [];
  // Cubic bezier: P0=(1040, 88) -> P1=(870, 230) [left bulge] -> P2=(1160, 385) [right bulge] -> P3=(995, 510)
  const p0 = { x: 1040, y: 88 };
  const p1 = { x: 870, y: 230 };
  const p2 = { x: 1160, y: 385 };
  const p3 = { x: 995, y: 510 };

  const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y;

    dots.push({
      x,
      y,
      r: i % 3 === 0 ? 2.2 : 1.4,
      op: 0.45 + 0.45 * t,
    });
    // Subtle secondary scatter particle along the curve
    if (i % 2 === 0) {
      dots.push({
        x: x + ((i % 4 === 0 ? 1 : -1) * 5),
        y: y + ((i % 3 === 0 ? 1 : -1) * 4),
        r: 1.1,
        op: 0.35,
      });
    }
  }

  // Arrowhead chevron at P3 pointing down-left toward ALL PRODUCTS circle
  const headWings: [number, number][] = [
    [995, 510], [1002, 496], [1009, 482], [1016, 468],
    [995, 510], [1011, 508], [1027, 506], [1042, 504],
  ];
  for (const [hx, hy] of headWings) {
    dots.push({ x: hx, y: hy, r: 2.1, op: 0.95 });
  }

  return dots;
}

const CURVED_ARROW_DOTS = buildCurvedArrowDots();

function ParticleDigit({ num }: { num: number }) {
  const pts = DIGIT_POINTS[num] ?? DIGIT_POINTS[1];
  return (
    <svg
      viewBox="0 0 100 120"
      aria-hidden="true"
      className="pointer-events-none absolute -left-7 sm:-left-10 -top-6 w-16 h-20 sm:w-20 sm:h-24 z-10 select-none"
    >
      {pts.map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx % 3 === 0 ? 2.4 : 1.6}
          fill={idx % 2 === 0 ? "#176BFF" : "#347BEA"}
          fillOpacity={idx % 4 === 0 ? 0.9 : 0.65}
        />
      ))}
    </svg>
  );
}

function EditorialProductCard({
  product,
  index,
  reducedMotion,
  cardRef,
}: {
  product: Product;
  index: number;
  reducedMotion: boolean;
  cardRef: (el: HTMLAnchorElement | null) => void;
}) {
  const num = String(index + 1).padStart(2, "0");
  const cfg = FLY_CONFIGS[index] ?? FLY_CONFIGS[0];

  const floatStyle = {
    "--float-dur": cfg.floatDur,
    "--float-delay": cfg.floatDelay,
  } as CSSProperties;

  return (
    <Link
      ref={cardRef}
      href={`/products/${product.slug}`}
      className="group relative block max-w-[240px] lg:max-w-[250px] mx-auto will-change-[transform,opacity]"
    >
      {/* Large particle-formed number 1..5 near each image */}
      <ParticleDigit num={index + 1} />

      <div className="relative z-20 aspect-[4/3.5] w-full overflow-hidden bg-[#ECEEF2] border border-[#E5E9F0] p-4 sm:p-5 flex items-center justify-center shadow-[0_18px_40px_-24px_rgba(8,11,18,0.22)] group-hover:shadow-[0_24px_50px_-20px_rgba(23,107,255,0.24)] group-hover:border-[#176BFF] transition-all duration-500">
        <span className="absolute top-3 left-3.5 font-mono text-[11px] tracking-[0.12em] text-[#7D8798] group-hover:text-[#176BFF] transition-colors">
          {num}
        </span>
        <span className="absolute top-3 right-3.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7D8798]">
          {product.phase === "single-phase" ? "1-PHASE" : "3-PHASE"}
        </span>

        {/* Subtle continuous floating inverter image + soft ground shadow */}
        <div
          style={floatStyle}
          className={`relative flex flex-col items-center justify-center h-[72%] w-full ${
            !reducedMotion ? "hx-inverter-float" : ""
          }`}
        >
          <Image
            src={product.image}
            alt={product.displayName}
            width={220}
            height={220}
            className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1 drop-shadow-[0_12px_18px_rgba(8,11,18,0.14)]"
          />
          <span
            aria-hidden="true"
            className="mt-1 h-2 w-24 rounded-full bg-[#080B12]/10 blur-[4px] transition-all duration-500 group-hover:w-28 group-hover:bg-[#176BFF]/20"
          />
        </div>
      </div>

      <div className="relative z-20 mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
        <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-[#080B12] group-hover:text-[#176BFF] transition-colors">
          {product.displayName}
        </h3>
        <span className="font-mono text-[11px] text-[#7D8798] shrink-0">
          {product.powerRange}
        </span>
      </div>
    </Link>
  );
}

export default function ProductShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const curvedArrowRef = useRef<SVGSVGElement>(null);
  const ctaBubbleRef = useRef<HTMLAnchorElement>(null);
  const ctaTextRef = useRef<HTMLSpanElement>(null);
  const ctaUnderlineRef = useRef<HTMLSpanElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    const raf = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  // Scroll-synchronized flying gallery + curved particle arrow + ALL PRODUCTS drop expansion
  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsap();

    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const arrowDots = curvedArrowRef.current?.querySelectorAll(".hx-arrow-dot");
    const bubble = ctaBubbleRef.current;
    const ctaText = ctaTextRef.current;
    const underline = ctaUnderlineRef.current;
    const stage = stageRef.current;
    if (!stage || !cards.length) return;

    const mm = gsap.matchMedia();

    const buildTimeline = (pinStage: boolean) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: pinStage ? "top top" : "top 85%",
          end: pinStage ? "+=180%" : "bottom 65%",
          pin: pinStage,
          scrub: 0.6,
          anticipatePin: pinStage ? 1 : 0,
          invalidateOnRefresh: true,
        },
      });

      // 1. Product cards + particle numbers 1..5 fly in and stick on screen
      cards.forEach((card, idx) => {
        const cfg = FLY_CONFIGS[idx] ?? FLY_CONFIGS[0];
        tl.fromTo(
          card,
          {
            x: parseFloat(cfg.flyX),
            y: parseFloat(cfg.flyY),
            rotation: cfg.flyRot,
            scale: 0.78,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: cfg.settleRot,
            scale: 1,
            opacity: 1,
            duration: 0.38,
            ease: "power3.out",
          },
          idx * 0.07
        );
      });

      // 2. Curved particle arrow forms from top-right bulging left-to-right toward ALL PRODUCTS
      if (arrowDots && arrowDots.length) {
        tl.fromTo(
          arrowDots,
          { opacity: 0, scale: 0.2 },
          {
            opacity: 1,
            scale: 1,
            stagger: 0.004,
            duration: 0.22,
            ease: "power2.out",
          },
          0.32
        );
      }

      // 3. Small blue drop expands into the ALL PRODUCTS circle
      if (bubble) {
        tl.fromTo(
          bubble,
          { scale: 0.18 },
          {
            scale: 1,
            duration: 0.36,
            ease: "power3.out",
          },
          0.36
        );
      }

      // 4. ALL PRODUCTS text fades in after expansion
      if (ctaText) {
        tl.fromTo(
          ctaText,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.16,
            ease: "power2.out",
          },
          0.64
        );
      }

      // 5. Thin glowing underline sweeps in from outside and centers under ALL PRODUCTS
      if (underline) {
        tl.fromTo(
          underline,
          { opacity: 0, x: -180, scaleX: 0.3 },
          {
            opacity: 0.92,
            x: 0,
            scaleX: 1,
            duration: 0.2,
            ease: "power3.out",
          },
          0.74
        );
      }

      tl.to({}, { duration: 0.12 }, 0.94);
      return tl;
    };

    mm.add("(min-width: 768px)", () => {
      const tl = buildTimeline(true);
      return () => tl.kill();
    });

    mm.add("(max-width: 767px)", () => {
      const tl = buildTimeline(false);
      return () => tl.kill();
    });

    return () => {
      mm.revert();
    };
  }, []);

  const p0 = PRODUCTS[0];
  const p1 = PRODUCTS[1];
  const p2 = PRODUCTS[2];
  const p3 = PRODUCTS[3];
  const p4 = PRODUCTS[4];

  return (
    <section
      ref={sectionRef}
      className="bg-white text-[#080B12] border-b border-[#E5E9F0] overflow-x-clip"
    >
      <div
        ref={stageRef}
        className="relative w-full md:min-h-[100svh] py-16 md:py-12 flex flex-col justify-center overflow-hidden"
      >
        {/* Single Curved Particle Arrow (top-right bulging left-to-right, pointing to ALL PRODUCTS) */}
        <svg
          ref={curvedArrowRef}
          viewBox="0 0 1200 760"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0 w-full h-full z-10"
        >
          {CURVED_ARROW_DOTS.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={idx % 3 === 0 ? "#176BFF" : "#347BEA"}
              fillOpacity={dot.op}
              className="hx-arrow-dot"
            />
          ))}
        </svg>

        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Top Row: Left Card (1) | Centered Bold Display Title + Card (2) | Right Card (3) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="md:col-span-4 md:pt-6">
              {p0 && (
                <EditorialProductCard
                  product={p0}
                  index={0}
                  reducedMotion={reducedMotion}
                  cardRef={(el) => {
                    cardRefs.current[0] = el;
                  }}
                />
              )}
            </div>

            <div className="md:col-span-4 flex flex-col items-center text-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF] mb-2">
                [06] DISCOVER HELOX RANGE
              </span>
              <h2
                className="font-sans font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[#080B12]"
                style={{ fontSize: "clamp(42px, 5.2vw, 76px)" }}
              >
                HELOX
                <br />
                RANGE
              </h2>

              <div className="w-full max-w-[250px] mt-8 md:mt-10 text-left">
                {p1 && (
                  <EditorialProductCard
                    product={p1}
                    index={1}
                    reducedMotion={reducedMotion}
                    cardRef={(el) => {
                      cardRefs.current[1] = el;
                    }}
                  />
                )}
              </div>
            </div>

            <div className="md:col-span-4 md:pt-4">
              {p2 && (
                <EditorialProductCard
                  product={p2}
                  index={2}
                  reducedMotion={reducedMotion}
                  cardRef={(el) => {
                    cardRefs.current[2] = el;
                  }}
                />
              )}
            </div>
          </div>

          {/* Second Row: Staggered 4 & 5 + ALL PRODUCTS Button */}
          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="md:col-span-4">
              {p3 && (
                <EditorialProductCard
                  product={p3}
                  index={3}
                  reducedMotion={reducedMotion}
                  cardRef={(el) => {
                    cardRefs.current[3] = el;
                  }}
                />
              )}
            </div>

            <div className="md:col-span-4">
              {p4 && (
                <EditorialProductCard
                  product={p4}
                  index={4}
                  reducedMotion={reducedMotion}
                  cardRef={(el) => {
                    cardRefs.current[4] = el;
                  }}
                />
              )}
            </div>

            <div className="md:col-span-4 flex flex-col items-center justify-center">
              <Link
                ref={ctaBubbleRef}
                href="/single-phase"
                aria-label="Explore All Helox Power Products"
                className="group relative h-[200px] w-[200px] sm:h-[220px] sm:w-[220px] rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white flex flex-col items-center justify-center text-center cursor-pointer shadow-[0_24px_60px_-15px_rgba(23,107,255,0.5)] transition-colors duration-300 hover:shadow-[0_28px_75px_-10px_rgba(23,107,255,0.68)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176BFF]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
                >
                  <span className="block h-full w-full -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </span>

                <span
                  ref={ctaTextRef}
                  className="relative z-10 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] font-medium"
                >
                  ALL PRODUCTS
                </span>

                <span
                  ref={ctaUnderlineRef}
                  aria-hidden="true"
                  className="relative z-10 mt-2.5 h-[1.5px] w-[72px] bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] group-hover:shadow-[0_0_12px_rgba(255,255,255,0.95)]"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
