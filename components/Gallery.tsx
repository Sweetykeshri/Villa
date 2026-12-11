"use client";

// ============================================================
// Gallery.tsx – Photo gallery with lightbox, for one villa
// Uses plain <img> (not next/image) so missing photos show a
// placeholder instead of crashing the Next.js image optimizer.
// ============================================================

import { useState } from "react";
import { VillaData, GalleryImage } from "@/data/villa";

interface GalleryProps {
  villa: VillaData;
}

function placeholderUrl(text: string, isEmerald: boolean) {
  const bg = isEmerald ? "059669" : "d97706";
  return `https://placehold.co/600x400/${bg}/ffffff?text=${encodeURIComponent(text)}`;
}

export default function Gallery({ villa }: GalleryProps) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const isEmerald = villa.info.accentColor === "emerald";

  return (
    <section id={`${villa.id}-gallery`} className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className={`text-3xl md:text-4xl font-extrabold mb-3 ${isEmerald ? "text-emerald-800" : "text-amber-800"}`}>
            📸 Gallery
          </h3>
          <p className="text-gray-500 text-lg">
            Take a look inside {villa.info.name}.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {villa.galleryImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelected(img)}
              className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-lg transition-shadow duration-200 bg-gray-200"
            >
              {/* Plain <img> — onError swaps to placeholder, never crashes optimizer */}
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = placeholderUrl(img.alt, isEmerald);
                }}
              />
              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <p className="text-white text-sm font-medium">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.src}
              alt={selected.alt}
              className="w-full object-contain max-h-[80vh]"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = placeholderUrl(selected.alt, isEmerald);
              }}
            />

            {/* Close button */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition-colors"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Caption */}
            <div className="bg-black/70 px-6 py-3">
              <p className="text-white font-medium text-sm">{selected.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
