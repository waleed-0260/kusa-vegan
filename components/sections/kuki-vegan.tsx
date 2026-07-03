import Image from "next/image";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { KUKI_IMAGE, KUKI_INSTAGRAM_URL } from "@/lib/constants";

export function KukiVegan() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 rounded-3xl bg-white p-6 sm:p-10 lg:grid-cols-2">
        <FadeReveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={KUKI_IMAGE}
              alt="A plant-based dish, in the style served at KUKI Vegan"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeReveal>
        <FadeReveal delay={0.1}>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-kusa-matcha">
            Our Sister Restaurant
          </span>
          <h2 className="font-heading mt-3 text-3xl font-medium text-kusa-charcoal">
            KUKI Vegan, in TTDI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-kusa-charcoal/75">
            Summer&rsquo;s second restaurant carries the same spirit to
            TTDI — a little different in menu, same care in the kitchen. If
            you find yourself on that side of town, it&rsquo;s worth the
            visit.
          </p>
          <a
            href={KUKI_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center text-sm font-medium text-kusa-matcha underline-offset-4 hover:underline"
          >
            Visit KUKI Vegan on Instagram →
          </a>
        </FadeReveal>
      </div>
    </section>
  );
}
