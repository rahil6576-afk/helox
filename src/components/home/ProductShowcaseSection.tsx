"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, Product } from "@/data/products";

const CARD_TILTS = [
  "-rotate-2 hover:rotate-0",
  "rotate-1 hover:rotate-0",
  "rotate-2 hover:rotate-0",
  "-rotate-1 hover:rotate-0",
  "rotate-1 hover:rotate-0",
];

function EditorialProductCard({
  product,
  index,
  tiltClass,
}: {
  product: Product;
  index: number;
  tiltClass: string;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group block max-w-[260px] mx-auto transition-transform duration-500 ease-out ${tiltClass}`}
    >
      <div className="relative aspect-[4/3.7] w-full overflow-hidden bg-[#ECEEF2] border border-[#E5E9F0] p-4 sm:p-5 flex items-center justify-center shadow-[0_18px_40px_-24px_rgba(8,11,18,0.25)] group-hover:border-[#176BFF] transition-colors">
        <span className="absolute top-3 left-3.5 font-mono text-[11px] tracking-[0.12em] text-[#7D8798] group-hover:text-[#176BFF] transition-colors">
          {num}
        </span>
        <span className="absolute top-3 right-3.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7D8798]">
          {product.phase === "single-phase" ? "1-PHASE" : "3-PHASE"}
        </span>
        <Image
          src={product.image}
          alt={product.displayName}
          width={220}
          height={220}
          className="h-[68%] w-auto object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
        <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-[#080B12] group-hover:text-[#176BFF] transition-colors">
          {product.displayName}
        </h3>
        <span className="font-mono text-[11px] text-[#7D8798] shrink-0">
          {product.powerRange}
        </span>
      </div>
    </Link>
  );
}

export default function ProductShowcaseSection() {
  const p0 = PRODUCTS[0];
  const p1 = PRODUCTS[1];
  const p2 = PRODUCTS[2];
  const p3 = PRODUCTS[3];
  const p4 = PRODUCTS[4];

  return (
    <section className="bg-white text-[#080B12] py-24 lg:py-36 border-b border-[#E5E9F0] overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Left Card (01) | Centered Bold Display Title + Card (02) | Right Card (03) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: 01 */}
          <div className="md:col-span-4 md:pt-8">
            {p0 && (
              <EditorialProductCard
                product={p0}
                index={0}
                tiltClass={CARD_TILTS[0]}
              />
            )}
          </div>

          {/* Center Column: Bold Centered Headline + 02 */}
          <div className="md:col-span-4 flex flex-col items-center text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF] mb-3">
              [06] DISCOVER HELOX RANGE
            </span>
            <h2
              className="font-sans font-extrabold uppercase tracking-[-0.04em] leading-[0.88] text-[#080B12]"
              style={{ fontSize: "clamp(48px, 6.2vw, 88px)" }}
            >
              HELOX
              <br />
              RANGE
            </h2>

            <div className="w-full max-w-[260px] mt-10 md:mt-12 text-left">
              {p1 && (
                <EditorialProductCard
                  product={p1}
                  index={1}
                  tiltClass={CARD_TILTS[1]}
                />
              )}
            </div>
          </div>

          {/* Right Column: 03 */}
          <div className="md:col-span-4 md:pt-6">
            {p2 && (
              <EditorialProductCard
                product={p2}
                index={2}
                tiltClass={CARD_TILTS[2]}
              />
            )}
          </div>
        </div>

        {/* Second Row: Staggered 04 & 05 */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="md:col-span-4">
            {p3 && (
              <EditorialProductCard
                product={p3}
                index={3}
                tiltClass={CARD_TILTS[3]}
              />
            )}
          </div>

          <div className="md:col-span-4 md:mt-16">
            {p4 && (
              <EditorialProductCard
                product={p4}
                index={4}
                tiltClass={CARD_TILTS[4]}
              />
            )}
          </div>

          <div className="md:col-span-4 flex flex-col justify-center md:pt-12 space-y-4 md:pl-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D8798]">
              COMPLETE INVERTER LINEUP
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-[#080B12] leading-snug">
              Single-phase &amp; three-phase grid-tie systems from{" "}
              <span className="italic text-[#176BFF]">1.2 kW to 60 kW.</span>
            </p>
            <div className="flex flex-wrap gap-3 pt-2 font-mono text-[11px] uppercase tracking-[0.14em]">
              <Link
                href="/single-phase"
                className="px-4 py-2 border border-[#E5E9F0] hover:border-[#176BFF] hover:text-[#176BFF] transition-colors"
              >
                SINGLE PHASE
              </Link>
              <Link
                href="/three-phase"
                className="px-4 py-2 border border-[#E5E9F0] hover:border-[#176BFF] hover:text-[#176BFF] transition-colors"
              >
                THREE PHASE
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Center: Large Circular CTA */}
        <div className="mt-16 md:mt-24 flex justify-center">
          <Link
            href="/single-phase"
            className="group relative h-44 w-44 sm:h-52 sm:w-52 rounded-full bg-[#176BFF] hover:bg-[#1057D6] text-white flex flex-col items-center justify-center text-center shadow-[0_24px_60px_-15px_rgba(23,107,255,0.5)] transition-all duration-500 hover:scale-105"
          >
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] font-medium">
              ALL PRODUCTS
            </span>
            <span className="mt-2 h-px w-14 bg-white/70 group-hover:w-20 transition-all duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}
