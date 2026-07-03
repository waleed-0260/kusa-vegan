import Link from "next/link";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { DishCard } from "@/components/shared/dish-card";
import { SIGNATURE_DISHES_HOME } from "@/lib/constants";

export function SignatureDishes() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Signature Dishes"
          title="A few of the plates people come back for"
          align="center"
          className="mx-auto"
        />
      </FadeReveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SIGNATURE_DISHES_HOME.map((dish, i) => (
          <FadeReveal key={dish.name} delay={i * 0.08}>
            <DishCard {...dish} />
          </FadeReveal>
        ))}
      </div>
      <FadeReveal delay={0.3} className="mt-12 flex justify-center">
        <Link
          href="/menu"
          className="inline-flex items-center justify-center rounded-full border border-kusa-matcha px-6 py-3 text-sm font-medium text-kusa-matcha transition-colors duration-300 hover:bg-kusa-matcha hover:text-kusa-cream"
        >
          See the Full Menu
        </Link>
      </FadeReveal>
    </section>
  );
}
