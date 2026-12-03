"use client";

import { useEffect, useRef } from "react";
import { Quote, Star } from "lucide-react";

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  location: string;
  system: string;
  rating: number;
  quote: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Patel Solar Engineering",
    role: "EPC Partner",
    location: "Ahmedabad, Gujarat",
    system: "X1 Boost G4 • 5 kW",
    rating: 5,
    quote:
      "The 50V low start-up voltage gives our residential customers noticeably earlier morning generation and steadier daily yield, even through peak Gujarat summers.",
  },
  {
    id: "rev-2",
    name: "Shreeji Agro & Cold Storage",
    role: "Commercial Rooftop",
    location: "Gandhinagar, Gujarat",
    system: "X3 Pro G2 • 30 kW",
    rating: 5,
    quote:
      "Commissioning was straightforward and remote app telemetry lets our facility team monitor string output in real time without needing an engineer on site.",
  },
  {
    id: "rev-3",
    name: "Awadh Renewables",
    role: "Commercial Installer",
    location: "Lucknow, Uttar Pradesh",
    system: "X3 MIC G2 • 15 kW",
    rating: 5,
    quote:
      "IP66 build quality holds up reliably through monsoon humidity and summer dust. Whenever we needed technical guidance, the service desk responded in one call.",
  },
  {
    id: "rev-4",
    name: "Noida Precision Components",
    role: "Industrial Plant",
    location: "Greater Noida, NCR",
    system: "X3 MGA – G2 • 60 kW",
    rating: 5,
    quote:
      "Export power control and I-V curve diagnostics simplified our factory grid compliance and keep multi-inverter array performance consistent across shifts.",
  },
  {
    id: "rev-5",
    name: "Mehta Residence",
    role: "Homeowner",
    location: "Surat, Gujarat",
    system: "X1 Mini G4 • 3 kW",
    rating: 5,
    quote:
      "Compact, silent, and effortless to track from the phone. Knowing there is 24/7 support and a clear warranty behind the unit gave our family complete peace of mind.",
  },
];

// Duplicate items once for seamless infinite continuous scrolling
const LOOP_REVIEWS = [...REVIEWS, ...REVIEWS];
const SCROLL_SPEED_PX_PER_SEC = 48;

export default function ReviewsCarouselSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartX = useRef(0);
  const offsetRef = useRef(0);

  // GPU translate3d 60fps marquee loop (works reliably across iOS, Android, and desktop)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = trackRef.current;
      if (el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          if (!isPausedRef.current && !isDraggingRef.current) {
            offsetRef.current += SCROLL_SPEED_PX_PER_SEC * dt;
          }
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          } else if (offsetRef.current < 0) {
            offsetRef.current += halfWidth;
          }
          el.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    isPausedRef.current = true;
    dragStartX.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if pointer capture is unsupported
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = e.clientX;
    offsetRef.current -= dx * 1.15;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    isPausedRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  return (
    <section className="bg-[#EAF2FF]/45 text-[#080B12] py-20 sm:py-24 lg:py-32 border-b border-[#E5E9F0] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="pb-10 border-b border-[#E5E9F0]">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              [09] CLIENT &amp; PARTNER REVIEWS
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.03] tracking-[-0.02em]">
              Trusted across{" "}
              <span className="italic text-[#101B32]">Indian rooftops.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Full-Bleed Continuous Infinite Marquee Track (pauses on hover & touch) */}
      <div
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onTouchEnd={() => {
          isPausedRef.current = false;
        }}
        onTouchCancel={() => {
          isPausedRef.current = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="mt-10 overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
      >
        <div
          ref={trackRef}
          className="flex gap-6 px-5 sm:px-8 lg:px-12 pb-4 w-max will-change-transform"
        >
          {LOOP_REVIEWS.map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              className="shrink-0 w-[84vw] sm:w-[400px] lg:w-[440px] bg-white border border-[#E5E9F0] p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#176BFF] transition-colors shadow-[0_16px_40px_-24px_rgba(8,11,18,0.14)]"
            >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div
                  className="flex items-center gap-1 text-[#176BFF]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-[#176BFF]" />
                  ))}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 bg-[#EAF2FF] text-[#176BFF]">
                  {review.system}
                </span>
              </div>

              <div>
                <Quote className="w-6 h-6 text-[#176BFF]/25 mb-2" />
                <p className="text-sm sm:text-base text-[#080B12]/90 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E5E9F0]">
              <h3 className="font-sans text-xl font-medium text-[#080B12]">
                {review.name}
              </h3>
              <p className="font-mono text-[11px] text-[#7D8798] mt-0.5">
                {review.role} • {review.location}
              </p>
            </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
