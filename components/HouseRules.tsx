// ============================================================
// HouseRules.tsx – Rules list for one villa
// Props: villa (VillaData)
// ============================================================

import { VillaData } from "@/data/villa";

interface HouseRulesProps {
  villa: VillaData;
}

export default function HouseRules({ villa }: HouseRulesProps) {
  const isEmerald = villa.info.accentColor === "emerald";

  return (
    <section id={`${villa.id}-rules`} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className={`text-3xl md:text-4xl font-extrabold mb-3 ${isEmerald ? "text-emerald-800" : "text-amber-800"}`}>
            📜 House Rules
          </h3>
          <p className="text-gray-500 text-lg">
            Please read these before booking {villa.info.name}.
          </p>
        </div>

        {/* Rules */}
        <div className="flex flex-col gap-4">
          {villa.houseRules.map((item) => (
            <div
              key={item.number}
              className={`flex items-start gap-4 rounded-2xl px-6 py-4 border ${isEmerald ? "bg-emerald-50 border-emerald-100" : "bg-amber-50 border-amber-100"}`}
            >
              <span className={`flex-shrink-0 w-9 h-9 rounded-full text-white font-bold text-sm flex items-center justify-center ${isEmerald ? "bg-emerald-500" : "bg-amber-500"}`}>
                {item.number}
              </span>
              <p className="text-gray-700 font-medium self-center leading-relaxed">
                {item.rule}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-gray-400">
          By confirming your booking you agree to follow all the above rules.
        </p>
      </div>
    </section>
  );
}
