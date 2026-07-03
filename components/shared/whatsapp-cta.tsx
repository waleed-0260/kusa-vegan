import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface WhatsAppCTAProps {
  label?: string;
  className?: string;
  variant?: "solid" | "outline";
}

export function WhatsAppCTA({
  label = "Reserve via WhatsApp",
  className,
  variant = "solid",
}: WhatsAppCTAProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300",
        variant === "solid"
          ? "bg-kusa-matcha text-kusa-cream hover:bg-kusa-kombu"
          : "border border-kusa-matcha text-kusa-matcha hover:bg-kusa-matcha hover:text-kusa-cream",
        className
      )}
    >
      <MessageCircle className="size-4" aria-hidden />
      {label}
    </a>
  );
}
