// ============================================================
// villa.ts – All data for BOTH villas
// Two villas: rexonVilla & hillsideVilla
// Components receive a VillaData prop — no component imports
// directly from this file at module scope anymore.
// ============================================================

// ------------------------------------------------------------------
// SHARED INTERFACES
// ------------------------------------------------------------------

export interface Amenity {
  icon: string;
  label: string;
}

export interface HouseRule {
  number: number;
  rule: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

export interface Pricing {
  weekday: string;
  weekend: string;
  securityDeposit: string;
  extraGuest: string;
  kitchen: string;
}

export interface Highlight {
  icon: string;
  text: string;
}

export interface VillaInfo {
  name: string;
  tagline: string;
  description: string;
  location: string;
  phone: string;
  email: string;
  whatsapp: string;  // no + prefix, e.g. "919876543210"
  mapLink: string;
  heroImage: string; // path inside /public/images/
  accentColor: "amber" | "emerald"; // used to theme each villa's section
}

// The full data bundle passed into every section component
export interface VillaData {
  id: string; // used as HTML id prefix, e.g. "rexon" | "hillside"
  info: VillaInfo;
  highlights: Highlight[];
  amenities: Amenity[];
  houseRules: HouseRule[];
  galleryImages: GalleryImage[];
  pricing: Pricing;
}

// ------------------------------------------------------------------
// VILLA 1 – REXON VILLA
// ------------------------------------------------------------------

export const rexonVilla: VillaData = {
  id: "rexon",

  info: {
    name: "Rexon Villa",
    tagline: "4BHK Private Pool Villa, Lonavala",
    description: "Perfect for Families | Friends | Celebrations",
    location: "Lonavala, Maharashtra, India",
    // ⚠️ REPLACE THESE with real values before going live:
    phone: "+91 98765 43210",           // shown on page & used for tel: links
    email: "bookings@rexonvilla.com",   // used for mailto: links
    whatsapp: "919876543210",           // NO + prefix, NO spaces — used for wa.me/XXXXXXXXXX
    mapLink: "https://maps.google.com", // paste your Google Maps share link here
    heroImage: "/images/hero.png",      // save your hero photo to public/images/hero.jpg
    accentColor: "amber",
  },

  highlights: [
    { icon: "🏊", text: "Private Pool" },
    { icon: "🛏️", text: "4 Bedrooms" },
    { icon: "👨‍👩‍👧", text: "Upto 15 Guests" },
    { icon: "🔥", text: "BBQ Grill" },
    { icon: "🎮", text: "Game Room" },
  ],

  amenities: [
    { icon: "🏠", label: "4BHK Fully Furnished Villa" },
    { icon: "❄️", label: "3 AC Bedrooms + 1 Non-AC Bedroom" },
    { icon: "🚿", label: "4 Attached Bathrooms with Geysers" },
    { icon: "🏊", label: "Private Swimming Pool (15×30 ft) + Baby Pool" },
    { icon: "📺", label: "Smart TV in Living Room" },
    { icon: "🎵", label: "Music System" },
    { icon: "🧊", label: "Refrigerator" },
    { icon: "🍳", label: "Kitchen (Usage Charges: ₹500 per day)" },
    { icon: "🛏️", label: "Extra Mattresses Available" },
    { icon: "🎮", label: "Game Room – Carrom, Chess, Playing Cards" },
    { icon: "💧", label: "Water Purifier & First Aid Kit" },
    { icon: "🔥", label: "Barbecue Grill Included" },
    { icon: "⚡", label: "4 Hours Electricity Backup" },
    { icon: "🚗", label: "1+1 Car Parking" },
  ],

  houseRules: [
    { number: 1,  rule: "Check-in: 1:00 PM | Check-out: 11:00 AM (Next Day)" },
    { number: 2,  rule: "Refundable Security Deposit: ₹5,000" },
    { number: 3,  rule: "Extra Guest Charges: ₹1,000 per person" },
    { number: 4,  rule: "Kitchen available at ₹500 per stay (for cooking)" },
    { number: 5,  rule: "Loud music or parties allowed only till 10 PM (as per local rules)" },
    { number: 6,  rule: "Smoking permitted only in outdoor areas" },
    { number: 7,  rule: "Guests are responsible for any damages during the stay" },
    { number: 8,  rule: "Govt. ID (Aadhar) mandatory for all guests" },
    { number: 9,  rule: "Dispose of garbage properly to maintain cleanliness" },
    { number: 10, rule: "Pets allowed on request (may involve extra charges)" },
  ],

  galleryImages: [
    { id: 1, src: "/images/Pool.png",        alt: "Private Swimming Pool" },
    { id: 2, src: "/images/living-room.png", alt: "Living Room" },
    { id: 3, src: "/images/bedroom1.png",    alt: "Master Bedroom" },
    { id: 4, src: "/images/bedroom2.png",    alt: "Bedroom 2" },
    { id: 5, src: "/images/kitchen.png",     alt: "Kitchen" },
    { id: 6, src: "/images/hero.png",        alt: "Villa Exterior" },
  ],

  pricing: {
    weekday: "₹8,000",
    weekend: "₹12,000",
    securityDeposit: "₹5,000",
    extraGuest: "₹1,000 / person",
    kitchen: "₹500 / stay",
  },
};

// ------------------------------------------------------------------
// VILLA 2 – HILLSIDE VILLA
// ------------------------------------------------------------------

export const hillsideVilla: VillaData = {
  id: "hillside",

  info: {
    name: "Hillside Villa",
    tagline: "Luxury 4BHK Mountain View Villa",
    description: "Escape to luxury amidst breathtaking mountain views 🌿✨",
    location: "Lonavala, Maharashtra, India",
    // ⚠️ REPLACE THESE with real values before going live:
    phone: "+91 98765 43210",            // shown on page & used for tel: links
    email: "bookings@hillsidevilla.com", // used for mailto: links
    whatsapp: "919876543210",            // NO + prefix, NO spaces — used for wa.me/XXXXXXXXXX
    mapLink: "https://maps.google.com",  // paste your Google Maps share link here
    heroImage: "/images/hillside-hero.png", // Hillside Villa hero photo
    accentColor: "emerald",
  },

  highlights: [
    { icon: "⛰️", text: "Mountain Views" },
    { icon: "🏊", text: "Private Pool" },
    { icon: "🛏️", text: "4 AC Bedrooms" },
    { icon: "🎮", text: "Game Room" },
    { icon: "🌅", text: "Cozy Gazebo" },
  ],

  amenities: [
    { icon: "🛏️", label: "4 Spacious AC Bedrooms (each with attached washroom)" },
    { icon: "🍳", label: "Fully Equipped Open Kitchen" },
    { icon: "🏊", label: "Private Swimming Pool (15×30 ft)" },
    { icon: "🏓", label: "Game Room – Table Tennis & Pool Table" },
    { icon: "🌅", label: "Cozy Gazebo for Relaxing" },
    { icon: "🎤", label: "Music System & Karaoke" },
    { icon: "🍽️", label: "Large Dining Table for Family Meals" },
    { icon: "🚗", label: "Ample Parking Space" },
    { icon: "🤝", label: "Caretaker Available for Assistance" },
    { icon: "🌄", label: "Scenic Mountain Views" },
  ],

  houseRules: [
    { number: 1, rule: "Check-In: 1:00 PM | Check-Out: 11:00 AM" },
    { number: 2, rule: "Refundable Security Deposit: ₹5,000 (Payable at check-in)" },
    { number: 3, rule: "Valid ID Proof Required (Aadhar, Passport, etc.)" },
    { number: 4, rule: "Pool and loud music not allowed after 10:00 PM (local regulations)" },
  ],

  galleryImages: [
    { id: 1, src: "/images/hillside-pool.png",    alt: "Mountain View Pool" },
    { id: 2, src: "/images/hillside-gazebo.png",  alt: "Cozy Gazebo" },
    { id: 3, src: "/images/hillside-bedroom.png", alt: "AC Bedroom" },
    { id: 4, src: "/images/hillside-games.png",   alt: "Game Room" },
    { id: 5, src: "/images/hillside-dining.png",  alt: "Dining Area" },
    { id: 6, src: "/images/hillside-view.png",    alt: "Mountain View" },
  ],

  pricing: {
    weekday: "₹10,000",
    weekend: "₹14,000",
    securityDeposit: "₹5,000",
    extraGuest: "₹1,000 / person",
    kitchen: "Included",
  },
};

// ------------------------------------------------------------------
// ALL VILLAS – single array consumed by Navbar, Footer, etc.
// ✅ To add a new villa in the future:
//    1. Define its data above as a new `export const myNewVilla: VillaData = { ... }`
//    2. Add it to this array: allVillas = [rexonVilla, hillsideVilla, myNewVilla]
//    3. Add its sections in app/page.tsx
//    That's it — Navbar dropdown and Footer will update automatically.
// ------------------------------------------------------------------
export const allVillas: VillaData[] = [rexonVilla, hillsideVilla];
