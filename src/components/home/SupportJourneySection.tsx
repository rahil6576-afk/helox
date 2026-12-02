"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import { SUPPORT_STEPS } from "@/data/company";
import MagneticButton from "@/components/MagneticButton";

export default function SupportJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsap();
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.from(".support-step-card", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".support-timeline",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white text-[#080B12] py-24 lg:py-36 border-b border-[#E5E9F0]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E5E9F0]">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              [08] AFTER-SALES SUPPORT
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em]">
              Support that <span className="italic text-[#101B32]">stays with you.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <MagneticButton href="/register-complaint" variant="primary">
              REGISTER COMPLAINT
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton href="/support" variant="secondary">
              SUPPORT &amp; WARRANTY
            </MagneticButton>
          </div>
        </div>

        {/* 5-Step Progressive Timeline */}
        <div className="support-timeline mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {SUPPORT_STEPS.map((item) => (
            <div
              key={item.step}
              className="support-step-card group relative p-7 border border-[#E5E9F0] bg-white hover:border-[#176BFF] transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-2xl font-medium text-[#176BFF]">
                    {item.step}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EAF2FF] border border-[#176BFF] group-hover:bg-[#176BFF] transition-colors" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798] block mb-2">
                  {item.subtitle}
                </span>
                <h3 className="font-serif text-2xl text-[#080B12] leading-snug mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#7D8798] leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5E9F0] font-mono text-[10px] uppercase tracking-[0.16em] text-[#101B32]">
                STAGE {item.step} / 05
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
