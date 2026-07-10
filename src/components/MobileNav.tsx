"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/10 text-white transition-colors hover:border-brand-orange hover:text-brand-orange xl:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <nav className="absolute right-0 top-14 flex h-[calc(100dvh-3.5rem)] w-full max-w-sm flex-col border-l border-white/10 bg-brand-dark sm:top-16 sm:h-[calc(100dvh-4rem)]">
            <div className="flex-1 overflow-y-auto p-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/10 py-4 text-sm font-medium uppercase tracking-widest text-white/80 transition-colors hover:text-brand-orange"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="border-t border-white/10 p-6">
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="block bg-brand-orange py-4 text-center text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-orange-hover"
              >
                Book Christina
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
