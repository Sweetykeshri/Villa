"use client";

// ============================================================
// BookingCard.tsx – Pricing + booking inquiry form for one villa
// Props: villa (VillaData)
// On submit: opens WhatsApp with pre-filled booking message
// ============================================================

import { useState } from "react";
import { VillaData } from "@/data/villa";

interface BookingCardProps {
  villa: VillaData;
}

interface FormData {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "",
  message: "",
};

export default function BookingCard({ villa }: BookingCardProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const { info, pricing } = villa;
  const isEmerald = info.accentColor === "emerald";

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Hi! I'd like to book *${info.name}*.

👤 Name: ${form.name}
📞 Phone: ${form.phone}
📅 Check-in: ${form.checkIn}
📅 Check-out: ${form.checkOut}
👥 Guests: ${form.guests}
📝 Message: ${form.message || "—"}`;

    window.open(
      `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  // ── Accent helpers ──────────────────────────────────────────
  const headingColor   = isEmerald ? "text-emerald-800"   : "text-amber-800";
  const subHeading     = isEmerald ? "text-emerald-700"   : "text-amber-700";
  const borderColor    = isEmerald ? "border-emerald-100" : "border-amber-100";
  const bgSection      = isEmerald ? "bg-emerald-50"      : "bg-amber-50";
  const bgTimeBadge    = isEmerald ? "bg-emerald-50"      : "bg-amber-50";
  const callBtnBg      = isEmerald ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-800" : "bg-amber-100 hover:bg-amber-200 text-amber-800";
  const focusRing      = isEmerald ? "focus:ring-emerald-400" : "focus:ring-amber-400";

  return (
    <section id={`${villa.id}-booking`} className={`py-20 ${bgSection}`}>
      <div className="max-w-6xl mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className={`text-3xl md:text-4xl font-extrabold mb-3 ${headingColor}`}>
            🏷️ Book {info.name}
          </h3>
          <p className="text-gray-500 text-lg">
            Fill in your details and we&apos;ll confirm on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Pricing Card ── */}
          <div className={`bg-white rounded-3xl shadow-md p-8 border ${borderColor}`}>
            <h4 className={`text-xl font-bold mb-6 ${subHeading}`}>Pricing Overview</h4>

            <ul className="flex flex-col gap-4">
              <PriceRow label="Weekday Rate"      value={pricing.weekday}         icon="📅" isEmerald={isEmerald} />
              <PriceRow label="Weekend Rate"      value={pricing.weekend}         icon="🎉" isEmerald={isEmerald} />
              <PriceRow label="Security Deposit"  value={pricing.securityDeposit} icon="🔒" note="Fully refundable" isEmerald={isEmerald} />
              <PriceRow label="Extra Guest"       value={pricing.extraGuest}      icon="👤" isEmerald={isEmerald} />
              <PriceRow label="Kitchen Usage"     value={pricing.kitchen}         icon="🍳" isEmerald={isEmerald} />
            </ul>

            <div className={`mt-8 pt-6 border-t ${borderColor} grid grid-cols-2 gap-4 text-center`}>
              <div className={`${bgTimeBadge} rounded-2xl p-4`}>
                <p className="text-xs text-gray-400 mb-1">Check-in</p>
                <p className={`text-lg font-bold ${subHeading}`}>1:00 PM</p>
              </div>
              <div className={`${bgTimeBadge} rounded-2xl p-4`}>
                <p className="text-xs text-gray-400 mb-1">Check-out</p>
                <p className={`text-lg font-bold ${subHeading}`}>11:00 AM</p>
              </div>
            </div>

            <a
              href={`tel:${info.phone}`}
              className={`mt-6 flex items-center justify-center gap-2 w-full font-semibold py-3 rounded-full transition-colors ${callBtnBg}`}
            >
              📞 Call Us: {info.phone}
            </a>
          </div>

          {/* ── Inquiry Form ── */}
          <form
            onSubmit={handleSubmit}
            className={`bg-white rounded-3xl shadow-md p-8 border ${borderColor} flex flex-col gap-5`}
          >
            <h4 className={`text-xl font-bold ${subHeading}`}>Send an Inquiry</h4>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Full Name *</label>
              <input
                type="text" name="name" required value={form.name} onChange={handleChange}
                placeholder="Your name"
                className={`w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 ${focusRing} transition`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number *</label>
              <input
                type="tel" name="phone" required value={form.phone} onChange={handleChange}
                placeholder="+91 98765 43210"
                className={`w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 ${focusRing} transition`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Check-in *</label>
                <input
                  type="date" name="checkIn" required value={form.checkIn} onChange={handleChange}
                  className={`w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 ${focusRing} transition`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Check-out *</label>
                <input
                  type="date" name="checkOut" required value={form.checkOut} onChange={handleChange}
                  className={`w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 ${focusRing} transition`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Number of Guests *</label>
              <input
                type="number" name="guests" required min={1} max={25} value={form.guests} onChange={handleChange}
                placeholder="e.g. 10"
                className={`w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 ${focusRing} transition`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Message (Optional)</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} rows={3}
                placeholder="Any special requests or questions?"
                className={`w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 ${focusRing} transition resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-full text-lg flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <span>💬</span> Book via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ── Helper: single pricing row ───────────────────────────────
function PriceRow({
  label, value, icon, note, isEmerald,
}: {
  label: string;
  value: string;
  icon: string;
  note?: string;
  isEmerald: boolean;
}) {
  return (
    <li className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <p className="font-medium text-gray-700">{label}</p>
          {note && <p className="text-xs text-gray-400">{note}</p>}
        </div>
      </div>
      <span className={`font-bold ${isEmerald ? "text-emerald-700" : "text-amber-700"}`}>{value}</span>
    </li>
  );
}
