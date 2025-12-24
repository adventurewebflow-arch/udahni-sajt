"use client";

import Image from "next/image";
import { useRef } from "react";

const galleryImages = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  src: "/hero.jpg",
  alt: `Galerija ${i + 1}`,
}));

export default function GallerySection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400; // Scroll by 400px
      const scrollDirection = direction === "left" ? -scrollAmount : scrollAmount;
      scrollContainerRef.current.scrollBy({
        left: scrollDirection,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-slate-900/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Galerija
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Pogledajte naše najljepše trenutke iz prirode
          </p>
        </div>

        {/* Desktop Arrow Buttons Container */}
        <div className="relative">
          {/* Left Arrow Button (Desktop only) */}
          <button
            onClick={() => scroll("left")}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 items-center justify-center w-12 h-12 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 text-white hover:bg-slate-700 hover:border-slate-600 transition-all duration-200 shadow-lg"
            aria-label="Scroll left"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] snap-start"
              >
                <div className="relative h-64 sm:h-72 lg:h-80 rounded-xl overflow-hidden border border-slate-700/50 shadow-lg bg-slate-800/50 backdrop-blur-sm">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button (Desktop only) */}
          <button
            onClick={() => scroll("right")}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 items-center justify-center w-12 h-12 rounded-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 text-white hover:bg-slate-700 hover:border-slate-600 transition-all duration-200 shadow-lg"
            aria-label="Scroll right"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

