import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { KitchenPromiseItem } from "@/components/shared/kitchen-promise-item";
import { KITCHEN_PROMISE } from "@/lib/constants";

export function KitchenPromise() {
  return (
    <section className="bg-kusa-mist/60 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            eyebrow="Our Kitchen Promise"
            title="Real ingredients, treated with care"
            description="We keep our kitchen simple on purpose — a short list of what we won't use, and a long list of what that makes possible."
            align="center"
            className="mx-auto"
          />
        </FadeReveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {KITCHEN_PROMISE.map((entry, i) => (
            <FadeReveal key={entry.title} delay={i * 0.08}>
              <KitchenPromiseItem {...entry} />
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
