// ============================================================
// not-found.tsx — Shown when an unknown villa id is in the URL
// ============================================================

import Link from "next/link";

export default function VillaNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <span className="text-6xl mb-6">🏚️</span>
      <h1 className="text-3xl font-extrabold text-gray-800 mb-3">Villa Not Found</h1>
      <p className="text-gray-500 mb-8 max-w-sm">
        The villa you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-full transition-colors"
      >
        ← View All Villas
      </Link>
    </div>
  );
}
