// ============================================================
// lib/scroll.ts – Shared smooth-scroll utility
// Accounts for the fixed navbar height so sections are never
// hidden behind the bar when scrolled into view.
// ============================================================

export function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const nav = document.querySelector("nav");
  const navHeight = nav ? nav.getBoundingClientRect().height : 72;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight - 4;

  window.scrollTo({ top, behavior: "smooth" });
}
