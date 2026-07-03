import { FadeReveal } from "@/components/shared/fade-reveal";

export function NotJustForVegans() {
  return (
    <section className="bg-kusa-kombu py-24 text-kusa-cream">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <FadeReveal>
          <span className="grass-char text-4xl text-kusa-cream/70">草</span>
          <p className="font-heading mt-6 text-2xl font-medium leading-snug sm:text-3xl">
            70% of our regulars aren&rsquo;t vegan. They just come back for
            the food.
          </p>
          <p className="mt-6 text-base leading-relaxed text-kusa-cream/75">
            Kusa was never meant to be a lecture. It&rsquo;s a restaurant
            first — one that happens to be entirely plant-based. Come with
            an open plate, and see where it takes you. As Summer puts it:
            &ldquo;I believe a single vegan meal can change a
            person&rsquo;s life.&rdquo;
          </p>
        </FadeReveal>
      </div>
    </section>
  );
}
