"use client";

// ============================================================
// Navbar.tsx — Shared navbar, works on home page AND villa pages
//
// Props:
//   currentVillaId?: string  — set on villa pages (/villas/[id])
//                              undefined on the home page (/)
//
// HOW TO ADD A NEW VILLA:
//   • Add it to allVillas[] in data/villa.ts
//   • The "Villas" dropdown updates automatically — nothing here changes
// ============================================================

import { useState, useRef, useEffect } from "react";
import Link           from "next/link";
import { usePathname } from "next/navigation";
import { allVillas, VillaData } from "@/data/villa";
import { smoothScrollTo } from "@/lib/scroll";

interface NavbarProps {
  currentVillaId?: string; // passed by villa pages, undefined on home
}

// Section links shown on villa pages (smooth-scroll within the page)
const sectionLinks = [
  { label: "Overview",  anchor: "hero" },
  { label: "Amenities", anchor: "amenities" },
  { label: "Gallery",   anchor: "gallery" },
  { label: "Rules",     anchor: "rules" },
  { label: "Booking",   anchor: "booking" },
];

function accentBg(villa: VillaData)   { return villa.info.accentColor === "emerald" ? "bg-emerald-500"   : "bg-amber-500"; }
function accentText(villa: VillaData) { return villa.info.accentColor === "emerald" ? "text-emerald-600" : "text-amber-600"; }

export default function Navbar({ currentVillaId }: NavbarProps) {
  const pathname     = usePathname();
  const isHome       = pathname === "/";
  const currentVilla = allVillas.find((v) => v.id === currentVillaId) ?? null;

  const [menuOpen,   setMenuOpen]   = useState(false);
  const [villasOpen, setVillasOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close villas dropdown on outside click
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setVillasOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function closeAll() {
    setMenuOpen(false);
    setVillasOpen(false);
  }

  // On a villa page, smooth-scroll to a section anchor
  function scrollToSection(anchor: string) {
    if (!currentVilla) return;
    smoothScrollTo(`${currentVilla.id}-${anchor}`);
    closeAll();
  }

  const bookBg = currentVilla ? accentBg(currentVilla) : "bg-amber-500";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        {/* ── Logo → always goes home ── */}
        <Link
          href="/"
          onClick={closeAll}
          className="flex items-center gap-2 flex-shrink-0"
          aria-label="Go to home"
        >
          <span className="text-xl">♦️</span>
          <span className="font-extrabold text-base text-amber-700 tracking-wide leading-tight hidden sm:block">
            Rexon Properties
          </span>
        </Link>

        {/* ══════════════════════════════
            DESKTOP NAV
        ══════════════════════════════ */}
        <div className="hidden md:flex items-center gap-5">

          {/* ── VILLAS DROPDOWN ── */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setVillasOpen((o) => !o)}
              className={`flex items-center gap-1.5 font-semibold text-sm px-4 py-2 rounded-full border-2 transition-all duration-200 ${
                villasOpen
                  ? "bg-amber-500 text-white border-transparent"
                  : "text-gray-600 border-gray-200 hover:border-amber-400 hover:text-amber-600"
              }`}
              aria-haspopup="true"
              aria-expanded={villasOpen}
            >
              🏡 Villas
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${villasOpen ? "rotate-180" : ""}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown panel — auto-generated from allVillas[] */}
            {villasOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-4 pt-3 pb-2">
                  Our Properties
                </p>

                {allVillas.map((villa) => {
                  const isActive = villa.id === currentVillaId;
                  return (
                    <Link
                      key={villa.id}
                      href={`/villas/${villa.id}`}
                      onClick={closeAll}
                      className={`flex items-start gap-3 px-4 py-3 transition-colors hover:bg-gray-50 ${isActive ? "bg-gray-50" : ""}`}
                    >
                      <span className={`mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0 ${accentBg(villa)}`} />
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-sm ${isActive ? accentText(villa) : "text-gray-800"}`}>
                          {villa.info.name}
                        </p>
                        <p className="text-xs text-gray-400 leading-snug mt-0.5 truncate">
                          {villa.info.tagline}
                        </p>
                      </div>
                      {isActive && (
                        <svg className={`w-4 h-4 flex-shrink-0 self-center ${accentText(villa)}`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </Link>
                  );
                })}

                <div className="border-t border-gray-100 px-4 py-2.5">
                  <Link
                    href="/"
                    onClick={closeAll}
                    className="text-xs text-amber-600 hover:text-amber-700 font-medium"
                  >
                    ← View all villas
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* ── Section links (only on villa pages) ── */}
          {currentVilla && (
            <ul className="flex items-center gap-4">
              {sectionLinks.map((link) => (
                <li key={link.anchor}>
                  <button
                    onClick={() => scrollToSection(link.anchor)}
                    className={`text-gray-500 font-medium text-sm transition-colors hover:${accentText(currentVilla)}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* ── Book Now (links to villa page #booking) ── */}
          {currentVilla ? (
            <button
              onClick={() => scrollToSection("booking")}
              className={`font-semibold px-5 py-2 rounded-full text-sm text-white transition-colors ${bookBg} hover:opacity-90`}
            >
              Book Now
            </button>
          ) : (
            <Link
              href="/#villas"
              className="font-semibold px-5 py-2 rounded-full text-sm text-white bg-amber-500 hover:bg-amber-600 transition-colors"
            >
              Book Now
            </Link>
          )}
        </div>

        {/* ══════════════════════════════
            MOBILE HAMBURGER
        ══════════════════════════════ */}
        <button
          className="md:hidden p-2 rounded-md text-gray-600 hover:text-amber-600"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ══════════════════════════════
          MOBILE DROPDOWN
      ══════════════════════════════ */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-5">

          {/* Villas */}
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mt-4 mb-2">
            🏡 Villas
          </p>
          <div className="flex flex-col gap-2 mb-4">
            {allVillas.map((villa) => {
              const isActive = villa.id === currentVillaId;
              return (
                <Link
                  key={villa.id}
                  href={`/villas/${villa.id}`}
                  onClick={closeAll}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive ? `${accentBg(villa)} text-white` : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isActive ? "bg-white" : accentBg(villa)}`} />
                  <div>
                    <p className="font-semibold text-sm">{villa.info.name}</p>
                    <p className={`text-xs mt-0.5 ${isActive ? "text-white/80" : "text-gray-400"}`}>
                      {villa.info.tagline}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Section links — only on villa pages */}
          {currentVilla && (
            <>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                Sections
              </p>
              <ul className="flex flex-col gap-1 mb-4">
                {sectionLinks.map((link) => (
                  <li key={link.anchor}>
                    <button
                      onClick={() => scrollToSection(link.anchor)}
                      className="w-full text-left text-gray-700 font-medium py-2 px-1 hover:text-amber-600 transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => scrollToSection("booking")}
                className={`w-full font-bold py-3 rounded-full text-white ${bookBg} hover:opacity-90 transition-opacity`}
              >
                Book Now — {currentVilla.info.name}
              </button>
            </>
          )}

          {!currentVilla && (
            <Link
              href="/"
              onClick={closeAll}
              className="block w-full text-center font-bold py-3 rounded-full text-white bg-amber-500 hover:bg-amber-600 mt-2"
            >
              View All Villas
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
