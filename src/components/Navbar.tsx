"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";

const links = [
  { href: "/#fitur", label: "Fitur" },
  { href: "/#cara-kerja", label: "Cara Kerja" },
  { href: "/#tema", label: "Tema" },
  { href: "/#harga", label: "Harga" },
  { href: "/#faq", label: "FAQ" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-white">
        <Heart size={18} fill="currentColor" />
      </span>
      <span className={`font-serif text-xl font-bold ${dark ? "text-cream" : "text-ink"}`}>
        Janji<span className="text-gold">Suci</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-gold-dark">{l.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-sm font-semibold text-ink hover:text-gold-dark">Masuk</Link>
          <Link href="/register" className="btn-gold !px-5 !py-2.5">Coba Gratis</Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="space-y-1 border-t border-stone-200/60 bg-cream px-4 py-4 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-blush/50">{l.label}</Link>
          ))}
          <Link href="/register" className="btn-gold mt-2 w-full">Coba Gratis</Link>
          <Link href="/login" className="btn-outline mt-2 w-full">Masuk</Link>
        </nav>
      )}
    </header>
  );
}
