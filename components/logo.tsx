import { Leaf } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "light",
  className,
}: {
  /** light = for dark backgrounds, dark = for light backgrounds */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        tone === "light" ? "text-ivory" : "text-forest",
        className
      )}
    >
      <Leaf
        className={cn("h-6 w-6", tone === "light" ? "text-gold" : "text-leaf")}
        aria-hidden
      />
      <span className="font-serif text-2xl font-semibold tracking-[0.28em]">
        {siteConfig.brand.name}
      </span>
    </span>
  );
}