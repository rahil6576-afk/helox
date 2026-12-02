import Image from "next/image";
import Link from "next/link";

interface HeroMetric {
  label: string;
  value: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  breadcrumb: string;
  dark?: boolean;
  heroImage?: string;
  heroImageAlt?: string;
  metrics?: HeroMetric[];
}

const DEFAULT_HERO_BY_BREADCRUMB: Record<string, { image: string; alt: string; metrics: HeroMetric[] }> = {
  "ABOUT US": {
    image: "/assets/scenes/hero-solar-architecture.jpg",
    alt: "Helox Power solar architecture",
    metrics: [
      { label: "HEADQUARTERS", value: "Gandhinagar, Gujarat" },
      { label: "LINEUP", value: "1.2 kW – 60 kW" },
    ],
  },
  LEADERSHIP: {
    image: "/assets/scenes/engineering-control.jpg",
    alt: "Helox Power engineering leadership and telemetry operations",
    metrics: [
      { label: "GOVERNANCE", value: "4 Core Divisions" },
      { label: "COVERAGE", value: "Pan-India Support" },
    ],
  },
  "SINGLE PHASE": {
    image: "/assets/scenes/residential-solar.jpg",
    alt: "Residential single-phase solar rooftop installation",
    metrics: [
      { label: "CAPACITY", value: "1.2 – 6 kW" },
      { label: "START-UP", value: "50V Low Voltage" },
    ],
  },
  "THREE PHASE": {
    image: "/assets/scenes/commercial-solar.jpg",
    alt: "Commercial three-phase solar installation",
    metrics: [
      { label: "CAPACITY", value: "3 – 60 kW" },
      { label: "EFFICIENCY", value: "Up to 98.5%" },
    ],
  },
  "OUR EXPERTISE": {
    image: "/assets/scenes/engineering-control.jpg",
    alt: "Helox Power conversion and telemetry engineering",
    metrics: [
      { label: "PROTECTION", value: "IP66 Rated" },
      { label: "DIAGNOSTICS", value: "Real-Time Cloud" },
    ],
  },
  PROJECTS: {
    image: "/assets/scenes/industrial-solar.jpg",
    alt: "Industrial and commercial solar power deployment",
    metrics: [
      { label: "HUBS", value: "Gujarat • UP • NCR" },
      { label: "SCALABILITY", value: "Residential to 60 kW+" },
    ],
  },
  EVENTS: {
    image: "/assets/events/the-smarter-e-india-expo-2026-cover.webp",
    alt: "Helox Power at renewable energy trade exhibitions",
    metrics: [
      { label: "EXHIBITIONS", value: "6 Major Expos" },
      { label: "SHOWCASE", value: "X1 & X3 Series" },
    ],
  },
  CAREERS: {
    image: "/assets/scenes/commercial-solar.jpg",
    alt: "Helox Power team and solar operations",
    metrics: [
      { label: "OPEN ROLES", value: "6 Departments" },
      { label: "LOCATIONS", value: "HQ & Pan-India" },
    ],
  },
  BLOG: {
    image: "/assets/scenes/solar-horizon-dawn.jpg",
    alt: "Solar energy horizon and engineering insights",
    metrics: [
      { label: "TOPICS", value: "Inverters & Grid" },
      { label: "PUBLISHER", value: "Helox Engineering" },
    ],
  },
  SUPPORT: {
    image: "/assets/scenes/engineering-control.jpg",
    alt: "24/7 after-sales support and remote monitoring",
    metrics: [
      { label: "INTAKE", value: "24/7 Registration" },
      { label: "REPLACEMENT", value: "72-Hr SLA Terms" },
    ],
  },
  WARRANTY: {
    image: "/assets/scenes/hero-solar-architecture.jpg",
    alt: "Helox Power inverter warranty protection",
    metrics: [
      { label: "COVERAGE", value: "Up to 10 Years" },
      { label: "BACKING", value: "Parts & Labour" },
    ],
  },
  "REGISTER COMPLAINT": {
    image: "/assets/scenes/industrial-solar.jpg",
    alt: "Helox Power 24/7 service ticket intake",
    metrics: [
      { label: "RESPONSE", value: "Auto-Ticketing" },
      { label: "HELPLINE", value: "+91 7600 185 183" },
    ],
  },
  CONTACT: {
    image: "/assets/scenes/solar-horizon-dawn.jpg",
    alt: "Contact Helox Power Gandhinagar headquarters",
    metrics: [
      { label: "OFFICE", value: "Kudasan, Gandhinagar" },
      { label: "HOURS", value: "Mon–Sat 9:30–6:30" },
    ],
  },
};

export default function PageHeader({
  eyebrow,
  title,
  italicWord,
  description,
  breadcrumb,
  dark = true,
  heroImage,
  heroImageAlt,
  metrics,
}: PageHeaderProps) {
  const preset = DEFAULT_HERO_BY_BREADCRUMB[breadcrumb.toUpperCase()];
  const resolvedImage = heroImage ?? preset?.image;
  const resolvedAlt = heroImageAlt ?? preset?.alt ?? title;
  const resolvedMetrics = metrics ?? preset?.metrics;

  return (
    <section
      className={`relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 border-b ${
        dark
          ? "bg-[#080B12] text-white border-white/10"
          : "bg-white text-[#080B12] border-[#E5E9F0]"
      }`}
    >
      {/* Page-specific Background Hero Image + Architectural Gradient Scrim */}
      {resolvedImage && (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={resolvedImage}
            alt={resolvedAlt}
            fill
            priority
            sizes="100vw"
            className={`object-cover ${dark ? "opacity-70" : "opacity-30"}`}
          />
          <div
            className={`absolute inset-0 ${
              dark
                ? "bg-gradient-to-r from-[#080B12]/85 via-[#080B12]/55 to-[#080B12]/25"
                : "bg-gradient-to-r from-white/90 via-white/75 to-white/45"
            }`}
          />
          <div
            className={`absolute inset-0 ${
              dark
                ? "bg-gradient-to-t from-[#080B12]/70 via-transparent to-[#080B12]/30"
                : "bg-gradient-to-t from-white/60 via-transparent to-white/25"
            }`}
          />
          <div
            className={`absolute inset-0 ${
              dark ? "bg-tech-grid opacity-35" : "bg-tech-grid-light opacity-40"
            }`}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-6 max-w-4xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D8798]">
              <Link href="/" className="hover:text-[#176BFF] transition-colors">
                HOME
              </Link>
              <span>/</span>
              <span className={dark ? "text-[#EAF2FF]" : "text-[#080B12]"}>
                {breadcrumb}
              </span>
            </div>

            <div className="space-y-4">
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                {eyebrow}
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.0] tracking-[-0.02em]">
                {title}{" "}
                {italicWord && (
                  <span className={`italic ${dark ? "text-[#EAF2FF]" : "text-[#101B32]"}`}>
                    {italicWord}
                  </span>
                )}
              </h1>
              <p
                className={`text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl ${
                  dark ? "text-[#B6C2D2]" : "text-[#5C6676]"
                }`}
              >
                {description}
              </p>
            </div>
          </div>

          {/* Right: Compact Hero Spec / Highlight Strip */}
          {resolvedMetrics && resolvedMetrics.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 shrink-0 lg:w-64">
              {resolvedMetrics.map((m) => (
                <div
                  key={m.label}
                  className={`px-4 py-3.5 border backdrop-blur-md ${
                    dark
                      ? "bg-[#0D1728]/75 border-white/15"
                      : "bg-white/80 border-[#E5E9F0]"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#176BFF] block">
                    {m.label}
                  </span>
                  <span
                    className={`font-mono text-xs sm:text-sm mt-1 block ${
                      dark ? "text-white" : "text-[#080B12]"
                    }`}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
