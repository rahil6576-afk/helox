import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights",
  description:
    "Technical guides, inverter architecture breakdowns, and solar engineering insights from the Helox Power team.",
};

export default function BlogPage() {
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
                className="group relative border border-[#E5E9F0] bg-white hover:border-[#176BFF] transition-colors flex flex-col overflow-hidden"
              >
                <Link
                  href={`/blog/${post.id}`}
                  aria-label={`Read article: ${post.title}`}
                  className="absolute inset-0 z-10"
                />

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
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#176BFF] group-hover:text-[#080B12] transition-colors">
                      READ ARTICLE
                      <ArrowUpRight className="w-4 h-4" />
                    </span>

                    <Link
                      href={post.relatedHref}
                      className="relative z-20 font-mono text-[11px] text-[#7D8798] hover:text-[#176BFF] transition-colors"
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
    </>
  );
}
