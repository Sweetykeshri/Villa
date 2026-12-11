// ============================================================
// /villas/[villaId]/page.tsx
// Individual villa page — one page per villa.
// URL examples: /villas/rexon   /villas/hillside
//
// TO ADD A NEW VILLA IN FUTURE:
//   1. Add its data to data/villa.ts → allVillas[]
//   2. That's it — Next.js generates the new route automatically
//      via generateStaticParams below.
// ============================================================

import { notFound } from "next/navigation";
import { allVillas } from "@/data/villa";
import Navbar      from "@/components/Navbar";
import Hero        from "@/components/Hero";
import Amenities   from "@/components/Amenities";
import Gallery     from "@/components/Gallery";
import HouseRules  from "@/components/HouseRules";
import BookingCard from "@/components/BookingCard";
import Footer      from "@/components/Footer";

// Pre-generate a static page for every villa at build time
export function generateStaticParams() {
  return allVillas.map((villa) => ({ villaId: villa.id }));
}

// Per-page SEO metadata — title/description update per villa
export async function generateMetadata({
  params,
}: PageProps<"/villas/[villaId]">) {
  const { villaId } = await params;
  const villa = allVillas.find((v) => v.id === villaId);
  if (!villa) return {};
  return {
    title: `${villa.info.name} – ${villa.info.tagline} | Rexon Properties`,
    description: `Book ${villa.info.name} in ${villa.info.location}. ${villa.info.description}`,
  };
}

// Villa page component
export default async function VillaPage({
  params,
}: PageProps<"/villas/[villaId]">) {
  const { villaId } = await params;
  const villa = allVillas.find((v) => v.id === villaId);

  // Unknown villa id → 404
  if (!villa) notFound();

  return (
    <main>
      <Navbar currentVillaId={villa.id} />

      {/* Villa sections — each has an id="<villaId>-<section>" for anchor links */}
      <Hero        villa={villa} />
      <Amenities   villa={villa} />
      <Gallery     villa={villa} />
      <HouseRules  villa={villa} />
      <BookingCard villa={villa} />

      <Footer />
    </main>
  );
}
