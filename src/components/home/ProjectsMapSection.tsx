"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import indiaMap from "@svg-maps/india";
import { ChevronLeft, ChevronRight, Expand, MapPin, ArrowUpRight, Radio, Zap, X } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import { PROJECT_NODES, ProjectNode } from "@/data/projects";

interface IndiaLocation {
  id: string;
  name: string;
  path: string;
}

const INDIA_LOCATIONS: IndiaLocation[] = indiaMap.locations;

const PROJECT_CATEGORIES = [
  "All Projects",
  "Headquarters",
  "Residential",
  "Commercial",
  "Industrial",
] as const;

const MARKER_META: Record<
  string,
  {
    label: string;
    connections: string;
    dx: number;
    dy: number;
    anchor?: "start" | "end";
    popoverSide: "left" | "right";
  }
> = {
  "gandhinagar-hq": {
    label: "KUDASAN",
    connections: "140+ Active Connections",
    dx: -14,
    dy: -12,
    anchor: "end",
    popoverSide: "left",
  },
  "gujarat-residential": {
    label: "AHMEDABAD",
    connections: "320+ Active Connections",
    dx: -14,
    dy: 16,
    anchor: "end",
    popoverSide: "left",
  },
  "lucknow-regional": {
    label: "LUCKNOW",
    connections: "185+ Active Connections",
    dx: 14,
    dy: 4,
    anchor: "start",
    popoverSide: "right",
  },
  "ncr-industrial": {
    label: "GREATER NOIDA",
    connections: "210+ Active Connections",
    dx: 14,
    dy: -8,
    anchor: "start",
    popoverSide: "right",
  },
};

const STATE_ID_FOR_NODE: Record<string, string> = {
  "gandhinagar-hq": "gj",
  "gujarat-residential": "gj",
  "lucknow-regional": "up",
  "ncr-industrial": "up",
};

const LEFT_METRICS = [
  { value: "1.2 – 60 kW", label: "Grid-Tie Inverter Range" },
  { value: "98.5%", label: "Peak Conversion Efficiency" },
];

const RIGHT_METRICS = [
  { value: "855+", label: "Active Regional Connections" },
  { value: "24 / 7", label: "Remote Cloud Telemetry" },
];

export default function ProjectsMapSection({
  theme = "dark",
}: {
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PROJECT_CATEGORIES)[number]>("All Projects");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const mapSvgRef = useRef<SVGSVGElement>(null);

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECT_NODES
      : PROJECT_NODES.filter((node) => node.category === selectedCategory);

  const inspectedId = hoveredId ?? activeId;
  const inspectedNode: ProjectNode | null = inspectedId
    ? PROJECT_NODES.find((n) => n.id === inspectedId) || null
    : null;
  const hqNode = PROJECT_NODES[0];
  const activeStateId = inspectedNode ? STATE_ID_FOR_NODE[inspectedNode.id] : undefined;
  const inspectedMeta = inspectedNode ? MARKER_META[inspectedNode.id] : undefined;
  const lightboxNode = lightboxIndex !== null ? filteredProjects[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredProjects.length]);

  // Particle / dotted-formation reveal animation on India map when scrolled into view
  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsap();

    const ctx = gsap.context(() => {
      if (!mapStageRef.current || !mapSvgRef.current) return;
      const statePaths = mapSvgRef.current.querySelectorAll(".india-state-path");

      gsap.fromTo(
        mapSvgRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mapStageRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        statePaths,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: { amount: 0.6, from: "center" },
          ease: "power2.out",
          scrollTrigger: {
            trigger: mapStageRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, mapStageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className={`py-24 lg:py-36 border-b overflow-hidden ${isLight
        ? "bg-white text-[#080B12] border-[#E5E9F0]"
        : "bg-[#070A12] text-white border-white/10"
        }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Stage 1 Header: OUR PROJECTS & CATEGORIES */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b ${isLight ? "border-[#E5E9F0]" : "border-white/10"
            }`}
        >
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1677FF]">
              [07] OUR PROJECTS &amp; REGIONAL PRESENCE
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.03] tracking-[-0.02em]">
              Powering real-world{" "}
              <span className={`italic ${isLight ? "text-[#176BFF]" : "text-[#E5EEFF]"}`}>
                possibilities.
              </span>
            </h2>
          </div>

          <Link
            href="/projects"
            className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#1677FF] transition-colors shrink-0 ${isLight ? "hover:text-[#080B12]" : "hover:text-white"
              }`}
          >
            VIEW ALL PROJECTS
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`hx-pill-effect rounded-full px-5 py-2 text-xs sm:text-sm font-medium border transition-all duration-300 ${isActive
                  ? "[--hx-pill-fill:#080B12] bg-[#176BFF] border-[#176BFF] text-white shadow-[0_8px_20px_-6px_rgba(23,107,255,0.55)]"
                  : isLight
                    ? "[--hx-pill-fill:#176BFF] bg-white border-[#E5E9F0] text-[#5C6676] hover:border-[#176BFF] hover:text-white"
                    : "[--hx-pill-fill:#176BFF] bg-white/5 border-white/15 text-[#94A3B8] hover:border-[#176BFF] hover:text-white"
                  }`}
              >
                {category === "All Projects" ? category : `${category} Solar`}
              </button>
            );
          })}
        </div>

        {/* Stage 1: 3-Column Rounded Photo Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((node, idx) => (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                setActiveId(node.id);
                setLightboxIndex(idx);
              }}
              className={`group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-[#0D1728] text-left hover:border-[#176BFF] transition-all duration-500 cursor-pointer ${isLight
                ? "border-[#E5E9F0] shadow-[0_16px_36px_-20px_rgba(8,11,18,0.22)]"
                : "border-white/10"
                }`}
            >
              <Image
                src={node.image}
                alt={node.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/95 via-[#070A12]/30 to-transparent" />

              <span className="absolute top-4 left-4 rounded-full px-3 py-1 bg-[#070A12]/75 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5EEFF]">
                {node.category}
              </span>
              <span className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-white/95 text-[#080B12] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] shadow-md">
                <Expand className="w-3 h-3 text-[#176BFF]" />
                View
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-1.5">
                <h3 className="font-sans text-lg sm:text-xl font-semibold text-white group-hover:text-[#BFE0F0] transition-colors">
                  {node.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#CBD5E1]">
                  <span className="inline-flex items-center gap-1 text-[#176BFF] font-medium">
                    <Zap className="w-3.5 h-3.5" />
                    {node.systemSeries.split("(")[0].trim()}
                  </span>
                  <span className="text-white/35">•</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />
                    {node.location} • {node.state}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Stage 2: Centered India Map Surrounded by Metrics + Floating Marker Popover */}
        <div
          ref={mapStageRef}
          className={`mt-16 relative border p-6 sm:p-10 lg:p-14 overflow-hidden ${isLight
            ? "bg-[#F8FAFC] border-[#E5E9F0] bg-tech-grid-light"
            : "bg-[#070A12] border-[#174B9B]/35 bg-tech-grid"
            }`}
        >
          <div
            className={`relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 border-b ${isLight ? "border-[#E5E9F0]" : "border-white/10"
              }`}
          >
            <div
              className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] ${isLight ? "text-[#080B12]" : "text-[#E5EEFF]"
                }`}
            >
              <Radio className="w-3.5 h-3.5 text-[#1677FF] animate-pulse" />
              <span>INDIA DEPLOYMENT &amp; SERVICE TOPOLOGY</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798]">
              CLICK OR HOVER A CITY MARKER TO VIEW CONNECTIONS
            </span>
          </div>

          {/* 3-Column Centered Composition: Left Metrics | Center India Map | Right Metrics */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 py-8 lg:py-10">
            {/* Left Nearby Metrics */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-14 text-center lg:text-left order-2 lg:order-1">
              {LEFT_METRICS.map((m) => (
                <div key={m.label} className="space-y-1.5">
                  <div
                    className={`font-sans text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${isLight ? "text-[#080B12]" : "text-white"
                      }`}
                  >
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Center: Geographically Accurate India SVG Map + Non-Obstructing Marker Hover/Click Popover */}
            <div className="lg:col-span-6 flex items-center justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-[460px]">
                <svg
                  ref={mapSvgRef}
                  viewBox={indiaMap.viewBox}
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Geographically accurate interactive map of India showing Helox Power regional connections"
                >
                  <defs>
                    <filter
                      id="india-silhouette-glow"
                      x="-12%"
                      y="-12%"
                      width="124%"
                      height="124%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="0"
                        stdDeviation="7"
                        floodColor="#1677FF"
                        floodOpacity="0.35"
                      />
                    </filter>

                    <pattern
                      id="india-particle-dots"
                      width="7"
                      height="7"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="2" cy="2" r="1.05" fill="#1677FF" fillOpacity="0.45" />
                    </pattern>

                    <filter id="marker-glow" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <g filter="url(#india-silhouette-glow)">
                    {INDIA_LOCATIONS.map((loc) => (
                      <path
                        key={`outer-${loc.id}`}
                        d={loc.path}
                        fill={isLight ? "#EAF2FF" : "#0D1728"}
                        stroke={isLight ? "#176BFF" : "#174B9B"}
                        strokeWidth="1.35"
                        strokeLinejoin="round"
                      />
                    ))}
                  </g>

                  <g>
                    {INDIA_LOCATIONS.map((loc) => {
                      const isHighlightedState = loc.id === activeStateId;
                      return (
                        <path
                          key={loc.id}
                          d={loc.path}
                          fill={
                            isHighlightedState
                              ? isLight
                                ? "#D2E4FF"
                                : "#122647"
                              : "url(#india-particle-dots)"
                          }
                          stroke={
                            isHighlightedState
                              ? "#1677FF"
                              : isLight
                                ? "#93C5FD"
                                : "#19365F"
                          }
                          strokeWidth={isHighlightedState ? "1.1" : "0.75"}
                          strokeLinejoin="round"
                          className="india-state-path transition-colors duration-300"
                        >
                          <title>{loc.name}</title>
                        </path>
                      );
                    })}
                  </g>

                  {PROJECT_NODES.filter((n) => n.id !== hqNode.id).map((node) => {
                    const isActiveLink =
                      node.id === inspectedId || hqNode.id === inspectedId;
                    return (
                      <line
                        key={`link-${node.id}`}
                        x1={hqNode.mapPos.x}
                        y1={hqNode.mapPos.y}
                        x2={node.mapPos.x}
                        y2={node.mapPos.y}
                        stroke={isActiveLink ? "#1677FF" : "#174B9B"}
                        strokeOpacity={isActiveLink ? 0.9 : 0.45}
                        strokeWidth={isActiveLink ? 1.5 : 1}
                        strokeDasharray="3 4"
                        className="transition-all duration-300"
                      />
                    );
                  })}

                  <line
                    x1={PROJECT_NODES[2].mapPos.x}
                    y1={PROJECT_NODES[2].mapPos.y}
                    x2={PROJECT_NODES[3].mapPos.x}
                    y2={PROJECT_NODES[3].mapPos.y}
                    stroke="#174B9B"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />

                  {PROJECT_NODES.map((node) => {
                    const isSelected = node.id === inspectedId;
                    const isPrimary = isSelected || node.id === "gandhinagar-hq";
                    const meta = MARKER_META[node.id] ?? {
                      label: node.location.split(" ")[0].toUpperCase(),
                      connections: "Active Node",
                      dx: 12,
                      dy: 4,
                      anchor: "start" as const,
                      popoverSide: "right" as const,
                    };

                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${node.location}, ${node.state} — ${meta.connections}`}
                        onClick={() =>
                          setActiveId((prev) => (prev === node.id ? null : node.id))
                        }
                        onMouseEnter={() => setHoveredId(node.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveId((prev) => (prev === node.id ? null : node.id));
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        <circle
                          cx={node.mapPos.x}
                          cy={node.mapPos.y}
                          r="18"
                          fill="transparent"
                        />

                        {isSelected && (
                          <circle
                            cx={node.mapPos.x}
                            cy={node.mapPos.y}
                            r="11"
                            fill="none"
                            stroke="#1677FF"
                            strokeOpacity="0.8"
                            strokeWidth="1.2"
                          />
                        )}

                        <circle
                          cx={node.mapPos.x}
                          cy={node.mapPos.y}
                          r={isSelected ? 6.5 : 5}
                          fill={isPrimary ? "#1677FF" : "#E5EEFF"}
                          stroke="#070A12"
                          strokeWidth="2"
                          filter={isPrimary ? "url(#marker-glow)" : undefined}
                          className="transition-all duration-300"
                        />

                        <text
                          x={node.mapPos.x + meta.dx}
                          y={node.mapPos.y + meta.dy}
                          textAnchor={meta.anchor ?? "start"}
                          fill={isSelected ? "#FFFFFF" : "#94A3B8"}
                          fontSize="10"
                          letterSpacing="1.2"
                          className="font-mono uppercase transition-colors duration-300"
                        >
                          {meta.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Compact Floating Hover/Click Box Anchored Beside Selected City Marker */}
                {inspectedNode && inspectedMeta && (
                  <div
                    style={{
                      left: `${(inspectedNode.mapPos.x / 612) * 100}%`,
                      top: `${(inspectedNode.mapPos.y / 696) * 100}%`,
                    }}
                    className={`absolute z-30 w-56 rounded-xl bg-[#0D1728]/95 border border-[#176BFF]/65 px-3.5 py-2.5 backdrop-blur-md shadow-[0_12px_32px_rgba(23,107,255,0.28)] pointer-events-auto max-sm:!left-1/2 max-sm:!top-auto max-sm:bottom-2 max-sm:-translate-x-1/2 max-sm:translate-y-0 sm:-translate-y-1/2 ${inspectedMeta.popoverSide === "left"
                      ? "sm:-translate-x-[calc(100%+14px)]"
                      : "sm:translate-x-4"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#176BFF]">
                        {inspectedMeta.label}
                      </span>
                      {activeId === inspectedNode.id && (
                        <button
                          type="button"
                          aria-label="Close city connections tooltip"
                          onClick={() => setActiveId(null)}
                          className="text-[#94A3B8] hover:text-white transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="mt-1 font-sans text-sm font-semibold text-white">
                      {inspectedMeta.connections}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#94A3B8] truncate">
                      {inspectedNode.location}, {inspectedNode.state}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Nearby Metrics */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-14 text-center lg:text-right order-3">
              {RIGHT_METRICS.map((m) => (
                <div key={m.label} className="space-y-1.5">
                  <div
                    className={`font-sans text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight ${isLight ? "text-[#080B12]" : "text-white"
                      }`}
                  >
                    {m.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Project Image Lightbox */}
      {lightboxNode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxNode.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[110] bg-[#080B12]/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 text-white"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA] block">
                {lightboxNode.category} • {(lightboxIndex ?? 0) + 1} / {filteredProjects.length}
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-semibold">
                {lightboxNode.title}
              </h3>
            </div>

            <button
              type="button"
              aria-label="Close image viewer"
              onClick={() => setLightboxIndex(null)}
              className="h-10 w-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
          >
            {filteredProjects.length > 1 && (
              <button
                type="button"
                aria-label="Previous project image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + filteredProjects.length) % filteredProjects.length
                  )
                }
                className="absolute left-2 sm:left-4 z-10 h-11 w-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="relative w-full max-w-5xl h-[70vh]">
              <Image
                src={lightboxNode.image}
                alt={lightboxNode.title}
                fill
                sizes="100vw"
                className="object-contain rounded-xl"
              />
            </div>

            {filteredProjects.length > 1 && (
              <button
                type="button"
                aria-label="Next project image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % filteredProjects.length
                  )
                }
                className="absolute right-2 sm:right-4 z-10 h-11 w-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="text-center space-y-1 text-white"
          >
            <p className="text-sm text-[#CBD5E1] max-w-2xl mx-auto">
              {lightboxNode.description}
            </p>
            <p className="font-mono text-xs text-[#60A5FA]">
              {lightboxNode.systemSeries} • {lightboxNode.location}, {lightboxNode.state}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
