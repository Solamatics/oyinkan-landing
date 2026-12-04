"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRegistration } from "@/components/registration-provider";

interface Props {
  label?: string;
  variant?: "forest" | "gold" | "outline";
  size?: "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

const variants = {
  forest:
    "bg-forest text-ivory hover:bg-leaf shadow-[0_12px_30px_-14px_rgba(23,61,43,0.7)]",
  gold: "bg-gold text-forest hover:bg-[#f0d9a8] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.5)]",
  outline:
    "border border-forest/30 text-forest hover:bg-forest hover:text-ivory",
};

const sizes = {
  md: "min-h-12 px-7 py-3 text-[13px]",
  lg: "min-h-14 px-8 py-4 text-sm sm:text-[15px]",
};

export function RegisterButton({
  label = "YES! RESERVE MY FREE SEAT",
  variant = "forest",
  size = "lg",
  fullWidth,
  className,
}: Props) {
  const { open, closedReason } = useRegistration();

  const base =
    "group inline-flex items-center justify-center gap-3 rounded-full text-center font-semibold uppercase leading-tight tracking-[0.07em] transition-all duration-300";

  if (!open) {
    return (
      <span
        role="button"
        aria-disabled="true"
        className={cn(
          base,
          sizes[size],
          "cursor-not-allowed bg-forest/10 text-forest/55",
          fullWidth && "w-full",
          className
        )}
      >
        {closedReason === "capacity" ? "All seats taken" : "Registration closed"}
      </span>
    );
  }

  return (
    <a
      href="#register"
      className={cn(
        base,
        sizes[size],
        variants[variant],
        "hover:-translate-y-0.5 active:translate-y-0",
        fullWidth && "w-full",
        className
      )}
    >
      <span>{label}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden
      />
    </a>
  );
}