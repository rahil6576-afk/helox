"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, ImagePlus, Trash2, Upload, X } from "lucide-react";
import { PROJECT_NODES } from "@/data/projects";

interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: string;
  src: string;
  isCustom?: boolean;
}

const STORAGE_KEY = "helox_custom_project_images_v1";

const DEFAULT_GALLERY: GalleryItem[] = PROJECT_NODES.map((node) => ({
  id: node.id,
  title: node.title,
  location: `${node.location}, ${node.state}`,
  category: node.category,
  src: node.image,
}));

export default function ProjectGallerySection() {
  const [customImages, setCustomImages] = useState<GalleryItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allImages = [...customImages, ...DEFAULT_GALLERY];

  const persistImages = (items: GalleryItem[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      setUploadError("Browser storage limit reached; new images will remain for this session.");
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % allImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + allImages.length) % allImages.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, allImages.length]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);

    const imageFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      setUploadError("Please select valid image files (JPG, PNG, WEBP).");
      return;
    }

    const loaded = await Promise.all(
      imageFiles.map(
        (file, idx) =>
          new Promise<GalleryItem>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
              resolve({
                id: `custom-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
                title: cleanName || "Uploaded Site Installation",
                location: "Uploaded Project Photo",
                category: "Site Upload",
                src: String(reader.result || ""),
                isCustom: true,
              });
            };
            reader.readAsDataURL(file);
          })
      )
    );

    const validLoaded = loaded.filter((item) => item.src);
    setCustomImages((prev) => {
      const next = [...validLoaded, ...prev];
      persistImages(next);
      return next;
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeCustomImage = (id: string) => {
    setCustomImages((prev) => {
      const next = prev.filter((item) => item.id !== id);
      persistImages(next);
      return next;
    });
    setLightboxIndex(null);
  };

  const activeImage = lightboxIndex !== null ? allImages[lightboxIndex] : null;

  return (
    <section className="bg-white text-[#080B12] py-16 sm:py-20 lg:py-24 border-t border-[#E5E9F0]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Header + Multi-Image Upload Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#176BFF]">
              INSTALLATION GALLERY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#080B12]">
              Project Photographs &amp; Site Uploads
            </h2>
            <p className="text-sm sm:text-base text-[#7D8798]">
              Click any installation photo to inspect it full-screen, or upload multiple site
              images directly to the project gallery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="hx-pill-effect [--hx-pill-fill:#080B12] inline-flex items-center gap-2 rounded-full bg-[#176BFF] text-white px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors shadow-[0_10px_30px_-10px_rgba(23,107,255,0.5)] cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              Upload Multiple Images
            </button>
          </div>
        </div>

        {/* Drag & Drop Multi-Upload Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors cursor-pointer ${
            isDragging
              ? "border-[#176BFF] bg-[#EAF2FF]/70"
              : "border-[#E5E9F0] bg-[#F8FAFC] hover:border-[#176BFF]/60"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 rounded-full bg-[#EAF2FF] text-[#176BFF] flex items-center justify-center shrink-0">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans text-sm font-semibold text-[#080B12]">
                Drag and drop multiple project photos here, or click to browse
              </p>
              <p className="text-xs text-[#7D8798] mt-0.5">
                Supports batch selection of JPG, PNG, and WEBP site installation images.
              </p>
            </div>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#176BFF] shrink-0">
            {allImages.length} {allImages.length === 1 ? "PHOTO" : "PHOTOS"}
          </span>
        </div>

        {uploadError && (
          <p className="font-mono text-xs text-[#D93829]">{uploadError}</p>
        )}

        {/* Clickable Project Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allImages.map((item, idx) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-[#E5E9F0] bg-white shadow-[0_12px_30px_-18px_rgba(8,11,18,0.12)] hover:border-[#176BFF] transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#080B12] text-left cursor-pointer"
                aria-label={`View ${item.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#080B12]/0 group-hover:bg-[#080B12]/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-white/95 text-[#080B12] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] shadow-md">
                    <Expand className="w-3.5 h-3.5 text-[#176BFF]" />
                    View Image
                  </span>
                </div>
              </button>

              <div className="p-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#176BFF] block">
                    {item.category}
                  </span>
                  <h3 className="font-sans text-sm font-semibold text-[#080B12] truncate mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#7D8798] truncate">{item.location}</p>
                </div>

                {item.isCustom && (
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => removeCustomImage(item.id)}
                    className="h-8 w-8 rounded-full border border-[#E5E9F0] text-[#7D8798] hover:border-[#D93829] hover:text-[#D93829] flex items-center justify-center transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Image Lightbox */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[110] bg-[#080B12]/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 text-white"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA] block">
                {activeImage.category} • {lightboxIndex !== null ? lightboxIndex + 1 : 1} /{" "}
                {allImages.length}
              </span>
              <h3 className="font-sans text-lg sm:text-xl font-semibold">
                {activeImage.title}
              </h3>
            </div>

            <button
              type="button"
              aria-label="Close image viewer"
              onClick={() => setLightboxIndex(null)}
              className="h-10 w-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
          >
            {allImages.length > 1 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + allImages.length) % allImages.length
                  )
                }
                className="absolute left-2 sm:left-4 z-10 h-11 w-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage.src}
              alt={activeImage.title}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            {allImages.length > 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % allImages.length
                  )
                }
                className="absolute right-2 sm:right-4 z-10 h-11 w-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#080B12] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="text-center font-mono text-xs text-[#94A3B8]"
          >
            {activeImage.location}
          </div>
        </div>
      )}
    </section>
  );
}
