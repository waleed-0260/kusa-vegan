import Link from "next/link";
import {
  NAV_LINKS,
  RESTAURANT_ADDRESS,
  HOURS,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  PHONE_NUMBER,
} from "@/lib/constants";

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
      <path
        d="M14 8.5h2V5.5h-2.2C11.6 5.5 10 7 10 9.3V11H8v3h2v5h3v-5h2.2l.5-3H13v-1.3c0-.6.4-1.2 1-1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-kusa-charcoal/10 bg-kusa-kombu text-kusa-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-3 md:col-span-2">
          <span className="grass-char flex items-center gap-2 text-2xl font-medium">
            <span>草</span> Kusa Vegan
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-kusa-cream/70">
            Kusa (草) means grass — humble, resilient, and quietly good for the
            planet. We strive to provide you the best and sincerest Japanese
            vegan cuisine, in Bukit Bintang.
          </p>
          <div className="mt-2 flex gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kusa Vegan on Instagram"
              className="flex size-9 items-center justify-center rounded-full border border-kusa-cream/20 transition-colors hover:bg-kusa-cream/10"
            >
              <InstagramGlyph />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kusa Vegan on Facebook"
              className="flex size-9 items-center justify-center rounded-full border border-kusa-cream/20 transition-colors hover:bg-kusa-cream/10"
            >
              <FacebookGlyph />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-kusa-cream/50">
            Explore
          </span>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-kusa-cream/80 transition-colors hover:text-kusa-cream"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-kusa-cream/50">
            Visit
          </span>
          <p className="text-sm leading-relaxed text-kusa-cream/80">
            {RESTAURANT_ADDRESS}
          </p>
          <p className="text-sm text-kusa-cream/80">{PHONE_NUMBER}</p>
          <p className="text-sm font-medium text-kusa-cream/90">
            Closed every Tuesday
          </p>
          <p className="text-xs text-kusa-cream/60">
            {HOURS[0].time} · weekends until 10pm
          </p>
        </div>
      </div>
      <div className="border-t border-kusa-cream/10 px-4 py-6 text-center text-xs text-kusa-cream/50 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Kusa Vegan. All rights reserved.
      </div>
    </footer>
  );
}
