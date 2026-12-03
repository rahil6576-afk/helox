"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";

interface BlogPost {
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

const BLOG_POSTS: BlogPost[] = [
  {
    id: "low-startup-voltage",
    title: "How 50V Low Start-Up Voltage Maximizes Daily Residential Solar Yield",
    category: "SINGLE-PHASE ENGINEERING",
    date: "Feb 2026",
    readTime: "4 min read",
    image: "/assets/scenes/residential-solar.jpg",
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
    image: "/assets/scenes/commercial-solar.jpg",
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
    image: "/assets/scenes/industrial-solar.jpg",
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
    image: "/assets/scenes/engineering-control.jpg",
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

export default function BlogPage() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

  return (
    <>
      <PageHeader
        eyebrow="INSIGHTS & UPDATES"
        title="Helox Power"
        italicWord="blog."
        breadcrumb="BLOG"
        description="Technical guides, inverter architecture breakdowns, and solar engineering insights from the Helox Power team."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group border border-[#E5E9F0] bg-white hover:border-[#176BFF] transition-colors flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B12]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#080B12]/80 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                    {post.category}
                  </span>
                </div>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-[#7D8798]">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#176BFF]" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#080B12] leading-snug group-hover:text-[#176BFF] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#7D8798] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E9F0] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#176BFF] hover:text-[#080B12] transition-colors"
                    >
                      READ ARTICLE
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <Link
                      href={post.relatedHref}
                      className="font-mono text-[11px] text-[#7D8798] hover:text-[#176BFF] transition-colors"
                    >
                      {post.relatedLabel}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Article Reader */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-[100] bg-white text-[#080B12] overflow-y-auto"
        >
          {/* Sticky Reading Header */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E5E9F0]">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E9F0] bg-white hover:border-[#176BFF] hover:text-[#176BFF] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </button>

              <div className="hidden sm:flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798]">
                <span className="text-[#176BFF]">{activePost.category}</span>
                <span>•</span>
                <span>{activePost.readTime}</span>
              </div>

              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActivePost(null)}
                className="h-9 w-9 rounded-full border border-[#E5E9F0] bg-white text-[#080B12] flex items-center justify-center hover:border-[#176BFF] hover:text-[#176BFF] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Full-Width Hero Banner */}
          <div className="relative h-[38vh] min-h-[260px] max-h-[460px] w-full bg-[#080B12]">
            <Image
              src={activePost.image}
              alt={activePost.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/65 via-transparent to-transparent" />
          </div>

          {/* Full-Screen Editorial Article Body */}
          <article className="mx-auto max-w-4xl px-5 sm:px-8 py-12 sm:py-16 space-y-8">
            <div className="space-y-4 border-b border-[#E5E9F0] pb-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#176BFF] uppercase tracking-[0.16em]">
                <span>{activePost.category}</span>
                <span className="text-[#7D8798]">•</span>
                <span className="text-[#7D8798]">{activePost.date}</span>
                <span className="text-[#7D8798]">•</span>
                <span className="text-[#7D8798]">{activePost.readTime}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#080B12]">
                {activePost.title}
              </h2>
              <p className="text-base sm:text-lg text-[#5C6676] leading-relaxed">
                {activePost.excerpt}
              </p>
            </div>

            <div className="space-y-6 text-base sm:text-lg text-[#334155] leading-relaxed">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-[#E5E9F0] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E9F0] bg-white hover:border-[#176BFF] hover:text-[#176BFF] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All Articles
              </button>

              <Link
                href={activePost.relatedHref}
                onClick={() => setActivePost(null)}
                className="inline-flex items-center gap-2 rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white px-6 py-3 text-xs font-mono uppercase tracking-[0.14em] transition-colors"
              >
                {activePost.relatedLabel}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
