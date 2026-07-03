import type { Metadata } from "next";
import { MapPin, TrainFront, Phone, Clock } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { RESTAURANT_ADDRESS, PHONE_NUMBER, HOURS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Visit Us — Kusa Vegan",
  description:
    "Find Kusa Vegan in Bukit Bintang, Kuala Lumpur — address, hours, and how to reserve a table.",
};

export default function VisitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <FadeReveal>
        <SectionHeading
          eyebrow="Visit Us"
          title="Find us in Bukit Bintang"
          align="center"
          className="mx-auto"
        />
      </FadeReveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <FadeReveal className="flex flex-col gap-8">
          <div className="flex items-start gap-4">
            <MapPin className="mt-1 size-5 shrink-0 text-kusa-matcha" aria-hidden />
            <div>
              <h3 className="font-heading text-lg font-medium text-kusa-charcoal">
                Address
              </h3>
              <p className="mt-1 text-base leading-relaxed text-kusa-charcoal/75">
                {RESTAURANT_ADDRESS}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <TrainFront className="mt-1 size-5 shrink-0 text-kusa-matcha" aria-hidden />
            <div>
              <h3 className="font-heading text-lg font-medium text-kusa-charcoal">
                Getting here
              </h3>
              <p className="mt-1 text-base leading-relaxed text-kusa-charcoal/75">
                A 5–10 minute walk from Bukit Bintang Monorail station.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="mt-1 size-5 shrink-0 text-kusa-matcha" aria-hidden />
            <div>
              <h3 className="font-heading text-lg font-medium text-kusa-charcoal">
                Reservations
              </h3>
              <p className="mt-1 text-base leading-relaxed text-kusa-charcoal/75">
                We take reservations in person or by phone at {PHONE_NUMBER},
                or via WhatsApp below.
              </p>
              <WhatsAppCTA className="mt-4" />
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="mt-1 size-5 shrink-0 text-kusa-matcha" aria-hidden />
            <div>
              <h3 className="font-heading text-lg font-medium text-kusa-charcoal">
                Hours
              </h3>
              <dl className="mt-2 flex flex-col divide-y divide-kusa-charcoal/10 text-sm">
                {HOURS.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-center justify-between gap-4 py-2"
                  >
                    <dt className="font-medium text-kusa-charcoal">
                      {entry.days}
                    </dt>
                    <dd
                      className={
                        entry.time === "Closed"
                          ? "font-medium text-kusa-bamboo"
                          : "text-kusa-charcoal/75"
                      }
                    >
                      {entry.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </FadeReveal>

        <FadeReveal delay={0.1}>
          <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-kusa-mist lg:aspect-auto lg:h-full">
            <iframe
              title="Map showing Kusa Vegan's location in Bukit Bintang"
              src="https://www.google.com/maps?q=Wisma+Noble+Land+Lorong+Ceylon+Bukit+Bintang+Kuala+Lumpur&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeReveal>
      </div>
    </div>
  );
}
