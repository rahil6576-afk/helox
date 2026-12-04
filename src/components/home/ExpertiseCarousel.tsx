"use client";

import Image from "next/image";
import Link from "next/link";
import { Sun, Building2, Factory, ShieldCheck, ArrowUpRight } from "lucide-react";
import { updateParticleEngineState } from "@/lib/particleEngine";

const EXPERTISE_CARDS = [
  {
    id: "residential",
    icon: Sun,
    titleDark: "Residential",
    titleMuted: "inverter systems",
    description:
      "Convert rooftop solar DC into clean household AC with 50V low start-up voltage and real-time app monitoring (1.2 – 6 kW).",
    image: "/assets/scenes/residential-inverter.jpg",
    href: "/single-phase",
  },
  {
    id: "commercial",
    icon: Building2,
    titleDark: "Commercial",
    titleMuted: "grid-tie inverters",
    description:
      "Three-phase grid-tie performance up to 98.5% efficiency with 200% DC oversizing and intelligent load management.",
    image: "/assets/scenes/commercial-inverter.jpg",
    href: "/three-phase",
  },
  {
    id: "industrial",
    icon: Factory,
    titleDark: "Industrial",
    titleMuted: "inverter scale",
    description:
      "High-capacity 40–60 kW X3 MGA – G2 inverters featuring I-V curve diagnostics and integrated export power control.",
    image: "/assets/scenes/industrial-inverters.jpg",
    href: "/products/x3-mga-g2",
  },
  {
    id: "monitoring",
    icon: ShieldCheck,
    titleDark: "Remote",
    titleMuted: "grid telemetry",
    description:
      "Continuous cloud diagnostics and IP66 environmental protection engineered for extreme Indian operating conditions.",
    image: "/assets/scenes/engineering-telemetry.jpg",
    href: "/expertise",
  },
];

export default function ExpertiseCarousel() {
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

        {/* 4-Column Responsive Grid (no scroll bar, fits full container width) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EXPERTISE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                onMouseEnter={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const vw = Math.max(1, window.innerWidth);
                  const vh = Math.max(1, window.innerHeight);
                  updateParticleEngineState({
                    cardHoverActive: 1,
                    cardHoverRect: [
                      (r.left / vw) * 2 - 1,
                      1 - (r.bottom / vh) * 2,
                      (r.right / vw) * 2 - 1,
                      1 - (r.top / vh) * 2,
                    ],
                  });
                }}
                onMouseLeave={() => {
                  updateParticleEngineState({ cardHoverActive: 0 });
                }}
                className="group relative h-[380px] sm:h-[400px] flex flex-col justify-between p-7 overflow-hidden select-none transition-all duration-500 hover:-translate-y-1 hover:ring-1 hover:ring-[#176BFF]/55"
                style={{
                  backgroundColor: "var(--carousel-card-bg)",
                  borderRadius: "var(--carousel-card-radius)",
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  />
                  {/* Light bottom gradient at rest so title stays legible while photo shows clearly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-white/30 to-transparent group-hover:opacity-0 transition-opacity duration-500" />
                  {/* Dark bottom gradient overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
                </div>

                {/* Top-Left Accent Icon */}
                <div className="relative z-10 flex items-center justify-between">
                  <Icon
                    className="w-7 h-7 transition-colors duration-300 text-[#176BFF] group-hover:text-white"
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
      </div>
    </section>
  );
}
