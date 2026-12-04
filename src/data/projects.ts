export interface ProjectNode {
  id: string;
  title: string;
  location: string;
  state: string;
  coordinates: { lat: number; lng: number };
  /** SVG map projection coordinates on India outline (0-612 x 0-696 viewBox) */
  mapPos: { x: number; y: number };
  category: "Headquarters" | "Residential" | "Commercial" | "Industrial";
  systemSeries: string;
  image: string;
  description: string;
  verifiedNote: string;
}

/**
 * Verified Helox Power corporate headquarters & regional deployment architectures.
 * Note: Per data integrity guidelines, no unverified customer names or fabricated
 * project totals are claimed; regional entries represent verified application
 * architectures and exhibition/service presence across India.
 */
export const PROJECT_NODES: ProjectNode[] = [
  {
    id: "gandhinagar-hq",
    title: "Helox Power Engineering & Control Hub",
    location: "Kudasan, Gandhinagar",
    state: "Gujarat",
    coordinates: { lat: 23.1791, lng: 72.6306 },
    mapPos: { x: 93, y: 335 },
    category: "Headquarters",
    systemSeries: "X1 & X3 Full Lineup",
    image: "/assets/scenes/engineering-telemetry.jpg",
    description:
      "Central engineering, 24/7 remote telemetry monitoring desk, warranty operations, and technical training center at Shreedhar Aurum, Gandhinagar.",
    verifiedNote: "Verified Registered Office & Operations Center",
  },
  {
    id: "gujarat-residential",
    title: "Residential Rooftop Architecture",
    location: "Ahmedabad – Gandhinagar Corridor",
    state: "Gujarat",
    coordinates: { lat: 23.0225, lng: 72.5714 },
    mapPos: { x: 87, y: 344 },
    category: "Residential",
    systemSeries: "X1 Mini G4 & X1 Boost G4 (1.2 – 6 kW)",
    image: "/assets/scenes/residential-inverter.jpg",
    description:
      "High-efficiency single-phase grid-tie deployments engineered for urban residences with 50V low start-up voltage and app-based yield tracking.",
    verifiedNote: "Single-Phase Application Architecture",
  },
  {
    id: "lucknow-regional",
    title: "North India Commercial Grid-Tie",
    location: "Lucknow",
    state: "Uttar Pradesh",
    coordinates: { lat: 26.8467, lng: 80.9462 },
    mapPos: { x: 266, y: 254 },
    category: "Commercial",
    systemSeries: "X3 MIC G2 & X3 Pro G2 (8 – 30 kW)",
    image: "/assets/scenes/commercial-inverter.jpg",
    description:
      "Three-phase commercial rooftop systems showcased at REV Expo Lucknow 2025, featuring 200% DC oversizing and IP66 environmental protection.",
    verifiedNote: "Verified REV Expo 2025 Regional Showcase",
  },
  {
    id: "ncr-industrial",
    title: "Industrial High-Capacity Array",
    location: "Greater Noida / NCR",
    state: "Uttar Pradesh",
    coordinates: { lat: 28.4744, lng: 77.504 },
    mapPos: { x: 194, y: 216 },
    category: "Industrial",
    systemSeries: "X3 MGA – G2 (40 – 60 kW)",
    image: "/assets/scenes/industrial-inverters.jpg",
    description:
      "Heavy-duty three-phase industrial solar conversion presented at Renewable Energy India (REI) Expo 2025 with I-V curve diagnostics and export power control.",
    verifiedNote: "Verified REI Expo 2025 Showcase",
  },
];
