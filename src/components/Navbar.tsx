"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";
import { openGetInTouchModal } from "@/components/GetInTouchModal";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  {
    label: "Products",
    href: "/single-phase",
    children: [
      { label: "Single Phase Inverters", href: "/single-phase", sub: "1 – 6 kW" },
      { label: "Three Phase Inverters", href: "/three-phase", sub: "3 – 60 kW" },
    ],
  },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Events", href: "/events" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  {
    label: "Investors",
    href: "/financial-information",
    children: [
      { label: "Financial Information", href: "/financial-information", sub: "Reports & Filings" },
    ],
  },
  {
    label: "Support",
    href: "/warranty",
    children: [
      { label: "Warranty Policy", href: "/warranty", sub: "Up to 10 Years" },
      { label: "Register Complaint", href: "/register-complaint", sub: "24/7 Intake" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const isHeroRoute = true;

  useEffect(() => {
    const onScroll = () => {
      if (pathname === "/") {
        setScrolled(window.scrollY > window.innerHeight * 0.82);
      } else {
        setScrolled(window.scrollY > window.innerHeight * 0.42);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Entrance animation on homepage load (starts at 0.8s, opacity 0, y -12px, slight blur)
  useEffect(() => {
    if (!headerRef.current) return;
    if (pathname !== "/" || prefersReducedMotion()) {
      headerRef.current.style.opacity = "1";
      headerRef.current.style.transform = "none";
      headerRef.current.style.filter = "none";
      return;
    }

    ensureGsap();
    const el = headerRef.current;
    const ctx = gsap.context(() => {
      el.style.willChange = "transform, filter, opacity";
      gsap.fromTo(
        el,
        { opacity: 0, y: -12, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          delay: 0.8,
          ease: "power3.out",
          onComplete: () => {
            el.style.willChange = "auto";
          },
        }
      );
    }, headerRef);

    return () => {
      ctx.revert();
    };
  }, [pathname]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setMobileOpen(false);
      setOpenDropdown(null);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const isTransparent = isHeroRoute && !scrolled && !mobileOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        isHeroRoute ? "hero-prehide-nav" : ""
      } ${
        isTransparent
          ? "bg-transparent border-b border-white/10"
          : "bg-white/95 backdrop-blur-md border-b border-[#E5E9F0] shadow-[0_4px_24px_-12px_rgba(8,11,18,0.08)]"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-22 sm:h-24 flex items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="relative flex items-center shrink-0 focus:outline-none"
          aria-label="Helox Power Home"
        >
          <Image
            src={isTransparent ? COMPANY.logos.lightText : COMPANY.logos.darkText}
            alt="Helox Power"
            width={240}
            height={72}
            priority
            className="h-14 sm:h-16 w-auto object-contain transition-opacity duration-300"
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.children && item.children.some((c) => pathname === c.href));

            if (item.children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    data-active={active}
                    className={`nav-link-underline inline-flex items-center gap-1 whitespace-nowrap text-[12.5px] 2xl:text-[13px] font-medium tracking-[0.015em] py-2 transition-colors ${isTransparent
                      ? "text-white/90 hover:text-white"
                      : "text-[#080B12]/85 hover:text-[#080B12]"
                      }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        openDropdown === item.label ? "rotate-180 text-[#d93829]" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 pt-2 w-64">
                      <div className="bg-white border border-[#E5E9F0] shadow-[0_24px_48px_-16px_rgba(8,11,18,0.16)] p-2 rounded-xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`flex items-center justify-between px-3.5 py-2.5 text-sm rounded-lg transition-colors ${
                              pathname === sub.href
                                ? "bg-[#EAF2FF] text-[#176BFF] font-medium"
                                : "text-[#080B12] hover:bg-[#EAF2FF]/60"
                            }`}
                          >
                            <span>{sub.label}</span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#7D8798]">
                              {sub.sub}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                className={`nav-link-underline whitespace-nowrap text-[12.5px] 2xl:text-[13px] font-medium tracking-[0.015em] py-2 transition-colors ${isTransparent
                  ? "text-white/90 hover:text-white"
                  : "text-[#080B12]/85 hover:text-[#080B12]"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: White Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openGetInTouchModal}
            className="hx-pill-effect [--hx-pill-fill:#176BFF] hidden sm:inline-flex items-center gap-2.5 rounded-full bg-white text-[#080B12] hover:text-white hover:border-[#176BFF] border border-[#E5E9F0] px-6 py-2.5 text-sm font-medium transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(8,11,18,0.2)]"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`xl:hidden p-2 transition-colors ${isTransparent ? "text-white" : "text-[#080B12]"
              }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-[#E5E9F0] max-h-[calc(100dvh-4.5rem)] overflow-y-auto px-6 pt-5 pb-10 space-y-3 shadow-xl">
          {NAV_ITEMS.map((item) => {
            const isChildActive =
              item.children && item.children.some((c) => pathname === c.href);
            const isExpanded = mobileDropdown === item.label;

            return (
              <div key={item.label} className="border-b border-[#E5E9F0] pb-3 last:border-none">
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileDropdown(isExpanded ? null : item.label)
                      }
                      className={`w-full flex items-center justify-between py-2 text-base font-medium transition-colors ${
                        isChildActive || isExpanded ? "text-[#176BFF]" : "text-[#080B12]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-[#176BFF]" : "text-[#7D8798]"
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-2 pl-3 border-l-2 border-[#176BFF]/25 space-y-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center justify-between py-2 px-2.5 rounded-lg text-sm font-medium transition-colors ${
                              pathname === sub.href
                                ? "bg-[#EAF2FF] text-[#176BFF]"
                                : "text-[#080B12] hover:bg-[#EAF2FF]/60 hover:text-[#176BFF]"
                            }`}
                          >
                            <span>{sub.label}</span>
                            <span className="font-mono text-[11px] text-[#7D8798]">{sub.sub}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2 text-base font-medium ${
                      pathname === item.href ? "text-[#176BFF]" : "text-[#080B12]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openGetInTouchModal();
            }}
            className="hx-pill-effect [--hx-pill-fill:#176BFF] flex items-center justify-center gap-2.5 w-full rounded-full bg-white text-[#080B12] hover:text-white hover:border-[#176BFF] border border-[#E5E9F0] py-3.5 text-sm font-medium shadow-sm mt-2"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
