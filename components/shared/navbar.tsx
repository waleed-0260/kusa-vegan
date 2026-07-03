"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useNavStore } from "@/lib/store/nav-store";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { MobileNav } from "@/components/shared/mobile-nav";

export function Navbar() {
  const toggle = useNavStore((state) => state.toggle);

  return (
    <header className="sticky top-0 z-40 border-b border-kusa-charcoal/5 bg-kusa-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="grass-char flex items-center gap-2 text-xl font-medium text-kusa-charcoal"
        >
          <span className="text-kusa-matcha">草</span> Kusa Vegan
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-kusa-charcoal/80 transition-colors hover:text-kusa-matcha"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WhatsAppCTA className="hidden md:inline-flex" label="Reserve" />
          <button
            type="button"
            onClick={toggle}
            aria-label="Open menu"
            className="flex size-10 items-center justify-center rounded-full text-kusa-charcoal transition-colors hover:bg-kusa-mist md:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <MobileNav />
    </header>
  );
}
