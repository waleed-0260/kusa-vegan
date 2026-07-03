import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeReveal } from "@/components/shared/fade-reveal";

export const metadata: Metadata = {
  title: "Gallery — Kusa Vegan",
  description:
    "A look inside Kusa Vegan — the food, the tatami seating, and the calm interior of our Bukit Bintang restaurant.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Gallery"
          title="A quiet look inside"
          align="center"
          className="mx-auto"
        />
      </FadeReveal>
      <div className="mt-14">
        <GalleryGrid />
      </div>
    </div>
  );
}
