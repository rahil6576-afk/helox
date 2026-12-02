"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { prefersReducedMotion } from "@/lib/gsap";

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
  const [isPaused, setIsPaused] = useState(false);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);

  // Continuous 60fps marquee loop with seamless wrap-around
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = trackRef.current;
      if (el && !isPaused && !isDragging.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += SCROLL_SPEED_PX_PER_SEC * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const stepByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const step = 450;
    if (direction === -1 && el.scrollLeft < step) {
      el.scrollLeft += halfWidth;
    } else if (direction === 1 && el.scrollLeft + step >= halfWidth) {
      el.scrollLeft -= halfWidth;
    }
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartScroll.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!isDragging.current || !el) return;
    const halfWidth = el.scrollWidth / 2;
    const dx = e.clientX - dragStartX.current;
    let next = dragStartScroll.current - dx * 1.25;
    if (halfWidth > 0) {
      if (next < 0) {
        next += halfWidth;
        dragStartScroll.current += halfWidth;
      } else if (next >= halfWidth) {
        next -= halfWidth;
        dragStartScroll.current -= halfWidth;
      }
    }
    el.scrollLeft = next;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!isDragging.current || !el) return;
    isDragging.current = false;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  return (
    <section className="bg-[#EAF2FF]/45 text-[#080B12] py-20 sm:py-24 lg:py-32 border-b border-[#E5E9F0] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Manual Step Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E9F0]">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              [09] CLIENT &amp; PARTNER REVIEWS
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em]">
              Trusted across{" "}
              <span className="italic text-[#101B32]">Indian rooftops.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => stepByCard(-1)}
              className="h-11 w-11 rounded-full border border-[#E5E9F0] bg-white text-[#080B12] flex items-center justify-center hover:border-[#176BFF] hover:text-[#176BFF] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => stepByCard(1)}
              className="h-11 w-11 rounded-full border border-[#E5E9F0] bg-white text-[#080B12] flex items-center justify-center hover:border-[#176BFF] hover:text-[#176BFF] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Continuous Infinite Marquee Track (also draggable) */}
      <div
        ref={trackRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="no-scrollbar mt-10 flex gap-6 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-4 cursor-grab active:cursor-grabbing select-none"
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
              <h3 className="font-serif text-xl text-[#080B12]">{review.name}</h3>
              <p className="font-mono text-[11px] text-[#7D8798] mt-0.5">
                {review.role} • {review.location}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
