export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  relatedHref: string;
  relatedLabel: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "low-startup-voltage",
    title: "How 50V Low Start-Up Voltage Maximizes Daily Residential Solar Yield",
    category: "SINGLE-PHASE ENGINEERING",
    date: "Feb 2026",
    readTime: "4 min read",
    image: "/assets/scenes/residential-inverter.jpg",
    excerpt:
      "Why early-morning and late-evening DC wake-up thresholds matter for rooftop homes—and how the X1 Mini G4 and X1 Boost G4 capture extra generation hours.",
    content: [
      "Traditional grid-tie residential inverters often wait until string voltage crosses 80V–120V before synchronizing with the grid. On hazy mornings, monsoon afternoons, or smaller 1–3 kW rooftops, those missed minutes add up across the year.",
      "Helox Power's X1 Mini G4 and X1 Boost G4 inverters operate with a 50V ultra-low start-up voltage and wide MPPT tracking window, enabling earlier morning wake-up and later evening shutdown.",
      "Combined with compact convection cooling and real-time Wi-Fi telemetry, homeowners can track daily kWh harvest and grid stability directly from their mobile app.",
    ],
    relatedHref: "/single-phase",
    relatedLabel: "Explore Single Phase Inverters",
  },
  {
    id: "single-vs-three-phase",
    title: "Single-Phase vs. Three-Phase Grid-Tie Inverters for Indian Rooftops",
    category: "SYSTEM ARCHITECTURE",
    date: "Jan 2026",
    readTime: "5 min read",
    image: "/assets/scenes/commercial-inverter.jpg",
    excerpt:
      "A practical sizing guide comparing 1.2–6 kW single-phase home systems against 3–60 kW three-phase commercial and industrial deployments.",
    content: [
      "Choosing between single-phase and three-phase solar inverters depends on sanctioned utility load, phase balance, and future expansion plans. Residential homes up to 6 kW typically pair seamlessly with the X1 series.",
      "Commercial buildings, cold storages, and factories running three-phase machinery benefit from balanced phase injection using the X3 MIC G2 (3–15 kW), X3 Pro G2 (8–30 kW), or X3 MGA – G2 (40–60 kW).",
      "Proper string sizing, dual/multi-MPPT allocation across east-west roof orientations, and integrated export power control ensure maximum return on every installed kilowatt.",
    ],
    relatedHref: "/three-phase",
    relatedLabel: "Explore Three Phase Inverters",
  },
  {
    id: "dc-oversizing-mppt",
    title: "200% DC Oversizing & Global MPP Scanning Explained",
    category: "COMMERCIAL PERFORMANCE",
    date: "Dec 2025",
    readTime: "5 min read",
    image: "/assets/scenes/industrial-inverters.jpg",
    excerpt:
      "How intelligent oversizing and periodic full-curve MPP scanning keep commercial and industrial arrays performing near 98.5% peak conversion efficiency.",
    content: [
      "Solar modules rarely operate at STC nameplate output for the entire day due to ambient temperature rise, dust, and seasonal irradiance shifts. Supporting up to 200% DC oversizing lets EPCs size PV arrays to keep the inverter running in its sweet spot longer.",
      "When partial shading from parapet walls, HVAC ducts, or nearby structures occurs, conventional trackers can get stuck on a local power peak. Global MPP scanning sweeps the full I-V curve to lock onto the true maximum power point.",
      "On Helox X3 Pro G2 and X3 MGA – G2 units, built-in I-V curve diagnostics also help O&M teams spot underperforming strings remotely.",
    ],
    relatedHref: "/products/x3-mga-g2",
    relatedLabel: "View X3 MGA – G2 Specs",
  },
  {
    id: "ip66-cloud-telemetry",
    title: "IP66 Weatherproofing & Cloud Telemetry in Harsh Indian Climates",
    category: "RELIABILITY & TELEMETRY",
    date: "Nov 2025",
    readTime: "4 min read",
    image: "/assets/scenes/engineering-telemetry.jpg",
    excerpt:
      "From 48°C summer rooftops in Gujarat to coastal humidity and dust storms—why enclosure sealing and 24/7 remote diagnostics protect long-term uptime.",
    content: [
      "Outdoor-mounted solar inverters face intense UV exposure, fine dust ingress, and torrential monsoon rain. IP66-rated enclosures seal sensitive power electronics from dust and high-pressure water jets.",
      "Paired with Type II surge protection devices (SPD) on both DC and AC sides, Helox inverters safeguard against grid transients and lightning-induced surges.",
      "When an anomaly occurs, real-time cloud telemetry allows our Gandhinagar service desk to diagnose firmware or grid-parameter events remotely—resolving most issues in a single call.",
    ],
    relatedHref: "/warranty",
    relatedLabel: "Read Warranty Coverage",
  },
];
