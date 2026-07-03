import Image from "next/image";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { STORY_IMAGES } from "@/lib/constants";

export function WhatIsKusa() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <FadeReveal>
          <SectionHeading
            eyebrow="What is Kusa?"
            title="草 — grass, and the philosophy behind it"
            description={undefined}
          />
          <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-kusa-charcoal/80">
            <p>
              &ldquo;Kusa&rdquo; (草) means <em>grass</em> in Japanese. Grass may
              seem commonplace and insignificant, but it survives in almost
              every climate, and quietly does good for the environment
              wherever it grows. We named the restaurant after it because
              that&rsquo;s the kind of presence we hoped to have — humble,
              resilient, and a little bit good for the planet.
            </p>
            <p>
              Kusa opened in June 2019, started by Summer Ng after she
              became vegan herself and felt she couldn&rsquo;t keep the
              feeling to herself. The concept borrows from Japanese
              culture&rsquo;s love of simplicity, and from{" "}
              <em>kaizen</em> — the idea of continuous, unhurried
              improvement. Nothing here is trying to be the loudest version
              of itself. It&rsquo;s just trying to get a little better,
              meal by meal.
            </p>
          </div>
        </FadeReveal>
        <FadeReveal delay={0.15}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src={STORY_IMAGES.interior}
              alt="Warm, minimalist interior of Kusa Vegan"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
