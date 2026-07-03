import { MapPin, Phone, TrainFront } from "lucide-react";
import { FadeReveal } from "@/components/shared/fade-reveal";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { RESTAURANT_ADDRESS, PHONE_NUMBER } from "@/lib/constants";

export function VisitStrip() {
  return (
    <section className="border-y border-kusa-charcoal/10 bg-kusa-mist/60 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-kusa-matcha" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-kusa-charcoal">
                    Bukit Bintang
                  </p>
                  <p className="text-sm text-kusa-charcoal/70">
                    {RESTAURANT_ADDRESS}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrainFront className="mt-0.5 size-5 shrink-0 text-kusa-matcha" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-kusa-charcoal">
                    5–10 min walk
                  </p>
                  <p className="text-sm text-kusa-charcoal/70">
                    From Bukit Bintang Monorail station
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-kusa-matcha" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-kusa-charcoal">
                    Closed Tuesdays
                  </p>
                  <p className="text-sm text-kusa-charcoal/70">{PHONE_NUMBER}</p>
                </div>
              </div>
            </div>
            <WhatsAppCTA />
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
