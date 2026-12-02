import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { ArrowUpRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Helox Power solar energy insights, inverter technology updates, and company announcements.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="INSIGHTS & UPDATES"
        title="Helox Power"
        italicWord="blog."
        breadcrumb="BLOG"
        description="Articles, solar engineering notes, and product announcements from the Helox Power team."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="p-10 sm:p-14 border border-[#E5E9F0] bg-[#EAF2FF]/35 flex flex-col items-start gap-5 max-w-3xl">
            <div className="h-11 w-11 rounded-full bg-white border border-[#E5E9F0] flex items-center justify-center text-[#176BFF]">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#176BFF]">
              EDITORIAL ARCHIVE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#080B12]">
              No blog posts published yet.
            </h2>
            <p className="text-sm sm:text-base text-[#7D8798] leading-relaxed">
              Our engineering and product teams are preparing technical guides on grid-tie
              solar inverters, MPPT architecture, and commercial deployment best practices.
              In the meantime, explore our recent renewable expo appearances or product
              specifications.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <MagneticButton href="/events" variant="primary">
                VIEW EVENTS <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton href="/single-phase" variant="secondary">
                EXPLORE PRODUCTS <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
