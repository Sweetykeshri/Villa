// ============================================================
// Amenities.tsx – Amenity grid for one villa
// Props: villa (VillaData)
// ============================================================

import { VillaData } from "@/data/villa";

interface AmenitiesProps {
  villa: VillaData;
}

export default function Amenities({ villa }: AmenitiesProps) {
  const isEmerald = villa.info.accentColor === "emerald";

  return (
    <section
      id={`${villa.id}-amenities`}
      className={isEmerald ? "py-20 bg-emerald-50" : "py-20 bg-amber-50"}
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className={`text-3xl md:text-4xl font-extrabold mb-3 ${isEmerald ? "text-emerald-800" : "text-amber-800"}`}>
            ✨ Amenities
          </h3>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Everything you need for a perfect stay at {villa.info.name}.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {villa.amenities.map((amenity) => (
            <div
              key={amenity.label}
              className={`flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 border ${isEmerald ? "border-emerald-100" : "border-amber-100"}`}
            >
              <span className="text-3xl flex-shrink-0">{amenity.icon}</span>
              <p className="text-gray-700 font-medium leading-snug self-center">
                {amenity.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
