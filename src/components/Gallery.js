"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { galleryData as defaultGallery } from "@/data/gallery";

function CloseIcon({ className = "w-6 h-6 text-white" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function Gallery({
  items = defaultGallery,
  title = "Our Gallery",
  subtitle = "Discover our private suites, serene therapy rooms, and tranquil spa interiors.",
  className = "",
}) {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedItem(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className={`relative w-full bg-[#0d0806] text-[#f7f2ea] py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden select-none ${className}`}
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-[#8d735b]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-[#dfc5a6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal text-[#fcf9f4] leading-[1.1] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-[#c7b7a6] text-xs sm:text-sm md:text-base font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Image-only Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") setSelectedItem(item);
              }}
              aria-label={`Open gallery image ${item.id}`}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#160f0b] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          ))}
        </div>

      </div>

      {/* ==================== LIGHTBOX MODAL ==================== */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 animate-fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-5xl w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black border border-[#dfc5a6]/60 flex items-center justify-center text-white transition-all cursor-pointer shadow-lg"
              aria-label="Close Preview"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative w-full max-h-[82vh] aspect-[4/5] sm:aspect-[16/10] bg-black">
              <Image
                src={selectedItem.image}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-cover object-center"
              />
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
