import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-kusa-matcha">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-3xl font-medium tracking-tight text-kusa-charcoal sm:text-4xl">
        {title}
      </h2>
      <span
        className={cn(
          "hairline w-16",
          align === "center" && "mx-auto"
        )}
        aria-hidden
      />
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-kusa-charcoal/70">
          {description}
        </p>
      )}
    </div>
  );
}
