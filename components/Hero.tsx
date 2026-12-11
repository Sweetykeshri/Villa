"use client";

// ============================================================
// Hero.tsx – Full-screen hero section for one villa
// Uses plain <img> for background so missing photos gracefully
// fall through to the CSS gradient fallback.
// All scroll calls use shared lib/scroll.ts utility.
// ============================================================

import { useState } from "react";
import { VillaData } from "@/data/villa";
import { smoothScrollTo } from "@/lib/scroll";

interface HeroProps {
  villa: VillaData;
}

export default function Hero({ villa }: HeroProps) {
  const { info, highlights } = villa;
  const isEmerald = info.accentColor === "emerald";

  // Track whether the hero image loaded successfully
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id={`${villa.id}-hero`}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Gradient fallback background (always visible under image) ── */}
      <div
        className={`absolute inset-0 ${
          isEmerald
            ? "bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-500"
            : "bg-gradient-to-br from-amber-900 via-amber-700 to-yellow-500"
        }`}
      />

      {/* ── Hero photo (plain <img>, hides itself on 404) ── */}
      {!imgFailed && (
        <img
          src={info.heroImage}
          alt={`${info.name} – ${info.tagline}`}
          className="absolute inset-0 w-full h-full object-cover object-center"
          onError={() => setImgFailed(true)}
        />
      )}

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* ── Page content ── */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">

        {/* Location badge */}
        <span className="inline-block bg-white/10 border border-white/40 text-white/90 text-sm font-semibold px-4 py-1 rounded-full mb-6 backdrop-blur-sm">
          📍 {info.location}
        </span>

        {/* Villa name */}
        <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
          {info.name}
        </h2>

        {/* Tagline */}
        <p className={`text-xl md:text-2xl font-medium mb-3 drop-shadow ${isEmerald ? "text-emerald-200" : "text-amber-200"}`}>
          {info.tagline}
        </p>

        {/* Description */}
        <p className="text-base md:text-lg text-white/80 mb-8">
          {info.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">

          {/* Book Your Stay → scrolls to booking section */}
          <button
            onClick={() => smoothScrollTo(`${villa.id}-booking`)}
            className={`font-bold px-8 py-3 rounded-full text-lg shadow-lg transition-colors duration-200 text-white cursor-pointer ${
              isEmerald
                ? "bg-emerald-500 hover:bg-emerald-400"
                : "bg-amber-500 hover:bg-amber-400"
            }`}
          >
            Book Your Stay
          </button>

          {/* WhatsApp → opens wa.me in new tab */}
          <a
            href={`https://wa.me/${info.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-3 rounded-full text-lg shadow-lg transition-colors duration-200 flex items-center gap-2"
          >
            <span>💬</span> WhatsApp Us
          </a>
        </div>

        {/* Highlight badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {highlights.map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium"
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-down arrow → scrolls to amenities */}
      <button
        onClick={() => smoothScrollTo(`${villa.id}-amenities`)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white/90 animate-bounce transition-colors cursor-pointer"
        aria-label="Scroll down to amenities"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </section>
  );
}
