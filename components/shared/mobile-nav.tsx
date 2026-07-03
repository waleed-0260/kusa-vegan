"use client";

import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/constants";
import { useNavStore } from "@/lib/store/nav-store";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";

export function MobileNav() {
  const isOpen = useNavStore((state) => state.isOpen);
  const close = useNavStore((state) => state.close);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? undefined : close())}>
      <SheetContent side="right" className="bg-kusa-cream">
        <SheetHeader>
          <SheetTitle className="grass-char text-2xl">草 Kusa Vegan</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="rounded-lg px-2 py-3 text-base font-medium text-kusa-charcoal transition-colors hover:bg-kusa-mist hover:text-kusa-matcha"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <WhatsAppCTA className="w-full" />
        </div>
      </SheetContent>
    </Sheet>
  );
}
