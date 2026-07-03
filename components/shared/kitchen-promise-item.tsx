import { Ban, Leaf, Droplet, Sprout, Sun, type LucideIcon } from "lucide-react";
import type { KitchenPromiseEntry } from "@/types";

const ICON_MAP: Record<KitchenPromiseEntry["icon"], LucideIcon> = {
  ban: Ban,
  leaf: Leaf,
  droplet: Droplet,
  sprout: Sprout,
  sun: Sun,
  salt: Droplet,
};

export function KitchenPromiseItem({
  title,
  description,
  icon,
}: KitchenPromiseEntry) {
  const Icon = ICON_MAP[icon];
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl bg-white/60 p-6">
      <span className="flex size-10 items-center justify-center rounded-full bg-kusa-mist text-kusa-matcha">
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="font-heading text-lg font-medium text-kusa-charcoal">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-kusa-charcoal/70">
        {description}
      </p>
    </div>
  );
}
