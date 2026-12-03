import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Download, CheckCircle2, ShieldCheck } from "lucide-react";
import { PRODUCTS, getProductBySlug, getRelatedProducts } from "@/data/products";
import MagneticButton from "@/components/MagneticButton";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.displayName} (${product.powerRange}) | ${product.phaseLabel}`,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.displayName} (${product.powerRange}) | Helox Power`,
      description: product.shortDescription,
      url: `https://heloxpower.com/products/${product.slug}`,
      images: [{ url: product.image, alt: product.displayName }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug).slice(0, 3);

  return (
    <>
      {/* 1. Cinematic Product Hero */}
      <section className="bg-[#080B12] text-white pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-white/10 bg-tech-grid">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D8798] mb-10">
            <Link href="/" className="hover:text-[#176BFF]">
              HOME
            </Link>
            <span>/</span>
            <Link
              href={product.phase === "single-phase" ? "/single-phase" : "/three-phase"}
              className="hover:text-[#176BFF]"
            >
              {product.phaseLabel.toUpperCase()}
            </Link>
            <span>/</span>
            <span className="text-[#EAF2FF]">{product.displayName}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                {product.phaseLabel} • {product.mpptConfig}
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.0] tracking-[-0.02em]">
                {product.displayName}
              </h1>
              <p className="text-base sm:text-lg text-[#7D8798] leading-relaxed max-w-xl">
                {product.shortDescription}
              </p>

              {/* 4. Power Range & Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {product.highlights.map((h) => (
                  <div key={h.label} className="p-4 border border-white/10 bg-[#101B32]/60">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798]">
                      {h.label}
                    </div>
                    <div className="font-mono text-sm font-medium text-[#EAF2FF] mt-1.5">
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* 8. Datasheet Download & 10. Enquiry CTA */}
              <div className="flex flex-wrap gap-4 pt-4">
                <MagneticButton href={product.datasheet} download variant="primary">
                  <Download className="w-4 h-4" />
                  DOWNLOAD DATASHEET (PDF)
                </MagneticButton>
                <MagneticButton href="/contact" variant="dark">
                  ENQUIRE NOW
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>

            {/* 2. Large Isolated Product Image */}
            <div className="lg:col-span-6">
              <div className="bg-white border border-white/15 p-12 sm:p-16 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[460px] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]">
                <Image
                  src={product.image}
                  alt={product.displayName}
                  width={420}
                  height={420}
                  priority
                  className="w-64 sm:w-80 h-auto object-contain"
                />
                <div className="mt-6 pt-4 border-t border-[#E5E9F0] w-full flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D8798]">
                  <span>CONFIGURATIONS</span>
                  <span className="text-[#080B12]">{product.configurations}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Overview & 5. Technical Specifications */}
      <section className="bg-white text-[#080B12] py-20 lg:py-28 border-b border-[#E5E9F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              PRODUCT OVERVIEW
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05]">
              Engineered for <span className="italic text-[#101B32]">sustained yield.</span>
            </h2>
            <p className="text-base text-[#7D8798] leading-relaxed">{product.overview}</p>

            {/* 7. Product Advantages */}
            <div className="pt-6 border-t border-[#E5E9F0] space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#080B12]">
                DEPLOYMENT ADVANTAGES
              </h3>
              <ul className="space-y-3">
                {product.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2.5 text-sm text-[#101B32]">
                    <ShieldCheck className="w-4 h-4 text-[#176BFF] shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                TECHNICAL SPECIFICATIONS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl mt-2">
                Verified Parameter Matrix
              </h2>
            </div>

            <div className="space-y-8">
              {product.specs.map((group) => (
                <div key={group.category} className="border border-[#E5E9F0]">
                  <div className="px-5 py-3.5 bg-[#EAF2FF]/55 border-b border-[#E5E9F0] font-mono text-xs uppercase tracking-[0.16em] text-[#101B32]">
                    {group.category}
                  </div>
                  <div className="divide-y divide-[#E5E9F0]">
                    {group.items.map((row) => (
                      <div
                        key={row.label}
                        className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                      >
                        <span className="text-[#7D8798]">{row.label}</span>
                        <span className="font-mono font-medium text-[#080B12]">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 6. Features & Benefits */}
            <div className="p-7 bg-[#080B12] text-white space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#176BFF]">
                FEATURES &amp; BENEFITS
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#EAF2FF]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#176BFF] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Related Products */}
      <section className="bg-[#EAF2FF]/35 py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
                EXPLORE MORE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#080B12] mt-1">
                Related Helox Inverters
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group bg-white border border-[#E5E9F0] hover:border-[#176BFF] p-7 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D8798] mb-4">
                    <span>{item.phaseLabel}</span>
                    <span className="text-[#176BFF]">{item.powerRange}</span>
                  </div>
                  <div className="h-40 flex items-center justify-center bg-[#EAF2FF]/35 mb-5 p-4">
                    <Image
                      src={item.image}
                      alt={item.displayName}
                      width={180}
                      height={150}
                      className="h-32 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-[#080B12]">{item.displayName}</h3>
                  <p className="text-sm text-[#7D8798] mt-2 line-clamp-2">
                    {item.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E9F0] flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#080B12] group-hover:text-[#176BFF]">
                  <span>VIEW PRODUCT</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
