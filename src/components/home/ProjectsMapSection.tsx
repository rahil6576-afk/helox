"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import indiaMap from "@svg-maps/india";
import { MapPin, ArrowUpRight, MoveHorizontal, Radio } from "lucide-react";
import { PROJECT_NODES, ProjectNode } from "@/data/projects";

interface IndiaLocation {
  id: string;
  name: string;
  path: string;
}

const INDIA_LOCATIONS: IndiaLocation[] = indiaMap.locations;

const MARKER_LABEL_MAP: Record<string, { label: string; dx: number; dy: number; anchor?: "start" | "end" }> = {
  "gandhinagar-hq": { label: "KUDASAN", dx: -14, dy: -12, anchor: "end" },
  "gujarat-residential": { label: "AHMEDABAD", dx: -14, dy: 16, anchor: "end" },
  "lucknow-regional": { label: "LUCKNOW", dx: 14, dy: 4, anchor: "start" },
  "ncr-industrial": { label: "GREATER", dx: 14, dy: -8, anchor: "start" },
};

const STATE_ID_FOR_NODE: Record<string, string> = {
  "gandhinagar-hq": "gj",
  "gujarat-residential": "gj",
  "lucknow-regional": "up",
  "ncr-industrial": "up",
};

export default function ProjectsMapSection() {
  const [activeId, setActiveId] = useState(PROJECT_NODES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const activeNode: ProjectNode =
    PROJECT_NODES.find((n) => n.id === activeId) || PROJECT_NODES[0];
  const hqNode = PROJECT_NODES[0];
  const activeStateId = STATE_ID_FOR_NODE[activeNode.id];

  // Draggable horizontal interaction for project cards
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!galleryRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - galleryRef.current.offsetLeft;
    scrollLeft.current = galleryRef.current.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !galleryRef.current) return;
    e.preventDefault();
    const x = e.pageX - galleryRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    galleryRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const onPointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section className="bg-[#070A12] text-white py-24 lg:py-36 border-b border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Stage 1 Header: OUR PROJECTS & REGIONAL PRESENCE */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1677FF]">
              [07] OUR PROJECTS &amp; REGIONAL PRESENCE
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em]">
              Powering real-world{" "}
              <span className="italic text-[#E5EEFF]">possibilities.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
            <MoveHorizontal className="w-4 h-4 text-[#1677FF]" />
            <span>DRAG OR SELECT NODE</span>
          </div>
        </div>

        {/* Stage 1: Draggable Horizontal Installation Gallery */}
        <div
          ref={galleryRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="mt-10 flex gap-6 overflow-x-auto pb-6 cursor-grab active:cursor-grabbing select-none no-scrollbar"
        >
          {PROJECT_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <div
                key={node.id}
                onClick={() => setActiveId(node.id)}
                className={`group shrink-0 w-[82vw] sm:w-[400px] lg:w-[420px] border transition-all duration-500 cursor-pointer ${
                  isSelected
                    ? "border-[#1677FF] bg-[#0D1728]"
                    : "border-white/10 bg-[#070A12] hover:border-white/30"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1728]">
                  <Image
                    src={node.image}
                    alt={node.title}
                    fill
                    sizes="(max-width: 768px) 82vw, 420px"
                    draggable={false}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#070A12]/80 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E5EEFF]">
                    {node.category}
                  </span>
                </div>

                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#1677FF]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {node.location}, {node.state}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-white">{node.title}</h3>
                  <p className="font-mono text-[11px] text-[#7D8798]">
                    {node.systemSeries}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stage 2: Infrastructure Topology Composition (Left Panel + Right Accurate India Map) */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Selected Node Details + Quick Node Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0D1728]/70 border border-[#174B9B]/35 p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#1677FF]">{activeNode.verifiedNote}</span>
                <span className="text-[#7D8798] shrink-0">
                  {activeNode.coordinates.lat.toFixed(4)}° N,{" "}
                  {activeNode.coordinates.lng.toFixed(4)}° E
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-white">
                {activeNode.title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {activeNode.description}
              </p>

              <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <span className="text-[#7D8798] block text-[10px] uppercase tracking-wider">
                    LOCATION
                  </span>
                  <span className="text-white mt-1 block">
                    {activeNode.location}, {activeNode.state}
                  </span>
                </div>
                <div>
                  <span className="text-[#7D8798] block text-[10px] uppercase tracking-wider">
                    ARCHITECTURE
                  </span>
                  <span className="text-[#E5EEFF] mt-1 block">
                    {activeNode.systemSeries}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Location Selector List */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D8798] block mb-2">
                SELECT VERIFIED NODE
              </span>
              {PROJECT_NODES.map((node) => {
                const isSelected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`w-full px-4 py-3 text-left border transition-all duration-300 flex items-center justify-between ${
                      isSelected
                        ? "border-[#1677FF] bg-[#1677FF]/15 text-white shadow-[0_0_20px_rgba(22,119,255,0.18)]"
                        : "border-white/10 text-[#7D8798] hover:border-[#174B9B] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-medium">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected
                            ? "bg-[#1677FF] shadow-[0_0_8px_#1677FF]"
                            : "bg-[#E5EEFF]/60"
                        }`}
                      />
                      {node.location}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider">
                      {node.state}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#1677FF] hover:text-white transition-colors pt-2"
            >
              EXPLORE FULL PROJECTS PAGE
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: Geographically Accurate India Deployment & Service Topology Map */}
          <div className="lg:col-span-7 relative bg-[#070A12] border border-[#174B9B]/35 min-h-[480px] sm:min-h-[600px] p-5 sm:p-8 flex flex-col justify-between overflow-hidden bg-tech-grid">
            {/* Top HUD Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5EEFF]">
                <Radio className="w-3.5 h-3.5 text-[#1677FF] animate-pulse" />
                <span>INDIA DEPLOYMENT &amp; SERVICE TOPOLOGY</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798]">
                36 STATES &amp; UTs • LIVE GRID NODES
              </div>
            </div>

            {/* Verified Geographical SVG Map of India (viewBox 0 0 612 696) */}
            <div className="relative flex-1 flex items-center justify-center my-4">
              <svg
                viewBox={indiaMap.viewBox}
                className="w-full max-w-[520px] h-auto select-none"
                role="img"
                aria-label="Geographically accurate interactive map of India showing Helox Power deployment nodes"
              >
                <defs>
                  {/* Subtle blue outer glow around India silhouette */}
                  <filter id="india-silhouette-glow" x="-12%" y="-12%" width="124%" height="124%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="7"
                      floodColor="#1677FF"
                      floodOpacity="0.32"
                    />
                  </filter>

                  {/* Marker glow filter */}
                  <filter id="marker-glow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base Silhouette Glow & Electric Blue Outer Border (#174B9B) */}
                <g filter="url(#india-silhouette-glow)">
                  {INDIA_LOCATIONS.map((loc) => (
                    <path
                      key={`outer-${loc.id}`}
                      d={loc.path}
                      fill="#0D1728"
                      stroke="#174B9B"
                      strokeWidth="1.35"
                      strokeLinejoin="round"
                    />
                  ))}
                </g>

                {/* Internal State & UT Boundaries (#19365F) + Active State Highlight */}
                <g>
                  {INDIA_LOCATIONS.map((loc) => {
                    const isHighlightedState = loc.id === activeStateId;
                    return (
                      <path
                        key={loc.id}
                        d={loc.path}
                        fill={isHighlightedState ? "#122340" : "#0D1728"}
                        stroke={isHighlightedState ? "#174B9B" : "#19365F"}
                        strokeWidth={isHighlightedState ? "1" : "0.75"}
                        strokeLinejoin="round"
                        className="transition-colors duration-300"
                      >
                        <title>{loc.name}</title>
                      </path>
                    );
                  })}
                </g>

                {/* Subtle Coordinate Rings around HQ */}
                <circle
                  cx={hqNode.mapPos.x}
                  cy={hqNode.mapPos.y}
                  r="64"
                  fill="none"
                  stroke="#174B9B"
                  strokeOpacity="0.24"
                  strokeDasharray="3 5"
                />
                <circle
                  cx={hqNode.mapPos.x}
                  cy={hqNode.mapPos.y}
                  r="138"
                  fill="none"
                  stroke="#174B9B"
                  strokeOpacity="0.16"
                  strokeDasharray="3 6"
                />

                {/* Dotted Blue Network Connections Between Nodes */}
                {PROJECT_NODES.filter((n) => n.id !== hqNode.id).map((node) => {
                  const isActiveLink =
                    node.id === activeId || hqNode.id === activeId;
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

                {/* Direct Corridor Link between Lucknow and Greater Noida */}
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

                {/* Interactive Location Markers */}
                {PROJECT_NODES.map((node) => {
                  const isPrimary = node.id === activeId || node.id === "gandhinagar-hq";
                  const isSelected = node.id === activeId;
                  const isHovered = node.id === hoveredId;
                  const meta = MARKER_LABEL_MAP[node.id] ?? {
                    label: node.location.split(" ")[0].toUpperCase(),
                    dx: 12,
                    dy: 4,
                    anchor: "start" as const,
                  };

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${node.location}, ${node.state}`}
                      onClick={() => setActiveId(node.id)}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(node.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      {/* Larger invisible hit target for easy touch/click */}
                      <circle
                        cx={node.mapPos.x}
                        cy={node.mapPos.y}
                        r="18"
                        fill="transparent"
                      />

                      {/* Outer ring on hover or selection */}
                      {(isSelected || isHovered) && (
                        <circle
                          cx={node.mapPos.x}
                          cy={node.mapPos.y}
                          r="11"
                          fill="none"
                          stroke="#1677FF"
                          strokeOpacity="0.7"
                          strokeWidth="1"
                        />
                      )}

                      {/* Core Marker Dot: Primary #1677FF, Secondary #E5EEFF */}
                      <circle
                        cx={node.mapPos.x}
                        cy={node.mapPos.y}
                        r={isSelected ? 6.5 : isHovered ? 6 : 5}
                        fill={isPrimary ? "#1677FF" : "#E5EEFF"}
                        stroke="#070A12"
                        strokeWidth="2"
                        filter={isPrimary || isHovered ? "url(#marker-glow)" : undefined}
                        className="transition-all duration-300"
                      />

                      {/* Callout Label */}
                      <text
                        x={node.mapPos.x + meta.dx}
                        y={node.mapPos.y + meta.dy}
                        textAnchor={meta.anchor ?? "start"}
                        fill={isSelected ? "#FFFFFF" : isHovered ? "#E5EEFF" : "#94A3B8"}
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
            </div>

            {/* Interactive Selected Node Tooltip / Info Panel + Legend */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-white/10">
              <div className="bg-[#0D1728]/90 backdrop-blur-md border border-[#174B9B]/50 px-4 py-3 max-w-md shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#1677FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1677FF]" />
                  <span>{activeNode.category} NODE</span>
                  <span className="text-[#7D8798]">•</span>
                  <span className="text-[#E5EEFF]">{activeNode.location}</span>
                </div>
                <p className="mt-1 text-xs text-[#E5EEFF] font-medium">
                  {activeNode.systemSeries}
                </p>
              </div>

              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1677FF] shadow-[0_0_8px_#1677FF]" />
                  PRIMARY
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E5EEFF]" />
                  REGIONAL
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
