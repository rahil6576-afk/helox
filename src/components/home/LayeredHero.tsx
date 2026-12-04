"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap";

interface MediaItem {
  id: string;
  type: "video" | "image";
  src: string;
  poster?: string;
  alt: string;
  // Tight clustered formation offsets relative to center
  x: number;
  y: number;
  scale: number;
  z: number;
}

const MEDIA_ITEMS: MediaItem[] = [
  {
    id: "hero-video",
    type: "video",
    src: "/assets/hero-solar.mp4",
    poster: "/assets/scenes/hero-solar-architecture.jpg",
    alt: "Helox Power solar installation",
    x: 0,
    y: 0,
    scale: 1,
    z: 30,
  },
  {
    id: "top-center-back",
    type: "image",
    src: "/assets/scenes/hero-solar-architecture.jpg",
    alt: "Solar architectural installation",
    x: -44,
    y: -82,
    scale: 0.62,
    z: 14,
  },
  {
    id: "top-left",
    type: "image",
    src: "/assets/scenes/engineering-telemetry.jpg",
    alt: "Helox engineering telemetry control",
    x: -175,
    y: -48,
    scale: 0.48,
    z: 10,
  },
  {
    id: "bottom-left",
    type: "image",
    src: "/assets/scenes/residential-inverter.jpg",
    alt: "Residential rooftop solar installation",
    x: -125,
    y: 86,
    scale: 0.6,
    z: 22,
  },
  {
    id: "top-right",
    type: "image",
    src: "/assets/scenes/commercial-inverter.jpg",
    alt: "Commercial solar array",
    x: 138,
    y: -58,
    scale: 0.54,
    z: 16,
  },
  {
    id: "bottom-right",
    type: "image",
    src: "/assets/scenes/industrial-inverters.jpg",
    alt: "Industrial solar power plant",
    x: 190,
    y: 62,
    scale: 0.58,
    z: 12,
  },
];

interface DragOffset {
  x: number;
  y: number;
}

const ZERO_OFFSETS: DragOffset[] = MEDIA_ITEMS.map(() => ({ x: 0, y: 0 }));

export default function LayeredHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollOverlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const introCopyRef = useRef<HTMLDivElement>(null);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const btnRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [settled, setSettled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dragOffsets, setDragOffsets] = useState<DragOffset[]>(ZERO_OFFSETS);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [topCardIndex, setTopCardIndex] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(mq.matches);
    const raf = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const dragStateRef = useRef<{
    index: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  // Global pointer move/up listeners so fast dragging never loses focus
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const active = dragStateRef.current;
      if (!active) return;
      const dx = e.clientX - active.startX;
      const dy = e.clientY - active.startY;
      setDragOffsets((prev) =>
        prev.map((item, idx) =>
          idx === active.index
            ? { x: active.originX + dx, y: active.originY + dy }
            : item
        )
      );
    };

    const onPointerUp = () => {
      if (!dragStateRef.current) return;
      dragStateRef.current = null;
      setDraggingIndex(null);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const videoEl = videoWrapRef.current;
    const overlayEl = overlayRef.current;
    const videoFrame = videoFrameRef.current;
    const scrollOverlay = scrollOverlayRef.current;
    const contentEl = contentRef.current;
    const introCopy = introCopyRef.current;
    const sideCards = cardInnerRefs.current.slice(1).filter(Boolean) as HTMLDivElement[];
    const lines = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
    const btns = btnRefs.current.filter(Boolean) as HTMLAnchorElement[];

    if (reduced) {
      if (videoEl) videoEl.style.transform = "scale(1)";
      if (overlayEl) overlayEl.style.backgroundColor = "rgba(0, 0, 0, 0.25)";
      [...lines, ...btns].forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
        el.style.filter = "none";
      });
      if (introCopy) {
        introCopy.style.opacity = "1";
        introCopy.style.transform = "none";
      }
      const raf = requestAnimationFrame(() => setSettled(true));
      return () => cancelAnimationFrame(raf);
    }

    ensureGsap();

    const ctx = gsap.context(() => {
      if (videoEl) videoEl.style.willChange = "transform";
      lines.forEach((el) => (el.style.willChange = "transform, filter, opacity"));
      btns.forEach((el) => (el.style.willChange = "transform, filter, opacity"));

      const entranceTl = gsap.timeline({
        onComplete: () => {
          if (videoEl) videoEl.style.willChange = "auto";
          lines.forEach((el) => (el.style.willChange = "auto"));
          btns.forEach((el) => (el.style.willChange = "auto"));
        },
      });

      if (videoEl) {
        entranceTl.fromTo(
          videoEl,
          { scale: 1.15 },
          { scale: 1, duration: 1.6, ease: "power3.out" },
          0
        );
      }

      if (overlayEl) {
        entranceTl.fromTo(
          overlayEl,
          { backgroundColor: "rgba(0, 0, 0, 0.60)" },
          { backgroundColor: "rgba(0, 0, 0, 0.25)", duration: 1.6, ease: "power3.out" },
          0
        );
      }

      if (lines.length) {
        entranceTl.fromTo(
          lines,
          { opacity: 0, y: 30, filter: "blur(12px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.0,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.2
        );
      }

      if (btns.length) {
        entranceTl.fromTo(
          btns,
          { opacity: 0, y: 24, filter: "blur(12px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.6
        );
      }

      if (sectionRef.current && videoFrame) {
        const isDesktop = window.innerWidth >= 640;
        const targetW = isDesktop ? 320 : 148;
        const targetH = isDesktop ? 320 : 148;
        const targetTop = isDesktop ? "14vh" : "20vh";

        const resetFormation = () => {
          dragStateRef.current = null;
          setDraggingIndex(null);
          setTopCardIndex(null);
          setDragOffsets(ZERO_OFFSETS);
        };

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const isSettled = self.progress >= 0.82;
              setSettled((prev) => {
                if (prev !== isSettled) {
                  if (!isSettled) resetFormation();
                  return isSettled;
                }
                return prev;
              });
            },
            // Reset dragged positions when scrolling past the section so returning reforms the cluster
            onLeave: resetFormation,
            onLeaveBack: resetFormation,
          },
        });

        if (contentEl) {
          scrollTl.to(
            contentEl,
            {
              opacity: 0,
              y: -40,
              pointerEvents: "none",
              duration: 0.25,
              ease: "power2.in",
            },
            0
          );
        }

        if (scrollOverlay) {
          scrollTl.to(
            scrollOverlay,
            { opacity: 0, duration: 0.4, ease: "none" },
            0
          );
        }

        scrollTl.fromTo(
          videoFrame,
          {
            top: 0,
            width: "100vw",
            height: "100vh",
            borderRadius: "0px",
          },
          {
            top: targetTop,
            width: targetW,
            height: targetH,
            borderRadius: "24px",
            duration: 0.65,
            ease: "power2.inOut",
          },
          0.05
        );

        sideCards.forEach((card, i) => {
          scrollTl.fromTo(
            card,
            { opacity: 0, scale: 0.5 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              ease: "power3.out",
            },
            0.35 + i * 0.04
          );
        });

        if (introCopy) {
          scrollTl.fromTo(
            introCopy,
            { opacity: 0, y: 36 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
            0.52
          );
        }
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const startCardDrag = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (!settled) return;
    e.preventDefault();
    e.stopPropagation();
    const currentOffset = dragOffsets[index] ?? { x: 0, y: 0 };
    dragStateRef.current = {
      index,
      startX: e.clientX,
      startY: e.clientY,
      originX: currentOffset.x,
      originY: currentOffset.y,
    };
    setDraggingIndex(index);
    setTopCardIndex(index);
  };

  return (
    <section ref={sectionRef} className="relative h-[220svh] w-full bg-white">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col items-center justify-end pb-8 sm:pb-14">
        {/* Clustered Interactive Cards (Item 0 is Hero Video; Items 1..5 are surrounding scene cards) */}
        {MEDIA_ITEMS.map((item, i) => {
          const isHeroVideo = i === 0;
          const offset = dragOffsets[i] ?? { x: 0, y: 0 };
          const isDragging = draggingIndex === i;
          const zIndex = isDragging ? 60 : topCardIndex === i ? 45 : item.z;
          const clusterScale = isMobile ? 0.65 : 1;

          const transform = isHeroVideo
            ? `translate3d(calc(-50% + ${offset.x}px), ${offset.y}px, 0)`
            : `translate3d(calc(-50% + ${item.x * clusterScale + offset.x}px), ${item.y * clusterScale + offset.y}px, 0) scale(${item.scale})`;

          return (
            <div
              key={item.id}
              ref={(el) => {
                if (isHeroVideo) videoFrameRef.current = el;
              }}
              onPointerDown={(e) => startCardDrag(i, e)}
              style={{
                transform,
                zIndex,
                transition: isDragging
                  ? "none"
                  : settled
                    ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)"
                    : undefined,
              }}
              className={
                isHeroVideo
                  ? `absolute left-1/2 top-0 w-screen h-[100svh] overflow-hidden bg-[#080B12] shadow-[0_28px_70px_-18px_rgba(8,11,18,0.35)] ${
                      settled
                        ? "cursor-grab active:cursor-grabbing touch-none select-none"
                        : ""
                    }`
                  : `absolute left-1/2 top-[20vh] sm:top-[14vh] w-[148px] h-[148px] sm:w-[320px] sm:h-[320px] ${
                      settled
                        ? "cursor-grab active:cursor-grabbing touch-none select-none"
                        : "pointer-events-none"
                    }`
              }
            >
              {item.type === "video" ? (
                <>
                  <div
                    ref={videoWrapRef}
                    className="hero-prehide-video absolute inset-0 w-full h-full"
                  >
                    <video
                      src={item.src}
                      poster={item.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </div>
                  <div
                    ref={scrollOverlayRef}
                    className="pointer-events-none absolute inset-0"
                  >
                    <div
                      ref={overlayRef}
                      className="w-full h-full"
                      style={{ backgroundColor: "rgba(0, 0, 0, 0.60)" }}
                    />
                  </div>
                </>
              ) : (
                <div
                  ref={(el) => {
                    cardInnerRefs.current[i] = el;
                  }}
                  className="relative w-full h-full overflow-hidden rounded-[24px] shadow-[0_24px_60px_-15px_rgba(8,11,18,0.28)] opacity-0"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="320px"
                    className="object-cover pointer-events-none select-none"
                    draggable={false}
                  />
                </div>
              )}
            </div>
          );
        })}

        {/* Centered Editorial Headline & Two Pill Buttons (visible at top, fades out on scroll) */}
        <div
          ref={contentRef}
          className="absolute inset-0 z-40 mx-auto max-w-5xl px-5 sm:px-8 text-center flex flex-col items-center justify-center pointer-events-auto"
        >
          <div data-hero-exclusion className="flex flex-col items-center">
          <h1
            className="font-sans font-light tracking-[-0.025em] leading-[1.04] text-white"
            style={{ fontSize: "clamp(48px, 7vw, 96px)" }}
          >
            <span className="block">
              <span
                ref={(el) => {
                  lineRefs.current[0] = el;
                }}
                className="hero-prehide-line block"
              >
                Fit for Purpose
              </span>
            </span>
            <span className="block">
              <span
                ref={(el) => {
                  lineRefs.current[1] = el;
                }}
                className="hero-prehide-line block"
              >
                Energy
              </span>
            </span>
          </h1>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              ref={(el) => {
                btnRefs.current[0] = el;
              }}
              href="/single-phase"
              className="hero-prehide-btn hx-pill-effect [--hx-pill-fill:#176BFF] rounded-full bg-white text-[#1a1a1a] hover:text-white px-7 py-3.5 text-xs font-mono uppercase tracking-[0.14em] transition-colors shadow-lg"
            >
              Explore Products
            </Link>
            <Link
              ref={(el) => {
                btnRefs.current[1] = el;
              }}
              href="#helox-range"
              className="hero-prehide-btn hx-pill-effect [--hx-pill-fill:#176BFF] rounded-full border border-white/80 text-white hover:border-[#176BFF] px-7 py-3.5 text-xs font-mono uppercase tracking-[0.14em] transition-colors backdrop-blur-sm"
            >
              Discover Helox
            </Link>
          </div>
          </div>
        </div>

        {/* Revealed Editorial Copy Below the Clustered Collage */}
        <div
          ref={introCopyRef}
          className="relative z-40 mx-auto w-full max-w-3xl px-5 sm:px-8 text-left opacity-0 pointer-events-none"
        >
          <h2
            className="font-sans font-light tracking-[-0.025em] leading-[1.08]"
            style={{
              fontSize: "clamp(32px, 4.4vw, 56px)",
              color: "var(--hero-ink)",
            }}
          >
            We develop{" "}
            <span style={{ color: "var(--hero-muted)" }}>
              sustainable energy solutions
            </span>
          </h2>
          <p
            className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed font-light"
            style={{ color: "var(--hero-body)" }}
          >
            Helox Power engineers, manufactures, and supports high-efficiency
            grid-tie solar inverters across India. By delivering fit-for-purpose
            power electronics, we ensure our clean energy systems match every
            residential, commercial, and industrial scale.
          </p>
        </div>
      </div>
    </section>
  );
}
