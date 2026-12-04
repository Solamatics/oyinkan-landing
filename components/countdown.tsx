"use client";

import { siteConfig } from "@/config/site";
import { formatDeadline } from "@/lib/format";
import { deadlineMs } from "@/lib/registration-status";
import { useCountdown } from "@/lib/use-countdown";
import { cn } from "@/lib/utils";
import { useRegistration } from "@/components/registration-provider";

const pad = (n: number) => String(n).padStart(2, "0");

interface Props {
  variant?: "boxes" | "inline";
  /** dark = placed on a forest background, light = on ivory/white */
  tone?: "dark" | "light";
  className?: string;
}

export function Countdown({ variant = "boxes", tone = "light", className }: Props) {
  const c = useCountdown(deadlineMs());
  const { closedReason } = useRegistration();
  const dark = tone === "dark";
  const label = `Registration closes ${formatDeadline(siteConfig.registration.deadlineISO)}`;

  if (closedReason) {
    const msg =
      closedReason === "capacity"
        ? "All seats have been taken."
        : "Registration has closed.";
    return (
      <p
        className={cn(
          variant === "inline" ? "text-inherit" : "text-lg font-semibold",
          dark ? "text-gold" : "text-clay",
          className
        )}
      >
        {msg}
      </p>
    );
  }

  const units = [
    { label: "Days", value: c.days },
    { label: "Hours", value: c.hours },
    { label: "Mins", value: c.minutes },
    { label: "Secs", value: c.seconds },
  ];

  if (variant === "inline") {
    return (
      <span
        role="timer"
        aria-label={label}
        className={cn("tabular-nums", className)}
      >
        {c.ready
          ? `${c.days}d ${pad(c.hours)}h ${pad(c.minutes)}m ${pad(c.seconds)}s`
          : "-d --h --m --s"}
      </span>
    );
  }

  return (
    <div role="timer" aria-label={label} className={cn("w-full max-w-md", className)}>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((u) => (
          <div
            key={u.label}
            className={cn(
              "rounded-xl border px-1 py-3 text-center sm:py-4",
              dark
                ? "border-gold/30 bg-ivory/10 text-ivory"
                : "border-forest/10 bg-white text-forest"
            )}
          >
            <div className="font-serif text-3xl leading-none font-semibold tabular-nums sm:text-5xl">
              {c.ready ? pad(u.value) : "--"}
            </div>
            <div
              className={cn(
                "mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs",
                dark ? "text-gold" : "text-clay"
              )}
            >
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}