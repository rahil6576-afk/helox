"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  className?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  download,
  target,
  rel,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(ref.current, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs font-mono uppercase tracking-[0.14em] transition-all duration-300 select-none whitespace-nowrap";

  const variants = {
    primary:
      "hx-pill-effect [--hx-pill-fill:#080B12] bg-[#176BFF] text-white shadow-[0_10px_30px_-10px_rgba(23,107,255,0.55)]",
    secondary:
      "hx-pill-effect [--hx-pill-fill:#176BFF] border border-[#E5E9F0] bg-white text-[#080B12] hover:border-[#176BFF] hover:text-white shadow-[0_8px_24px_-12px_rgba(8,11,18,0.16)]",
    dark: "hx-pill-effect [--hx-pill-fill:#176BFF] border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:border-[#176BFF]",
    ghost: "text-[#080B12] hover:text-[#176BFF] px-0 py-2",
  };

  const combined = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    if (download || target === "_blank") {
      return (
        <div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="inline-block"
        >
          <a href={href} download={download} target={target} rel={rel} className={combined}>
            {children}
          </a>
        </div>
      );
    }
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        <Link href={href} className={combined}>
          {children}
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <button type={type} onClick={onClick} disabled={disabled} className={combined}>
        {children}
      </button>
    </div>
  );
}
