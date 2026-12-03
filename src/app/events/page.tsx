"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Images, X, ChevronLeft, ChevronRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagneticButton from "@/components/MagneticButton";
import { PAST_EVENTS, PastEvent } from "@/data/company";

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openGallery = (ev: PastEvent) => {
    setSelectedEvent(ev);
    setPhotoIndex(0);
  };

  return (
    <>
      <PageHeader
        eyebrow="EXHIBITIONS & INDUSTRY PRESENCE"
        title="Helox Power at"
        italicWord="renewable expos."
        breadcrumb="EVENTS"
        description="Meet our engineering and leadership teams at India's premier solar and renewable energy trade exhibitions."
      />

      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Upcoming Event Status */}
          <div className="p-8 sm:p-10 border border-[#E5E9F0] bg-[#EAF2FF]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#176BFF]">
                UPCOMING EVENTS
              </span>
              <h2 className="font-serif text-3xl text-[#080B12] mt-1">
                No upcoming exhibition scheduled at this time.
              </h2>
              <p className="text-sm text-[#7D8798] mt-1">
                Connect with our team directly for private product demonstrations in Gandhinagar.
              </p>
            </div>
            <MagneticButton href="/contact" variant="primary">
              SCHEDULE A DEMO <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          {/* Past Events Grid with Real Cover Photos & Photo Galleries */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D8798]">
                  ARCHIVE
                </span>
                <h2 className="font-serif text-4xl text-[#080B12] mt-1">Past Events</h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D8798]">
                CLICK ANY EVENT TO VIEW GALLERY
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PAST_EVENTS.map((ev, i) => (
                <button
                  key={ev.slug}
                  type="button"
                  onClick={() => openGallery(ev)}
                  className="group text-left border border-[#E5E9F0] bg-white hover:border-[#176BFF] transition-colors flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B12]">
                    <Image
                      src={ev.cover}
                      alt={ev.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#080B12]/80 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      {ev.category}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/90 text-[#080B12] font-mono text-[10px] uppercase tracking-[0.12em]">
                      <Images className="w-3 h-3 text-[#176BFF]" />
                      {ev.gallery.length} PHOTOS
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-start w-full">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                      <span>{ev.location}</span>
                      <span className="text-[#176BFF]">0{i + 1}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#080B12] mt-3 text-center group-hover:text-[#176BFF] transition-colors">
                      {ev.name}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Gallery Lightbox Modal */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedEvent.name} photo gallery`}
          className="fixed inset-0 z-50 bg-[#080B12]/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#176BFF]">
                {selectedEvent.category} • {selectedEvent.location}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl mt-0.5">
                {selectedEvent.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close gallery"
              className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-4 flex items-center justify-center max-h-[70vh]">
            <div className="relative w-full max-w-4xl h-full min-h-[300px]">
              <Image
                src={selectedEvent.gallery[photoIndex] ?? selectedEvent.cover}
                alt={`${selectedEvent.name} photo ${photoIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            {selectedEvent.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setPhotoIndex(
                      (prev) =>
                        (prev - 1 + selectedEvent.gallery.length) %
                        selectedEvent.gallery.length
                    )
                  }
                  className="absolute left-2 sm:left-6 h-11 w-11 rounded-full bg-[#080B12]/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#176BFF] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setPhotoIndex((prev) => (prev + 1) % selectedEvent.gallery.length)
                  }
                  className="absolute right-2 sm:right-6 h-11 w-11 rounded-full bg-[#080B12]/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#176BFF] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-2 overflow-x-auto pb-1 justify-start sm:justify-center no-scrollbar">
            {selectedEvent.gallery.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setPhotoIndex(idx)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden border transition-all ${
                  idx === photoIndex
                    ? "border-[#176BFF] opacity-100"
                    : "border-white/20 opacity-50 hover:opacity-80"
                }`}
              >
                <Image
                  src={src}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
