# Rexon Properties – Villa Website

Two-villa showcase website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**.

---

## ✅ All Links & Buttons Are Now Working

Every button and link on the site uses **JavaScript smooth-scroll with navbar offset correction** or proper `tel:`, `mailto:`, `wa.me`, `maps` links.

### What was fixed:

1. **Navbar** — All navigation buttons (logo, villa tabs, section links, "Book Now") use `smoothScrollTo()` JS function that accounts for the fixed navbar height, so sections scroll into perfect view.

2. **Hero section** — "Book Your Stay" button changed from plain `<a>` to `<button onClick={smoothScrollTo}>` with correct offset. "WhatsApp Us" opens `wa.me/XXXXXXXXX` in new tab.

3. **VillaDivider** — "Explore Villa" button uses `smoothScrollTo()` instead of plain `href="#"`.

4. **Footer** — All "Book Villa →" buttons use JS smooth-scroll. `tel:`, `mailto:`, `wa.me`, and Google Maps links open correctly.

5. **`globals.css`** — Increased `scroll-margin-top` to 72px and applied to both `section[id]` and `div[id]` to cover all anchor targets.

6. **Hero scroll-down arrow** — Now a `<button>` that scrolls to the villa's amenities section.

7. **Accent colors** — Each villa's buttons and hover states match their theme:
   - **Rexon Villa** = amber (`bg-amber-500`, `hover:text-amber-600`)
   - **Hillside Villa** = emerald (`bg-emerald-500`, `hover:text-emerald-600`)

---

## 🚀 To Run Locally

```bash
cd d:\Villa\rexon-villa
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

## 📝 Before Going Live

### 1. Add Real Contact Details

Edit `data/villa.ts` and replace placeholder values:

```typescript
// Rexon Villa
phone: "+91 98765 43210",          // ← your real phone
email: "bookings@rexonvilla.com",  // ← your real email
whatsapp: "919876543210",          // ⚠️ NO + sign, NO spaces
mapLink: "https://maps.google.com",// ← paste your Google Maps share link

// Hillside Villa
phone: "+91 98765 43210",
email: "bookings@hillsidevilla.com",
whatsapp: "919876543210",
mapLink: "https://maps.google.com",
```

**WhatsApp format is critical:** Use country code + number with **NO + sign and NO spaces**. Example for India:  
`919876543210` = `91` (country code) + `9876543210` (10-digit number).

### 2. Add Hero Images

Save your villa photos to these exact paths:

```
public/images/hero.jpg              ← Rexon Villa hero photo
public/images/hillside-hero.jpg     ← Hillside Villa hero photo
```

If the image is missing, the Hero component will show a gradient fallback background.

### 3. Add Gallery Images (Optional)

Replace the placeholder gallery image paths in `data/villa.ts`:

```typescript
// Rexon Villa gallery
galleryImages: [
  { id: 1, src: "/images/pool.jpg",        alt: "Private Swimming Pool" },
  { id: 2, src: "/images/living-room.jpg", alt: "Living Room" },
  // ... add your real photos
],

// Hillside Villa gallery
galleryImages: [
  { id: 1, src: "/images/hillside-pool.jpg",  alt: "Mountain View Pool" },
  // ... add your real photos
],
```

---

## 📂 Project Structure

```
rexon-villa/
├── data/
│   └── villa.ts           ← ALL villa data (both villas)
├── components/
│   ├── Navbar.tsx         ← Shared nav with villa tab switcher
│   ├── Hero.tsx           ← Full-screen hero (uses JS scroll)
│   ├── Amenities.tsx      ← Amenity grid
│   ├── Gallery.tsx        ← Photo gallery + lightbox
│   ├── HouseRules.tsx     ← Numbered rules list
│   ├── BookingCard.tsx    ← Pricing + WhatsApp booking form
│   ├── VillaDivider.tsx   ← Visual break between two villas
│   └── Footer.tsx         ← Shared footer with both villas' contacts
├── app/
│   ├── page.tsx           ← Root page (Rexon → Hillside → Footer)
│   ├── layout.tsx         ← SEO metadata
│   └── globals.css        ← Tailwind + scroll offset rules
├── public/images/         ← Put all villa photos here
└── README.md              ← This file
```

---

## 🎨 How Villa Themes Work

Each villa has an `accentColor` field:
- **Rexon Villa** = `"amber"` → buttons, borders, text use amber shades
- **Hillside Villa** = `"emerald"` → buttons, borders, text use emerald shades

All section components (`Hero`, `Amenities`, `Gallery`, `HouseRules`, `BookingCard`) accept a `villa` prop and automatically apply the correct color scheme.

---

## 🔧 Build & Deploy

To build for production:

```bash
npm run build
npm run start
```

Build output will be in `.next/` folder. Deploy to **Vercel**, **Netlify**, or any Node.js hosting.

---

## ✨ Features

- ✅ Two villas on one page, each with full section stack
- ✅ Shared navbar with villa tab switcher + smooth-scroll navigation
- ✅ All buttons and links work correctly (JS smooth-scroll with offset)
- ✅ WhatsApp booking form (opens `wa.me` with pre-filled message)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Lightbox gallery
- ✅ Per-villa color theming (amber vs emerald)
- ✅ SEO metadata in `layout.tsx`

---

**Need help?** Check `data/villa.ts` for inline comments on every field.
