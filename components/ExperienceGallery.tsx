"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ExperienceGalleryProps {
  images: string[];
}

export function ExperienceGallery({ images }: ExperienceGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, images.length]);

  function handleScroll() {
    const el = carouselRef.current;
    if (!el || el.children.length === 0) return;
    const firstChild = el.children[0] as HTMLElement;
    const itemWidth = firstChild.offsetWidth + 16;
    const idx = Math.round(el.scrollLeft / itemWidth);
    setActiveSlide(Math.max(0, Math.min(images.length - 1, idx)));
  }

  function scrollToSlide(index: number) {
    const el = carouselRef.current;
    if (!el || !el.children[index]) return;
    (el.children[index] as HTMLElement).scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveSlide(index);
  }

  return (
    <>
      {/* Desktop 3x4 Grid */}
      <div className="hidden md:grid md:grid-cols-3 md:gap-4">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Open image ${index + 1} of ${images.length}`}
            onClick={() => setLightboxIndex(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/15 transition-all duration-300 hover:ring-2 hover:ring-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {/* Mobile Swipe Carousel */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Open image ${index + 1} of ${images.length}`}
              onClick={() => setLightboxIndex(index)}
              className="aspect-[4/3] w-[85%] shrink-0 snap-center overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/15"
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        {/* Floating Pill Dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollToSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                activeSlide === index ? "w-5 bg-white" : "w-1.5 bg-white/35"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/[0.12] text-white transition-transform hover:bg-white/20 active:scale-[0.97]"
          >
            <X className="size-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
            }}
            className="absolute left-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white/[0.12] text-white transition-transform hover:bg-white/20 active:scale-[0.97]"
          >
            <ChevronLeft className="size-6" />
          </button>

          <div
            className="animate-modal-in relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl ring-1 ring-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightboxIndex]}
              alt={`Metro Private Cinema experience ${lightboxIndex + 1}`}
              className="max-h-[82vh] w-auto object-contain"
            />
            <div className="absolute right-4 bottom-3 rounded-full bg-black/65 px-3 py-1 text-label-md text-white">
              {lightboxIndex + 1} / {images.length}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % images.length);
            }}
            className="absolute right-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white/[0.12] text-white transition-transform hover:bg-white/20 active:scale-[0.97]"
          >
            <ChevronRight className="size-6" />
          </button>
        </div>
      )}
    </>
  );
}
