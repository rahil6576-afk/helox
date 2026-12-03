import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Three Phase Grid-Tie Solar Inverters (3 – 60 kW)",
  description:
    "Explore Helox Power three-phase solar inverters: X3 MIC G2 (3–15 kW), X3 Pro G2 (8–30 kW), and X3 MGA – G2 (40–60 kW) for commercial and industrial solar plants.",
};

export default function ThreePhasePage() {
  const threeProducts = PRODUCTS.filter((p) => p.phase === "three-phase");

  return (
    <>
      <PageHeader
        eyebrow="THREE PHASE SERIES • 3 – 60 kW"
        title="Three Phase"
        italicWord="Grid-Tie Inverters."
        breadcrumb="THREE PHASE"
        description="High-capacity three-phase inverters built for commercial complexes, institutions, and industrial facilities demanding steady output, IP66 durability, and up to 98.5% efficiency."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
          {threeProducts.map((product, index) => (
            <div
              key={product.slug}
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center p-5 sm:p-8 rounded-2xl border border-[#E5E9F0]/70 hover:border-[#176BFF]/35 hover:bg-[#F8FAFC] transition-all"
            >
              <Link
                href={`/products/${product.slug}`}
                aria-label={`View ${product.displayName} details`}
                className="absolute inset-0 z-10 rounded-2xl"
              />
              <div
                className={`lg:col-span-5 bg-[#EAF2FF]/55 border border-[#E5E9F0] p-12 flex items-center justify-center min-h-[340px] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={product.image}
                  alt={product.displayName}
                  width={340}
                  height={340}
                  className="w-60 sm:w-72 h-auto object-contain drop-shadow-[0_20px_36px_rgba(16,27,50,0.14)]"
                />
              </div>

              <div className={`lg:col-span-7 space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="px-3 py-1 bg-[#080B12] text-white">{product.powerRange}</span>
                  <span className="text-[#176BFF]">{product.configurations}</span>
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl text-[#080B12]">
                  {product.displayName}
                </h2>
                <p className="text-base text-[#7D8798] leading-relaxed">{product.overview}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {product.highlights.map((h) => (
                    <div key={h.label} className="p-4 border border-[#E5E9F0]">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798]">
                        {h.label}
                      </div>
                      <div className="font-mono text-sm font-medium text-[#080B12] mt-1">
                        {h.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-[#101B32]">
                      <CheckCircle2 className="w-4 h-4 text-[#176BFF] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4 pt-3">
                  <MagneticButton href={`/products/${product.slug}`} variant="primary">
                    VIEW FULL SPECIFICATIONS
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                  <div className="relative z-20">
                    <MagneticButton href={product.datasheet} download variant="secondary">
                      <Download className="w-4 h-4" />
                      DOWNLOAD DATASHEET
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
