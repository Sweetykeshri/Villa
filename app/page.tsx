// ============================================================
// app/page.tsx — Home page (villa listing)
// Shows all villas as clickable cards.
// New villas appear automatically when added to allVillas[].
// ============================================================

import Link       from "next/link";
import Navbar     from "@/components/Navbar";
import Footer     from "@/components/Footer";
import VillaCard  from "@/components/VillaCard";
import { allVillas } from "@/data/villa";

export const metadata = {
  title: "Rexon Properties – Private Pool Villas in Lonavala",
  description: "Browse and book luxury private pool villas in Lonavala – perfect for families, friends & celebrations.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* No currentVillaId → Navbar shows home mode (no section links) */}
      <Navbar />

      {/* ── Hero banner ── */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-amber-900 via-amber-700 to-yellow-500 text-white text-center px-4">
        <span className="text-4xl mb-4 block">♦️</span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          Rexon Properties
        </h1>
        <p className="text-lg md:text-xl text-amber-100 max-w-xl mx-auto mb-8">
          Luxury private pool villas in Lonavala — perfect for families, friends & celebrations.
        </p>
        <Link
          href="#villas"
          className="inline-block bg-white text-amber-700 font-bold px-8 py-3 rounded-full hover:bg-amber-50 transition-colors shadow-lg"
        >
          Explore Villas ↓
        </Link>
      </section>

      {/* ── Villa listing cards ── */}
      <section id="villas" className="flex-1 py-16 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 text-center mb-10">
            🏡 Our Villas
          </h2>

          {/* Grid — auto-populated from allVillas[] in data/villa.ts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allVillas.map((villa) => (
              <VillaCard key={villa.id} villa={villa} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
