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
  breakLine?: boolean;
}

const DEFAULT_HERO_BY_BREADCRUMB: Record<string, { image: string; alt: string }> = {
  "ABOUT US": {
    image: "/assets/scenes/hero-solar-architecture.jpg",
    alt: "Helox Power solar architecture",
  },
  LEADERSHIP: {
    image: "/assets/scenes/engineering-telemetry.jpg",
    alt: "Helox Power engineering leadership and telemetry operations",
  },
  "SINGLE PHASE": {
    image: "/assets/scenes/residential-inverter.jpg",
    alt: "Residential single-phase solar rooftop installation",
  },
  "THREE PHASE": {
    image: "/assets/scenes/commercial-inverter.jpg",
    alt: "Commercial three-phase solar installation",
  },
  "OUR EXPERTISE": {
    image: "/assets/scenes/engineering-telemetry.jpg",
    alt: "Helox Power conversion and telemetry engineering",
  },
  PROJECTS: {
    image: "/assets/scenes/industrial-inverters.jpg",
    alt: "Industrial and commercial solar power deployment",
  },
  EVENTS: {
    image: "/assets/events/the-smarter-e-india-expo-2026-cover.webp",
    alt: "Helox Power at renewable energy trade exhibitions",
  },
  CAREERS: {
    image: "/assets/scenes/commercial-inverter.jpg",
    alt: "Helox Power team and solar operations",
  },
  BLOG: {
    image: "/assets/scenes/solar-horizon-dawn.jpg",
    alt: "Solar energy horizon and engineering insights",
  },
  WARRANTY: {
    image: "/assets/scenes/hero-solar-architecture.jpg",
    alt: "Helox Power inverter warranty protection",
  },
  "REGISTER COMPLAINT": {
    image: "/assets/scenes/industrial-inverters.jpg",
    alt: "Helox Power 24/7 service ticket intake",
  },
  CONTACT: {
    image: "/assets/scenes/solar-horizon-dawn.jpg",
    alt: "Contact Helox Power Gandhinagar headquarters",
  },
};

export default function PageHeader({
  title,
  italicWord,
  breadcrumb,
  heroImage,
  heroImageAlt,
  breakLine = false,
}: PageHeaderProps) {
  const preset = DEFAULT_HERO_BY_BREADCRUMB[breadcrumb.toUpperCase()];
  const resolvedImage = heroImage ?? preset?.image ?? "/assets/scenes/hero-solar-architecture.jpg";
  const resolvedAlt = heroImageAlt ?? preset?.alt ?? title;

  return (
    <section className="relative overflow-hidden min-h-[56vh] sm:min-h-[64vh] pt-28 pb-16 flex items-center justify-center bg-[#080B12] text-white border-b border-white/10">
      {/* Full-bleed atmospheric background photo */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={resolvedImage}
          alt={resolvedAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B12]/55 via-[#080B12]/35 to-[#080B12]/65" />
      </div>

      {/* Centered Title & Breadcrumb (matching reference) */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-4">
        <h1 className="font-sans font-semibold text-4xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-[-0.025em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          {title}
          {italicWord && (
            <>
              {breakLine ? <br /> : " "}
              <span>{italicWord}</span>
            </>
          )}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-2 text-xs sm:text-sm text-white/90 font-medium drop-shadow-sm"
        >
          <Link href="/" className="hover:text-[#BFE0F0] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="capitalize">{breadcrumb.toLowerCase()}</span>
        </nav>
      </div>
    </section>
  );
}
