"use client";

// ============================================================
// Footer.tsx — Shared footer used on every page
// Villa "Book" buttons link to /villas/[id]#booking (page navigation)
// tel:, mailto:, wa.me, Maps links open correctly
// ============================================================

import Link              from "next/link";
import { useEffect, useState } from "react";
import { allVillas }     from "@/data/villa";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-14">

        {/* ── Branding ── */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="text-2xl">♦️</span>
            <h3 className="text-2xl font-extrabold text-white">Rexon Properties</h3>
          </Link>
          <p className="text-gray-400 text-sm">
            Private Pool Villas in Lonavala — Perfect for Families, Friends & Celebrations
          </p>
        </div>

        {/* ── Villa columns — auto-generated from allVillas[] ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          {allVillas.map((villa) => {
            const isEmerald = villa.info.accentColor === "emerald";
            const accent    = isEmerald ? "text-emerald-400" : "text-amber-400";
            const border    = isEmerald ? "border-emerald-700" : "border-amber-700";
            const bookBg    = isEmerald ? "bg-emerald-600 hover:bg-emerald-500" : "bg-amber-600 hover:bg-amber-500";

            return (
              <div key={villa.id} className={`border-l-4 pl-6 ${border}`}>
                <Link href={`/villas/${villa.id}`}>
                  <h4 className={`font-bold text-lg mb-1 hover:underline ${accent}`}>
                    {villa.info.name}
                  </h4>
                </Link>
                <p className="text-sm text-gray-400 mb-5">{villa.info.tagline}</p>

                <ul className="flex flex-col gap-3 text-sm">
                  <li>
                    <a href={`tel:${villa.info.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                      📞 {villa.info.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${villa.info.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                      ✉️ {villa.info.email}
                    </a>
                  </li>
                  <li>
                    <a href={`https://wa.me/${villa.info.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                      💬 Chat on WhatsApp
                    </a>
                  </li>
                  <li>
                    <a href={villa.info.mapLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                      🗺️ View on Google Maps
                    </a>
                  </li>
                  <li className="pt-2 flex gap-2">
                    <Link
                      href={`/villas/${villa.id}`}
                      className="inline-flex items-center gap-1 font-semibold px-4 py-2 rounded-full text-white text-sm bg-gray-700 hover:bg-gray-600 transition-colors"
                    >
                      View Villa
                    </Link>
                    <Link
                      href={`/villas/${villa.id}#booking`}
                      className={`inline-flex items-center gap-1 font-semibold px-4 py-2 rounded-full text-white text-sm transition-colors ${bookBg}`}
                    >
                      Book Now →
                    </Link>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-xs">
          © {year ?? "2026"} Rexon Properties, Lonavala. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
