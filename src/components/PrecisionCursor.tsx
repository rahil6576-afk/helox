"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], select, summary, [data-cursor="interactive"]';
const VIEW_SELECTOR = '[data-cursor="view"]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

export default function PrecisionCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const viewBadgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const viewBadge = viewBadgeRef.current;
    if (!dot || !ring || !viewBadge) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hoveringInteractive = false;
    let hoveringView = false;
    let overTextInput = false;
    let rafId = 0;

    const updateVisibility = () => {
      const show = visible && !overTextInput;
      dot.style.opacity = show && !hoveringView ? "1" : "0";
      ring.style.opacity = show && !hoveringView ? "1" : "0";
      viewBadge.style.opacity = show && hoveringView ? "1" : "0";
      viewBadge.style.scale = show && hoveringView ? "1" : "0.75";
    };

    const updateRingStyle = () => {
      const size = hoveringInteractive ? 40 : 28;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      ring.style.backgroundColor = hoveringInteractive
        ? "rgba(0, 123, 255, 0.08)"
        : "rgba(0, 123, 255, 0.03)";
      ring.style.borderColor = hoveringInteractive
        ? "rgba(0, 140, 255, 0.78)"
        : "rgba(0, 123, 255, 0.5)";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      const transformValue = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = transformValue;
      viewBadge.style.transform = transformValue;
      rafId = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      const target = e.target as HTMLElement | null;
      const isText = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      const isView = !isText && Boolean(target?.closest(VIEW_SELECTOR));
      const isInteractive = !isText && !isView && Boolean(target?.closest(INTERACTIVE_SELECTOR));

      if (isText !== overTextInput) {
        overTextInput = isText;
      }
      if (isView !== hoveringView) {
        hoveringView = isView;
      }
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        updateRingStyle();
      }
      updateVisibility();
    };

    const onMouseLeave = () => {
      visible = false;
      updateVisibility();
    };

    const onMouseEnter = () => {
      visible = true;
      updateVisibility();
    };

    updateRingStyle();
    rafId = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{
          width: 28,
          height: 28,
          opacity: 0,
          borderWidth: "1.25px",
          borderColor: "rgba(0, 123, 255, 0.5)",
          backgroundColor: "rgba(0, 123, 255, 0.03)",
          willChange: "transform, width, height",
        }}
      />
      <div
        ref={viewBadgeRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-20 w-20 items-center justify-center rounded-full bg-[#176BFF] font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_14px_34px_-6px_rgba(23,107,255,0.65)] transition-[opacity,scale] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:flex"
        style={{
          opacity: 0,
          scale: "0.75",
          willChange: "transform, opacity, scale",
        }}
      >
        VIEW
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-[6px] w-[6px] rounded-full bg-[#007BFF] transition-opacity duration-150 [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{
          opacity: 0,
          willChange: "transform",
        }}
      />
    </>
  );
}
