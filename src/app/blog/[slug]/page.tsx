import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import MagneticButton from "@/components/MagneticButton";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.id === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.id}` },
    openGraph: {
      title: `${post.title} | Helox Power`,
      description: post.excerpt,
      type: "article",
      url: `https://heloxpower.com/blog/${post.id}`,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.id === slug);
  if (!post) notFound();

  return (
    <div className="bg-white text-[#080B12] pt-20 sm:pt-24">
      {/* Top Hero Banner */}
      <div className="relative h-[40vh] min-h-[280px] max-h-[480px] w-full bg-[#080B12] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/75 via-[#080B12]/25 to-transparent" />
      </div>

      {/* Editorial Article Content */}
      <article className="mx-auto max-w-4xl px-5 sm:px-8 py-14 sm:py-20 space-y-8">
        <div className="space-y-4 border-b border-[#E5E9F0] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#176BFF] uppercase tracking-[0.16em]">
            <span>{post.category}</span>
            <span className="text-[#7D8798]">•</span>
            <span className="text-[#7D8798]">{post.date}</span>
            <span className="text-[#7D8798]">•</span>
            <span className="inline-flex items-center gap-1 text-[#7D8798]">
              <Clock className="w-3.5 h-3.5 text-[#176BFF]" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#080B12]">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-[#5C6676] leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <div className="space-y-6 text-base sm:text-lg text-[#334155] leading-relaxed">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="pt-8 border-t border-[#E5E9F0] flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="hx-pill-effect [--hx-pill-fill:#176BFF] inline-flex items-center gap-2 rounded-full border border-[#E5E9F0] bg-white hover:border-[#176BFF] hover:text-white px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>

          <MagneticButton href={post.relatedHref} variant="primary">
            {post.relatedLabel}
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </article>
    </div>
  );
}
