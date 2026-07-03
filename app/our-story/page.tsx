import type { Metadata } from "next";
import Image from "next/image";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { KUKI_IMAGE, STORY_IMAGES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Story — Kusa Vegan",
  description:
    "How Summer Ng founded Kusa Vegan in June 2019, and the philosophy of grass, simplicity, and kaizen behind it.",
};

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Our Story"
          title="A restaurant named after grass"
          align="center"
          className="mx-auto"
        />
      </FadeReveal>

      <FadeReveal delay={0.1} className="mt-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
          <Image
            src={STORY_IMAGES.founder}
            alt="Calm, natural light inside Kusa Vegan"
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      </FadeReveal>

      <div className="mt-14 flex flex-col gap-8 text-lg leading-relaxed text-kusa-charcoal/80">
        <FadeReveal>
          <p>
            Summer Ng didn&rsquo;t set out to build a restaurant brand. She
            became vegan, felt the change in herself, and wanted to share it
            with the people around her — quietly, through food, rather than
            through argument. In June 2019, that impulse became Kusa.
          </p>
        </FadeReveal>
        <FadeReveal delay={0.05}>
          <p>
            The restaurant was formerly known as Supe, before it became Kusa,
            and then Kusa Vegan — same ownership, same kitchen, same soul,
            just a name that finally said what it meant. &ldquo;Kusa&rdquo;
            (草) is Japanese for <em>grass</em>. It&rsquo;s an unglamorous
            word for something that manages, against the odds, to grow almost
            anywhere and leave the ground better for it. Summer liked that
            grass never asks to be noticed. She hoped the restaurant could be
            the same — a humble, useful presence in the city.
          </p>
        </FadeReveal>
        <FadeReveal delay={0.1}>
          <p>
            The concept draws heavily from Japanese culture — not just in the
            food, but in the pace. Everything about Kusa is meant to slow you
            down a little: the tatami-mat corners, the quiet materials, the
            unhurried service. Summer describes the space as being &ldquo;as
            relaxing as a Buddhist monastery, but as modern chic as a SoHo
            bar&rdquo; — two things that shouldn&rsquo;t belong together, but
            somehow do.
          </p>
        </FadeReveal>
        <FadeReveal delay={0.15}>
          <p>
            Underneath it all is <em>kaizen</em> — the Japanese principle of
            continuous, incremental improvement. It shows up in small ways:
            a recipe adjusted after a dozen quiet iterations, a new
            ingredient tested before it ever reaches a plate. Nothing at
            Kusa is finished, exactly. It&rsquo;s just a little better than
            it was last month.
          </p>
        </FadeReveal>
        <FadeReveal delay={0.2}>
          <p>
            &ldquo;I believe a single vegan meal can change a person&rsquo;s
            life,&rdquo; Summer has said — and it&rsquo;s telling that most
            of the people eating that meal at Kusa aren&rsquo;t vegan at all.
            About 70% of the restaurant&rsquo;s regulars come from outside
            the vegan community. They come back not because of an ideology,
            but because the Popcorn Mushroom is genuinely one of the best
            things they&rsquo;ve eaten that week.
          </p>
        </FadeReveal>
      </div>

      <FadeReveal delay={0.1} className="mt-14">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
          <Image
            src={KUKI_IMAGE}
            alt="A plant-based dish, in the style served at KUKI Vegan"
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      </FadeReveal>

      <FadeReveal delay={0.1} className="mt-8">
        <p className="text-lg leading-relaxed text-kusa-charcoal/80">
          Kusa has since grown a little — Summer opened a second restaurant,{" "}
          <strong>KUKI Vegan</strong>, in TTDI, carrying the same philosophy
          to a different neighbourhood. But Bukit Bintang is where it
          started, and where the idea of grass — humble, resilient, quietly
          good for everyone around it — still holds the whole place together.
        </p>
      </FadeReveal>
    </div>
  );
}
