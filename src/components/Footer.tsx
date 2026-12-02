import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight, Clock } from "lucide-react";
import { COMPANY } from "@/data/company";

export default function Footer() {
  return (
    <footer className="bg-[#080B12] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src={COMPANY.logos.lightText}
                alt="Helox Power"
                width={240}
                height={72}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#7D8798] leading-relaxed max-w-sm">
              Engineered solar inverter technology built for reliable grid-tie performance across
              residential, commercial, and industrial installations in India.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-[#7D8798]">
              <MapPin className="w-4 h-4 text-[#176BFF] shrink-0 mt-0.5" />
              <div>
                <p className="text-white/85 leading-relaxed">{COMPANY.address}</p>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#176BFF] hover:text-white font-mono uppercase tracking-wider mt-1.5 transition-colors"
                >
                  Get Direction <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Leadership", href: "/leadership" },
                { label: "Our Expertise", href: "/expertise" },
                { label: "Projects", href: "/projects" },
                { label: "Events", href: "/events" },
                { label: "Careers", href: "/careers" },
                { label: "Blog", href: "/blog" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-[#176BFF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/single-phase"
                  className="text-white/90 font-medium hover:text-[#176BFF] transition-colors"
                >
                  Single Phase Inverters (1–6 kW)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/x1-mini-g4"
                  className="text-[#7D8798] hover:text-white transition-colors"
                >
                  X1 Mini G4
                </Link>
              </li>
              <li>
                <Link
                  href="/products/x1-boost-g4"
                  className="text-[#7D8798] hover:text-white transition-colors"
                >
                  X1 Boost G4
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/three-phase"
                  className="text-white/90 font-medium hover:text-[#176BFF] transition-colors"
                >
                  Three Phase Inverters (3–60 kW)
                </Link>
              </li>
              <li>
                <Link
                  href="/products/x3-mic-g2"
                  className="text-[#7D8798] hover:text-white transition-colors"
                >
                  X3 MIC G2
                </Link>
              </li>
              <li>
                <Link
                  href="/products/x3-pro-g2"
                  className="text-[#7D8798] hover:text-white transition-colors"
                >
                  X3 Pro G2
                </Link>
              </li>
              <li>
                <Link
                  href="/products/x3-mga-g2"
                  className="text-[#7D8798] hover:text-white transition-colors"
                >
                  X3 MGA – G2
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
              Support & Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/support"
                  className="text-white/75 hover:text-[#176BFF] transition-colors"
                >
                  After-Sales Services
                </Link>
              </li>
              <li>
                <Link
                  href="/warranty"
                  className="text-white/75 hover:text-[#176BFF] transition-colors"
                >
                  Warranty Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/register-complaint"
                  className="text-white/75 hover:text-[#176BFF] transition-colors"
                >
                  Register Complaint
                </Link>
              </li>
            </ul>

            <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 text-white/85 hover:text-[#176BFF] transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-[#176BFF]" />
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.emailSupport}`}
                className="flex items-center gap-2.5 text-white/85 hover:text-[#176BFF] transition-colors font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-[#176BFF]" />
                {COMPANY.emailSupport}
              </a>
              <div className="flex items-center gap-2.5 text-[#7D8798] font-mono">
                <Clock className="w-3.5 h-3.5 text-[#176BFF]" />
                {COMPANY.hours}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7D8798] font-mono">
          <p>
            © 2026 {COMPANY.name}. {COMPANY.tagline}.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/warranty" className="hover:text-white transition-colors">
              Warranty Terms
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Gandhinagar, Gujarat
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
