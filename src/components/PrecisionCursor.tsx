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

    const isTouchOnly =
      window.matchMedia("(pointer: coarse)").matches &&
      !window.matchMedia("(any-pointer: fine)").matches;
    if (isTouchOnly) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const viewBadge = viewBadgeRef.current;
    if (!dot || !ring || !viewBadge) return;

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;
    let hoveringInteractive = false;
    let hoveringView = false;
    let overTextInput = false;
    let rafId = 0;

    document.documentElement.classList.add("hx-custom-cursor");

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

    const handleMove = (clientX: number, clientY: number, targetEl: EventTarget | null) => {
      mouseX = clientX;
      mouseY = clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      const target = targetEl as HTMLElement | null;
      const isText = Boolean(target?.closest?.(TEXT_INPUT_SELECTOR));
      const isView = !isText && Boolean(target?.closest?.(VIEW_SELECTOR));
      const isInteractive = !isText && !isView && Boolean(target?.closest?.(INTERACTIVE_SELECTOR));

      overTextInput = isText;
      hoveringView = isView;
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        updateRingStyle();
      }
      updateVisibility();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      document.documentElement.classList.add("hx-custom-cursor");
      handleMove(e.clientX, e.clientY, e.target);
    };

    const onMouseMove = (e: MouseEvent) => {
      document.documentElement.classList.add("hx-custom-cursor");
      handleMove(e.clientX, e.clientY, e.target);
    };

    const onDocLeave = () => {
      visible = false;
      updateVisibility();
    };

    updateRingStyle();
    rafId = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onDocLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("hx-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onDocLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[2147483646] rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out"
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
        className="pointer-events-none fixed left-0 top-0 z-[2147483647] flex h-20 w-20 items-center justify-center rounded-full bg-[#176BFF] font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_14px_34px_-6px_rgba(23,107,255,0.65)] transition-[opacity,scale] duration-200 ease-out"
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
        className="pointer-events-none fixed left-0 top-0 z-[2147483647] h-[6px] w-[6px] rounded-full bg-[#007BFF] transition-opacity duration-150"
        style={{
          opacity: 0,
          willChange: "transform",
        }}
      />
    </>
  );
}
