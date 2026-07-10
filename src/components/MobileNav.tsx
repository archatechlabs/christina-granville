"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Media", href: "#media" },
  { label: "Brands", href: "#brands" },
  { label: "Basketball", href: "#basketball" },
  { label: "Content", href: "#content" },
  { label: "Shop", href: "#shop" },
  { label: "Contact", href: "#contact" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 items-center justify-center text-white xl:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-brand-dark/98 backdrop-blur-lg xl:hidden">
          <nav className="flex flex-col gap-1 p-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-sm font-medium uppercase tracking-widest text-white/80 transition-colors hover:text-brand-orange"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 bg-brand-orange py-4 text-center text-sm font-semibold uppercase tracking-wider text-white"
            >
              Book Christina
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
