import type { Metadata } from "next";
import { MenuTabs } from "@/components/sections/menu-tabs";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";

export const metadata: Metadata = {
  title: "Menu — Kusa Vegan",
  description:
    "Explore the full Kusa Vegan menu — Japanese-inspired, entirely plant-based, no onions, garlic, white sugar, MSG, or mock meat.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Menu"
          title="Plates, built the same way every time"
          description="No onions, garlic, white sugar, MSG, or mock meat. Every dish here is plant-based — seasoned with Himalayan salt and olive oil, and not much else."
          align="center"
          className="mx-auto"
        />
      </FadeReveal>
      <div className="mt-14">
        <MenuTabs />
      </div>
    </div>
  );
}
