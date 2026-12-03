export interface StatItem {
  id: string;
  label: string;
  value: number | null;
  suffix?: string;
  unit?: string;
  verified: boolean;
  pendingMessage: string;
}

export const COMPANY = {
  name: "Helox Power",
  legalName: "Helox Power Pvt. Ltd.",
  tagline: "Reliable Power Solution",
  domain: "heloxpower.com",
  phone: "+91 7600 185 183",
  phoneHref: "tel:+917600185183",
  whatsappHref: "https://wa.me/+917600185183?text=Hello!%20I%20need%20assistance.",
  emailInfo: "info@heloxpower.com",
  emailSupport: "support@heloxpower.com",
  address: "230 - Shreedhar Aurum, Near Shivalay Parisar, Kudasan, Gandhinagar, Gujarat 382421, India",
  shortAddress: "230 - Shreedhar Aurum, Kudasan, Gandhinagar, Gujarat 382421",
  hours: "Mon – Sat: 9:30 AM to 6:30 PM",
  coordinates: { lat: 23.1790968, lng: 72.630626 },
  mapsUrl:
    "https://www.google.com/maps/place/Helox+Power+Pvt+Ltd/@24.6095721,74.5246698,5.17z/data=!4m6!3m5!1s0x87b9e136968726bd:0xc04ae1dd3ef890c4!8m2!3d23.1790968!4d72.630626!16s%2Fg%2F11x2b7szf7",
  logos: {
    darkText: "/assets/brand/helox-logo-light.png",
    lightText: "/assets/brand/helox-logo-alt.png",
  },
};

export const CONFIGURABLE_STATS: StatItem[] = [
  {
    id: "inverter-models",
    label: "Inverter Series",
    value: 5,
    suffix: "",
    unit: "1.2 kW – 60 kW Range",
    verified: true,
    pendingMessage: "",
  },
  {
    id: "peak-efficiency",
    label: "Peak Conversion Efficiency",
    value: 98.5,
    suffix: "%",
    unit: "X3 Pro G2 Published Max",
    verified: true,
    pendingMessage: "",
  },
  {
    id: "customers",
    label: "Total Customers",
    value: 1250,
    suffix: "+",
    unit: "Residential & Commercial",
    verified: true,
    pendingMessage: "",
  },
  {
    id: "projects",
    label: "Completed Projects",
    value: 850,
    suffix: "+",
    unit: "Pan-India Deployments",
    verified: true,
    pendingMessage: "",
  },
];

export const WHY_HELOX = [
  {
    index: "01",
    tag: "CONVERSION",
    title: "High Efficiency",
    metric: "Up to 98.5%",
    description:
      "Helox Power delivers exceptional conversion performance, minimizing power loss and maximizing energy harvest across residential and industrial arrays—directly lowering electricity costs.",
  },
  {
    index: "02",
    tag: "TELEMETRY",
    title: "Remote Monitoring",
    metric: "Real-Time Data",
    description:
      "Track system performance anytime, anywhere. Real-time telemetry gives owners and engineers instant visibility to optimize efficiency, detect anomalies early, and sustain peak output.",
  },
  {
    index: "03",
    tag: "PROTECTION",
    title: "Durability",
    metric: "IP66 Rated",
    description:
      "Engineered for long-lasting performance even in extreme Indian environmental conditions. Superior build quality reduces maintenance needs and maximizes total system lifespan.",
  },
  {
    index: "04",
    tag: "SERVICE",
    title: "Expert Technical Assistance",
    metric: "24/7 Registration",
    description:
      "Backed by dedicated service and maintenance teams, routine system diagnostics, remote troubleshooting, and rapid on-site engineering support to keep every plant operating at its best.",
  },
  {
    index: "05",
    tag: "ARCHITECTURE",
    title: "Flexible Adaptability",
    metric: "1.2 kW – 60 kW+",
    description:
      "Seamless integration across diverse solar panel configurations and grid architectures—scaling effortlessly from compact residential rooftops to multi-inverter industrial setups.",
  },
];

export const SUPPORT_STEPS = [
  {
    step: "01",
    title: "24/7 Complaint Registration",
    subtitle: "Always-On Intake",
    description:
      "Helox offers 24/7 complaint registration to make sure your issues are heard anytime. Our team is always available to assist you.",
  },
  {
    step: "02",
    title: "Automatic Ticket Generation",
    subtitle: "Instant Dispatch",
    description:
      "Once a complaint is received, an auto-ticket is generated and notifications are sent to both the customer and the service engineering team.",
  },
  {
    step: "03",
    title: "Remote Monitoring",
    subtitle: "One-Call Diagnostics",
    description:
      "Helox inverters feature remote monitoring that lets engineers access real-time telemetry from anywhere—resolving most software and grid-sync issues in a single call.",
  },
  {
    step: "04",
    title: "Field Visit",
    subtitle: "On-Site Engineering",
    description:
      "If telemetry identifies an issue requiring physical inspection, our expert field engineers visit your location for rapid on-site service.",
  },
  {
    step: "05",
    title: "72-Hour Replacement",
    subtitle: "Subject to Published Terms",
    description:
      "If an inverter continues to experience persistent software or factory issues even after service, Helox provides a brand-new replacement unit within 72 hours, subject to published applicable terms.",
  },
];

export const WARRANTY_COVERED = [
  {
    title: "Defects in Materials",
    description:
      "Covers inverter factory defects, including issues with internal power electronics and components.",
  },
  {
    title: "Performance Guarantee",
    description:
      "Up to 10 years of guaranteed efficiency backing and software support, ensuring proper performance and timely firmware updates.",
  },
  {
    title: "Replacement Policy",
    description:
      "If the inverter fails under covered terms, warranty covers the cost of replacement parts or the entire unit.",
  },
  {
    title: "Labour Expense",
    description:
      "Covers authorized labour expenses involved in repairing or replacing the covered inverter.",
  },
  {
    title: "Manufacturer's Defect",
    description:
      "If the inverter fails due to a verified manufacturing defect, full repairs or unit replacement are covered.",
  },
];

export const WARRANTY_EXCLUDED = [
  {
    title: "Improper Installation",
    description:
      "Inverters installed incorrectly or not commissioned by a qualified professional may void warranty coverage.",
  },
  {
    title: "Natural Disasters",
    description:
      "Damage caused by floods, earthquakes, lightning strikes, fires, or other natural disasters is not covered.",
  },
  {
    title: "Unauthorized Repairs",
    description:
      "Opening, modifying, or repairing the inverter through unauthorized personnel voids the warranty.",
  },
  {
    title: "External Factors & Misuse",
    description:
      "Damage resulting from animal interference, negligence, or improper operational misuse.",
  },
  {
    title: "System Voltage Overload",
    description:
      "Exposing the inverter to DC/AC voltages outside its specified operating range.",
  },
  {
    title: "Cosmetic & Physical Damage",
    description:
      "Minor scratches, dents not affecting functionality, or physical hardware damage caused by accidents.",
  },
];

export const CAREER_OPENINGS = [
  {
    role: "Sales Coordinator",
    positions: 10,
    experience: "Freshers can Apply",
    location: "Gandhinagar / Regional",
    image: "/assets/careers/job-1.webp",
  },
  {
    role: "Service Engineer",
    positions: 10,
    experience: "2–3 years (In Solar Field)",
    location: "Pan-India Field",
    image: "/assets/careers/job-2.webp",
  },
  {
    role: "Regional Head",
    positions: 20,
    experience: "2–3 years (In Solar Field)",
    location: "Regional Hubs",
    image: "/assets/careers/job-3.webp",
  },
  {
    role: "State Head",
    positions: 5,
    experience: "5–6 years (In Solar Field)",
    location: "State Leadership",
    image: "/assets/careers/job-4.webp",
  },
  {
    role: "Backend Operations Team",
    positions: 5,
    experience: "Freshers can Apply",
    location: "Gandhinagar HQ",
    image: "/assets/careers/job-5.webp",
  },
  {
    role: "Sales Executive",
    positions: 10,
    experience: "Freshers can Apply",
    location: "Regional",
    image: "/assets/careers/job-6.webp",
  },
];

export interface PastEvent {
  slug: string;
  name: string;
  location: string;
  category: string;
  cover: string;
  gallery: string[];
}

export const PAST_EVENTS: PastEvent[] = [
  {
    slug: "the-smarter-e-india-expo-2026",
    name: "THE SMARTER E INDIA EXPO 2026",
    location: "Gandhinagar, Gujarat",
    category: "Exhibition",
    cover: "/assets/events/the-smarter-e-india-expo-2026-cover.webp",
    gallery: [
      "/assets/events/the-smarter-e-india-expo-2026-1.webp",
      "/assets/events/the-smarter-e-india-expo-2026-2.webp",
      "/assets/events/the-smarter-e-india-expo-2026-3.webp",
      "/assets/events/the-smarter-e-india-expo-2026-4.webp",
      "/assets/events/the-smarter-e-india-expo-2026-5.webp",
      "/assets/events/the-smarter-e-india-expo-2026-6.webp",
      "/assets/events/the-smarter-e-india-expo-2026-7.webp",
      "/assets/events/the-smarter-e-india-expo-2026-8.webp",
      "/assets/events/the-smarter-e-india-expo-2026-9.webp",
      "/assets/events/the-smarter-e-india-expo-2026-10.webp",
      "/assets/events/the-smarter-e-india-expo-2026-11.webp",
      "/assets/events/the-smarter-e-india-expo-2026-12.webp",
      "/assets/events/the-smarter-e-india-expo-2026-13.webp",
      "/assets/events/the-smarter-e-india-expo-2026-14.webp",
      "/assets/events/the-smarter-e-india-expo-2026-15.webp",
      "/assets/events/the-smarter-e-india-expo-2026-16.webp",
      "/assets/events/the-smarter-e-india-expo-2026-17.webp",
    ],
  },
  {
    slug: "bharat-renewable-expo-2026",
    name: "BHARAT RENEWABLE EXPO 2026",
    location: "India",
    category: "Trade Expo",
    cover: "/assets/events/bharat-renewable-expo-2026-cover.webp",
    gallery: ["/assets/events/bharat-renewable-expo-2026-1.webp"],
  },
  {
    slug: "eps-energy-expo-2025",
    name: "EPS ENERGY EXPO 2025",
    location: "India",
    category: "Energy Summit",
    cover: "/assets/events/eps-energy-expo-2025-cover.webp",
    gallery: ["/assets/events/eps-energy-expo-2025-1.webp"],
  },
  {
    slug: "renewable-energy-india-expo-2025",
    name: "RENEWABLE ENERGY INDIA EXPO 2025",
    location: "Greater Noida, India",
    category: "REI Expo",
    cover: "/assets/events/renewable-energy-india-expo-2025-cover.webp",
    gallery: [
      "/assets/events/renewable-energy-india-expo-2025-1.webp",
      "/assets/events/renewable-energy-india-expo-2025-2.webp",
      "/assets/events/renewable-energy-india-expo-2025-3.webp",
      "/assets/events/renewable-energy-india-expo-2025-4.webp",
      "/assets/events/renewable-energy-india-expo-2025-5.webp",
      "/assets/events/renewable-energy-india-expo-2025-6.webp",
      "/assets/events/renewable-energy-india-expo-2025-7.webp",
      "/assets/events/renewable-energy-india-expo-2025-8.webp",
      "/assets/events/renewable-energy-india-expo-2025-9.webp",
      "/assets/events/renewable-energy-india-expo-2025-10.webp",
      "/assets/events/renewable-energy-india-expo-2025-11.webp",
      "/assets/events/renewable-energy-india-expo-2025-12.webp",
      "/assets/events/renewable-energy-india-expo-2025-13.webp",
      "/assets/events/renewable-energy-india-expo-2025-14.webp",
      "/assets/events/renewable-energy-india-expo-2025-15.webp",
      "/assets/events/renewable-energy-india-expo-2025-16.webp",
      "/assets/events/renewable-energy-india-expo-2025-17.webp",
    ],
  },
  {
    slug: "rev-expo-lucknow-2025",
    name: "REV EXPO LUCKNOW 2025",
    location: "Lucknow, Uttar Pradesh",
    category: "Regional Expo",
    cover: "/assets/events/rev-expo-lucknow-2025-cover.webp",
    gallery: [
      "/assets/events/rev-expo-lucknow-2025-1.webp",
      "/assets/events/rev-expo-lucknow-2025-2.webp",
      "/assets/events/rev-expo-lucknow-2025-3.webp",
      "/assets/events/rev-expo-lucknow-2025-4.webp",
      "/assets/events/rev-expo-lucknow-2025-5.webp",
      "/assets/events/rev-expo-lucknow-2025-6.webp",
      "/assets/events/rev-expo-lucknow-2025-7.webp",
      "/assets/events/rev-expo-lucknow-2025-8.webp",
      "/assets/events/rev-expo-lucknow-2025-9.webp",
      "/assets/events/rev-expo-lucknow-2025-10.webp",
      "/assets/events/rev-expo-lucknow-2025-11.webp",
      "/assets/events/rev-expo-lucknow-2025-12.webp",
      "/assets/events/rev-expo-lucknow-2025-13.webp",
      "/assets/events/rev-expo-lucknow-2025-14.webp",
      "/assets/events/rev-expo-lucknow-2025-15.webp",
      "/assets/events/rev-expo-lucknow-2025-16.webp",
      "/assets/events/rev-expo-lucknow-2025-17.webp",
    ],
  },
  {
    slug: "inter-solar",
    name: "Inter solar",
    location: "India",
    category: "Solar Technology",
    cover: "/assets/events/inter-solar-cover.webp",
    gallery: [
      "/assets/events/inter-solar-1.webp",
      "/assets/events/inter-solar-2.webp",
      "/assets/events/inter-solar-3.webp",
      "/assets/events/inter-solar-4.webp",
      "/assets/events/inter-solar-5.webp",
      "/assets/events/inter-solar-6.webp",
    ],
  },
];
