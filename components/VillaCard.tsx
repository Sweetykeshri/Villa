"use client";

// ============================================================
// VillaCard.tsx — Card shown on the home listing page for one villa
// Client Component because it handles img onError fallback
// ============================================================

import Link      from "next/link";
import { VillaData } from "@/data/villa";

interface VillaCardProps {
  villa: VillaData;
}

export default function VillaCard({ villa }: VillaCardProps) {
  const isEmerald  = villa.info.accentColor === "emerald";
  const gradient   = isEmerald ? "from-emerald-900 via-emerald-700 to-teal-500"   : "from-amber-900 via-amber-700 to-yellow-500";
  const btnClass   = isEmerald ? "bg-emerald-500 hover:bg-emerald-600"             : "bg-amber-500 hover:bg-amber-600";
  const badgeClass = isEmerald ? "bg-emerald-100 text-emerald-700"                 : "bg-amber-100 text-amber-700";
  const priceText  = isEmerald ? "text-emerald-700"                                : "text-amber-700";

  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">

      {/* Card hero image */}
      <div className={`relative h-56 bg-gradient-to-br ${gradient} overflow-hidden`}>
        <img
          src={villa.info.heroImage}
          alt={villa.info.name}
          className="w-full h-full object-cover"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
        {/* Name overlay */}
        <div className="absolute inset-0 bg-black/30 flex items-end p-5">
          <div>
            <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">
              📍 {villa.info.location}
            </p>
            <h3 className="text-white text-2xl font-extrabold drop-shadow">
              {villa.info.name}
            </h3>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-gray-500 text-sm mb-4">{villa.info.description}</p>

        {/* Highlight badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          {villa.highlights.map((h) => (
            <span
              key={h.text}
              className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${badgeClass}`}
            >
              {h.icon} {h.text}
            </span>
          ))}
        </div>

        {/* Pricing quick view */}
        <div className="flex gap-4 mb-6 mt-auto">
          <div className="flex-1 bg-gray-50 rounded-2xl p-3 text-center">
            <p className="text-xs text-gray-400 mb-0.5">Weekday</p>
            <p className={`font-bold text-sm ${priceText}`}>{villa.pricing.weekday}</p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-2xl p-3 text-center">
            <p className="text-xs text-gray-400 mb-0.5">Weekend</p>
            <p className={`font-bold text-sm ${priceText}`}>{villa.pricing.weekend}</p>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex gap-3">
          <Link
            href={`/villas/${villa.id}`}
            className={`flex-1 text-center font-bold py-3 rounded-full text-white transition-colors ${btnClass}`}
          >
            View Villa →
          </Link>
          <Link
            href={`/villas/${villa.id}#booking`}
            className="flex-1 text-center font-semibold py-3 rounded-full bg-green-500 hover:bg-green-600 text-white transition-colors flex items-center justify-center gap-1"
          >
            💬 Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
