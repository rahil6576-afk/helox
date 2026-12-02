"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export default function WhatsAppFloater() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const active = dragRef.current;
      if (!active) return;
      const dx = e.clientX - active.startX;
      const dy = e.clientY - active.startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        active.moved = true;
      }
      setOffset({
        x: active.originX + dx,
        y: active.originY + dy,
      });
    };

    const onPointerUp = () => {
      const active = dragRef.current;
      if (!active) return;
      if (active.moved) {
        suppressClickRef.current = true;
        setTimeout(() => {
          suppressClickRef.current = false;
        }, 80);
      }
      dragRef.current = null;
      setIsDragging(false);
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

  const onPointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
      moved: false,
    };
    setIsDragging(true);
  };

  return (
    <a
      href={COMPANY.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Helox Power on WhatsApp (drag to move)"
      onPointerDown={onPointerDown}
      onClick={(e) => {
        if (suppressClickRef.current) e.preventDefault();
      }}
      draggable={false}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: isDragging ? "none" : "transform 200ms ease-out",
      }}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-[0_12px_30px_-6px_rgba(37,211,102,0.65)] cursor-grab active:cursor-grabbing touch-none select-none hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="w-6 h-6 fill-white/15 pointer-events-none" />
    </a>
  );
}
