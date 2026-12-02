"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sun, Building2, Factory, Wrench, ShieldCheck, ArrowUpRight } from "lucide-react";

const EXPERTISE_CARDS = [
  {
    id: "residential",
    icon: Sun,
    titleDark: "Residential",
    titleMuted: "solar systems",
    description:
      "Convert rooftop solar DC into clean household AC with 50V low start-up voltage and real-time app monitoring (1.2 – 6 kW).",
    image: "/assets/scenes/residential-solar.jpg",
    href: "/single-phase",
  },
  {
    id: "commercial",
    icon: Building2,
    titleDark: "Commercial",
    titleMuted: "rooftop power",
    description:
      "Three-phase grid-tie performance up to 98.5% efficiency with 200% DC oversizing and intelligent load management.",
    image: "/assets/scenes/commercial-solar.jpg",
    href: "/three-phase",
  },
  {
    id: "industrial",
    icon: Factory,
    titleDark: "Industrial",
    titleMuted: "energy scale",
    description:
      "High-capacity 40–60 kW X3 MGA – G2 inverters featuring I-V curve diagnostics and integrated export power control.",
    image: "/assets/scenes/industrial-solar.jpg",
    href: "/products/x3-mga-g2",
  },
  {
    id: "monitoring",
    icon: ShieldCheck,
    titleDark: "Remote",
    titleMuted: "grid telemetry",
    description:
      "Continuous cloud diagnostics and IP66 environmental protection engineered for extreme Indian operating conditions.",
    image: "/assets/scenes/engineering-control.jpg",
    href: "/expertise",
  },
  {
    id: "support",
    icon: Wrench,
    titleDark: "After-sales",
    titleMuted: "field support",
    description:
      "24/7 complaint registration, auto-ticketing, one-call remote resolution, field visits, and 72-hour replacement terms.",
    image: "/assets/scenes/hero-solar-architecture.jpg",
    href: "/support",
  },
];

export default function ExpertiseCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Drag-to-slide state for the card track
  const isDraggingTrack = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const didDrag = useRef(false);

  // Drag-to-scrub state for the bottom pill bar
  const isDraggingPill = useRef(false);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    isDraggingTrack.current = true;
    didDrag.current = false;
    dragStartX.current = e.clientX;
    dragScrollLeft.current = trackRef.current.scrollLeft;
    trackRef.current.setPointerCapture(e.pointerId);
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingTrack.current || !trackRef.current) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) didDrag.current = true;
    trackRef.current.scrollLeft = dragScrollLeft.current - dx * 1.35;
  };

  const onTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingTrack.current || !trackRef.current) return;
    isDraggingTrack.current = false;
    try {
      trackRef.current.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  const scrubFromPill = (clientX: number) => {
    if (!pillRef.current || !trackRef.current) return;
    const rect = pillRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const maxScroll = trackRef.current.scrollWidth - trackRef.current.clientWidth;
    trackRef.current.scrollLeft = ratio * maxScroll;
  };

  return (
    <section
      className="py-20 sm:py-28 overflow-hidden"
      style={{ backgroundColor: "var(--carousel-bg)" }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Two-Tone Title */}
        <div className="text-center mb-14">
          <h2
            className="font-sans font-light tracking-[-0.025em]"
            style={{
              fontSize: "clamp(36px, 4.5vw, 56px)",
              color: "var(--hero-ink)",
            }}
          >
            Our <span style={{ color: "var(--hero-muted)" }}>expertise</span>
          </h2>
        </div>

        {/* Horizontal Slidable & Scroll-Snap Row (Native scrollbar completely hidden) */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={onTrackPointerDown}
          onPointerMove={onTrackPointerMove}
          onPointerUp={onTrackPointerUp}
          onPointerCancel={onTrackPointerUp}
          className="no-scrollbar flex gap-5 overflow-x-auto pb-2 cursor-grab active:cursor-grabbing select-none"
        >
          {EXPERTISE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                draggable={false}
                onClick={(e) => {
                  if (didDrag.current) e.preventDefault();
                }}
                className="group relative shrink-0 w-[280px] h-[380px] md:hover:w-[340px] flex flex-col justify-between p-7 overflow-hidden select-none"
                style={{
                  backgroundColor: "var(--carousel-card-bg)",
                  borderRadius: "var(--carousel-card-radius)",
                  transitionProperty: "width, flex-grow, transform",
                  transitionDuration: "var(--carousel-hover-duration)",
                  transitionTimingFunction: "var(--hero-cycle-ease)",
                }}
              >
                {/* Full-bleed background photo: clear glimpse at rest, full reveal on hover */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-75 group-hover:opacity-100 transition-opacity"
                  style={{ transitionDuration: "var(--carousel-hover-duration)" }}
                >
                  <Image
                    src={card.image}
                    alt={`${card.titleDark} ${card.titleMuted}`}
                    fill
                    sizes="340px"
                    draggable={false}
                    className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  />
                  {/* Light bottom gradient at rest so title stays legible while photo shows clearly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/30 to-transparent group-hover:opacity-0 transition-opacity duration-500" />
                  {/* Dark bottom gradient overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
                </div>

                {/* Top-Left Red Icon (turns white on hover) */}
                <div className="relative z-10 flex items-center justify-between">
                  <Icon
                    className="w-7 h-7 transition-colors duration-300 text-[var(--carousel-icon-accent)] group-hover:text-white"
                    strokeWidth={1.75}
                  />
                  <ArrowUpRight className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Bottom-Left Two-Tone Title + Hover Description */}
                <div className="relative z-10 space-y-2.5">
                  <h3 className="text-[24px] leading-[1.18] font-normal tracking-[-0.015em] transition-colors duration-300 text-[#1a1a1a] group-hover:text-white">
                    <span>{card.titleDark}</span>{" "}
                    <span className="transition-colors duration-300 text-[#9a8a8e] group-hover:text-white/80">
                      {card.titleMuted}
                    </span>
                  </h3>

                  <p className="text-[13px] leading-[1.45] text-white/85 max-h-0 opacity-0 overflow-hidden group-hover:max-h-28 group-hover:opacity-100 transition-all duration-500">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Interactive Second Bar: White Pill with Custom Scroll-Progress Bar (Slide/Click to scrub) */}
        <div className="mt-10 flex justify-center">
          <div
            ref={pillRef}
            onPointerDown={(e) => {
              isDraggingPill.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scrubFromPill(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isDraggingPill.current) scrubFromPill(e.clientX);
            }}
            onPointerUp={(e) => {
              isDraggingPill.current = false;
              try {
                e.currentTarget.releasePointerCapture(e.pointerId);
              } catch {
                // ignore
              }
            }}
            role="slider"
            aria-label="Slide expertise cards"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress * 100)}
            tabIndex={0}
            className="bg-white rounded-full px-4 py-3 shadow-sm flex items-center w-48 sm:w-64 cursor-pointer touch-none"
          >
            <div className="relative w-full h-[3px] bg-[#ece7e2] rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-[#1a1a1a] rounded-full transition-transform duration-100 ease-out"
                style={{
                  width: "36%",
                  transform: `translateX(${scrollProgress * 177}%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
