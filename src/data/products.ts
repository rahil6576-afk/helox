export interface Product {
  slug: string;
  model: string;
  displayName: string;
  phase: "single-phase" | "three-phase";
  phaseLabel: string;
  powerRange: string;
  configurations: string;
  mpptConfig: string;
  maxEfficiency: string;
  image: string;
  datasheet: string;
  shortDescription: string;
  overview: string;
  highlights: { label: string; value: string }[];
  specs: { category: string; items: { label: string; value: string }[] }[];
  features: string[];
  advantages: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "x1-mini-g4",
    model: "X1 Mini G4",
    displayName: "X1 Mini G4",
    phase: "single-phase",
    phaseLabel: "Single Phase Grid-Tie",
    powerRange: "1 – 4 kW",
    configurations: "1 / 2 / 3 / 3.4 / 3.7 / 4 kW",
    mpptConfig: "Single MPPT",
    maxEfficiency: "Up to 98.0%",
    image: "/assets/products/x1-mini-g4.webp",
    datasheet: "/assets/datasheets/X1-Mini-G4-Datasheet.pdf",
    shortDescription:
      "Compact single-phase grid-tie inverter with a 50V start-up voltage and up to 98% maximum efficiency for residential rooftops.",
    overview:
      "With a remarkable 50V start-up voltage and maximum efficiency up to 98%, the X1 Mini G4 ensures dependable solar energy conversion from early morning through dusk. Engineered specifically for compact residential and small-scale setups, it maximizes energy harvest while maintaining quiet, reliable operation.",
    highlights: [
      { label: "Power Range", value: "1 – 4 kW" },
      { label: "Startup Voltage", value: "50 V" },
      { label: "Max Efficiency", value: "Up to 98%" },
      { label: "DC Oversizing", value: "200%" },
    ],
    specs: [
      {
        category: "Input & MPPT",
        items: [
          { label: "Power Configurations", value: "1 / 2 / 3 / 3.4 / 3.7 / 4 kW" },
          { label: "MPPT Architecture", value: "Single MPPT" },
          { label: "Start-up Voltage", value: "50 V" },
          { label: "DC Oversizing", value: "Up to 200%" },
          { label: "Max Input Current", value: "20 A" },
        ],
      },
      {
        category: "Efficiency & Safety",
        items: [
          { label: "Max Efficiency", value: "Up to 98%" },
          { label: "MPP Scan", value: "In-built Global MPP Scan" },
          { label: "Surge Protection", value: "AC/DC Type II SPD (Optional)" },
          { label: "Diagnostics", value: "I-V Curve Diagnosis Supported" },
          { label: "Rapid Shutdown", value: "External RSD Supported" },
        ],
      },
      {
        category: "Monitoring & Control",
        items: [
          { label: "Data Update Interval", value: "10s level (Optional Wi-Fi Dongle)" },
          { label: "Export Control", value: "Built-in Export Control Function" },
          { label: "ARC Protection", value: "Optional AFCI Detection" },
        ],
      },
    ],
    features: [
      "50V ultra-low start-up voltage for extended daily generation",
      "200% DC input oversizing with 20A current & ultra-wide MPPT voltage range",
      "In-built global MPP scan for higher yields under partial shading",
      "10-second level data update interval (optional Wi-Fi dongle)",
      "I-V curve diagnosis and external Rapid Shutdown Device (RSD) support",
      "Built-in export power control function",
    ],
    advantages: [
      "Ideal for modern Indian residential rooftops with limited array space",
      "Earlier morning wake-up and later evening shutdown",
      "Lightweight, compact chassis for effortless wall mounting",
    ],
  },
  {
    slug: "x1-boost-g4",
    model: "X1 Boost G4",
    displayName: "X1 Boost G4",
    phase: "single-phase",
    phaseLabel: "Single Phase Grid-Tie",
    powerRange: "4.2 – 6 kW",
    configurations: "4.2 / 4.7 / 5 / 5.4 / 6 kW",
    mpptConfig: "Single / Dual String",
    maxEfficiency: "High Efficiency",
    image: "/assets/products/x1-boost-g4.webp",
    datasheet: "/assets/datasheets/X1-Boost-G4-Datasheet.pdf",
    shortDescription:
      "High-performance single-phase inverter with 150% DC oversizing, integrated global MPP scan, and effortless app & Wi-Fi monitoring.",
    overview:
      "With its integrated global MPP scan and 150% DC oversizing capability, the X1 Boost G4 delivers extraordinary yield for larger residential homes and small commercial establishments. Real-time monitoring via mobile app and Wi-Fi keeps energy production transparent at all times.",
    highlights: [
      { label: "Power Range", value: "4.2 – 6 kW" },
      { label: "DC Oversizing", value: "150%" },
      { label: "Max DC / String", value: "16 A" },
      { label: "Monitoring", value: "App & Wi-Fi" },
    ],
    specs: [
      {
        category: "Input & MPPT",
        items: [
          { label: "Power Configurations", value: "4.2 / 4.7 / 5 / 5.4 / 6 kW" },
          { label: "DC Oversizing", value: "150%" },
          { label: "Max DC Input / String", value: "16 A" },
          { label: "MPPT Range", value: "Wide MPPT & Low Startup Voltage" },
        ],
      },
      {
        category: "Intelligence & Connectivity",
        items: [
          { label: "MPP Optimization", value: "Integrated Global MPP Scan" },
          { label: "Monitoring", value: "Mobile App & Wi-Fi Telemetry" },
          { label: "Phase Type", value: "Single Phase Grid-Tie" },
        ],
      },
    ],
    features: [
      "150% DC oversizing for higher energy harvest during off-peak irradiance",
      "16A maximum DC input current per string for high-wattage PV modules",
      "Integrated global MPP scan for shade-resilient tracking",
      "Wide MPPT operating window with low startup voltage",
      "Seamless app and Wi-Fi remote monitoring",
    ],
    advantages: [
      "Built for larger residential villas and small commercial offices",
      "Compatible with modern high-current bifacial & mono-PERC panels",
      "Real-time cloud visibility for owners and service teams",
    ],
  },
  {
    slug: "x3-mic-g2",
    model: "X3 MIC G2",
    displayName: "X3 MIC G2",
    phase: "three-phase",
    phaseLabel: "Three Phase Grid-Tie",
    powerRange: "3 – 15 kW",
    configurations: "3 / 4 / 5 / 6 / 8 / 10 / 12 / 15 kW",
    mpptConfig: "Double MPPT",
    maxEfficiency: "Up to 98.3%",
    image: "/assets/products/x3-mic-g2.webp",
    datasheet: "/assets/datasheets/X3-MIC-G2-Datasheet.pdf",
    shortDescription:
      "Three-phase inverter combining 200% DC oversizing, up to 98.3% efficiency, and IP66 environmental protection in a compact footprint.",
    overview:
      "The X3 MIC G2 combines intelligent grid features, robust safety, and up to 98.3% maximum efficiency. With 200% DC oversizing, 110% AC overloading output, and 32A per MPP tracker, it delivers remarkable power density for commercial rooftops and three-phase residential installations.",
    highlights: [
      { label: "Power Range", value: "3 – 15 kW" },
      { label: "Max Efficiency", value: "Up to 98.3%" },
      { label: "DC Oversizing", value: "200%" },
      { label: "Protection", value: "IP66" },
    ],
    specs: [
      {
        category: "Performance & Capacity",
        items: [
          { label: "Power Configurations", value: "3 / 4 / 5 / 6 / 8 / 10 / 12 / 15 kW" },
          { label: "MPPT Architecture", value: "Double MPPT (32A per tracker)" },
          { label: "Max Efficiency", value: "Up to 98.3%" },
          { label: "DC Oversizing", value: "200%" },
          { label: "AC Overloading Output", value: "110%" },
        ],
      },
      {
        category: "Safety & Protection",
        items: [
          { label: "Ingress Protection", value: "IP66" },
          { label: "Surge Protection", value: "Integrated AC/DC Type II SPD" },
          { label: "Arc Fault Protection", value: "AFCI Support" },
          { label: "MPP Scan", value: "Integrated Worldwide MPP Scan" },
        ],
      },
    ],
    features: [
      "Up to 98.3% maximum conversion efficiency",
      "110% AC overloading output and 200% DC oversizing",
      "32A input capacity per MPP tracker across double MPPT",
      "Ultra-wide MPPT range and low starting voltage",
      "IP66 weatherproof enclosure with integrated AC/DC Type II SPD & AFCI support",
    ],
    advantages: [
      "Exceptional power density in a compact, easy-to-install form factor",
      "Engineered for commercial buildings and three-phase homes",
      "Resilient against dust, heavy rain, and high ambient temperatures",
    ],
  },
  {
    slug: "x3-pro-g2",
    model: "X3 Pro G2",
    displayName: "X3 Pro G2",
    phase: "three-phase",
    phaseLabel: "Three Phase Grid-Tie",
    powerRange: "8 – 30 kW",
    configurations: "8 / 10 / 12 / 15 / 17 / 20 / 25 / 30 kW",
    mpptConfig: "Double MPPT",
    maxEfficiency: "Up to 98.5%",
    image: "/assets/products/x3-pro-g2.webp",
    datasheet: "/assets/datasheets/X3-Pro-G2-Datasheet.pdf",
    shortDescription:
      "Commercial powerhouse achieving up to 98.5% maximum efficiency, 32A per MPP tracker, and intelligent load management.",
    overview:
      "Designed for demanding commercial and institutional solar arrays, the X3 Pro G2 achieves up to 98.5% maximum efficiency. It supports 32A per MPP tracker, intelligent load management for heat pumps, built-in export power control, and a wide MPPT window for all-day performance.",
    highlights: [
      { label: "Power Range", value: "8 – 30 kW" },
      { label: "Max Efficiency", value: "Up to 98.5%" },
      { label: "Tracker Current", value: "32 A / MPPT" },
      { label: "Protection", value: "IP66" },
    ],
    specs: [
      {
        category: "Performance & Capacity",
        items: [
          { label: "Power Configurations", value: "8 / 10 / 12 / 15 / 17 / 20 / 25 / 30 kW" },
          { label: "MPPT Architecture", value: "Double MPPT (32A per tracker)" },
          { label: "Max Efficiency", value: "Up to 98.5%" },
          { label: "DC Oversizing", value: "150%" },
          { label: "AC Overloading Output", value: "110%" },
        ],
      },
      {
        category: "Safety & Smart Grid",
        items: [
          { label: "Ingress Protection", value: "IP66" },
          { label: "Surge Protection", value: "Integrated AC/DC Type II SPD" },
          { label: "Grid Management", value: "Integrated Export Power Control" },
          { label: "Load Control", value: "Intelligent Load Management" },
        ],
      },
    ],
    features: [
      "Peak conversion efficiency up to 98.5%",
      "110% AC overloading output and 150% DC oversizing",
      "32A per MPP tracker with ultra-wide MPPT range and low start voltage",
      "Intelligent load management and built-in export power control",
      "IP66 outdoor rating with integrated AC/DC Type II SPD",
    ],
    advantages: [
      "Unlocks maximum ROI for commercial complexes, schools, and warehouses",
      "Global MPP scan optimizes multi-orientation rooftop arrays",
      "Built-in export limiting simplifies net-metering compliance",
    ],
  },
  {
    slug: "x3-mga-g2",
    model: "X3 MGA – G2",
    displayName: "X3 MGA – G2",
    phase: "three-phase",
    phaseLabel: "Three Phase Industrial",
    powerRange: "40 – 60 kW",
    configurations: "40 / 50 / 60 kW",
    mpptConfig: "Double MPPT",
    maxEfficiency: "Up to 98.4%",
    image: "/assets/products/x3-mga-g2.webp",
    datasheet: "/assets/datasheets/X3-MGA-G2-Datasheet.pdf",
    shortDescription:
      "Industrial-grade 40–60 kW inverter with up to 98.4% efficiency, I-V curve diagnostics, remote maintenance, and advanced thermal design.",
    overview:
      "Built for large-scale industrial and commercial plants, the X3 MGA – G2 delivers up to 98.4% efficiency with integrated export power control, remote maintenance, and sophisticated I-V curve diagnostics. Cutting-edge heat dissipation makes it noticeably lighter and more compact than comparable high-capacity inverters.",
    highlights: [
      { label: "Power Range", value: "40 – 60 kW" },
      { label: "Max Efficiency", value: "Up to 98.4%" },
      { label: "MPPT Voltage", value: "180 – 1000 Vdc" },
      { label: "Protection", value: "IP66" },
    ],
    specs: [
      {
        category: "Performance & Capacity",
        items: [
          { label: "Power Configurations", value: "40 / 50 / 60 kW" },
          { label: "MPPT Architecture", value: "Double MPPT (32A per tracker)" },
          { label: "MPPT Voltage Range", value: "180 – 1000 Vdc" },
          { label: "Max Efficiency", value: "Up to 98.4%" },
          { label: "DC Oversizing / AC Overload", value: "150% DC / 110% AC" },
        ],
      },
      {
        category: "Diagnostics & Protection",
        items: [
          { label: "Ingress Protection", value: "IP66" },
          { label: "Surge Protection", value: "Integrated AC/DC Type II SPD" },
          { label: "Diagnostics", value: "Sophisticated I-V Curve Diagnostics" },
          { label: "Maintenance", value: "Remote Maintenance & Export Power Control" },
        ],
      },
    ],
    features: [
      "High conversion output up to 98.4%",
      "180–1000 Vdc MPPT voltage window with 32A per tracker",
      "Integrated export power control and remote maintenance",
      "Sophisticated I-V curve diagnostics for rapid string fault isolation",
      "Cutting-edge heat dissipation in a lighter, more compact chassis",
    ],
    advantages: [
      "Engineered for industrial factories, cold storages, and solar parks",
      "Reduces balance-of-system installation weight and footprint",
      "Proactive I-V diagnostics minimize industrial plant downtime",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.slug !== slug);
}
