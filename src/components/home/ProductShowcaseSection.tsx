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

  // Scroll-synchronized flying gallery + ALL PRODUCTS drop expansion
  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsap();

    const cards = cardRefs.current.filter(Boolean) as HTMLAnchorElement[];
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

      // 1. Product cards fly in and stick on screen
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

      // 2. Small blue drop expands into the ALL PRODUCTS circle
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
      const mobileTweens: gsap.core.Animation[] = [];

      // Mobile: each product card flies in one-by-one as it enters the viewport (scrubbed for reverse scroll too)
      cards.forEach((card, idx) => {
        const cfg = FLY_CONFIGS[idx] ?? FLY_CONFIGS[0];
        const tween = gsap.fromTo(
          card,
          {
            x: parseFloat(cfg.flyX) * 0.45,
            y: 64,
            rotation: cfg.flyRot * 0.6,
            scale: 0.84,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: cfg.settleRot,
            scale: 1,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 48%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );
        mobileTweens.push(tween);
      });

      // Mobile: ALL PRODUCTS blue drop + text fade + underline sweep on its own scroll trigger
      if (bubble) {
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: bubble,
            start: "top 92%",
            end: "top 54%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });
        ctaTl.fromTo(
          bubble,
          { scale: 0.18 },
          { scale: 1, duration: 0.55, ease: "power3.out" },
          0
        );
        if (ctaText) {
          ctaTl.fromTo(
            ctaText,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" },
            0.45
          );
        }
        if (underline) {
          ctaTl.fromTo(
            underline,
            { opacity: 0, x: -140, scaleX: 0.3 },
            { opacity: 0.92, x: 0, scaleX: 1, duration: 0.32, ease: "power3.out" },
            0.62
          );
        }
        mobileTweens.push(ctaTl);
      }

      return () => {
        mobileTweens.forEach((anim) => anim.kill());
      };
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
                DISCOVER HELOX RANGE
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
