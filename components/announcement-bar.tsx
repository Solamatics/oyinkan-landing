"use client";

import { siteConfig } from "@/config/site";
import { formatDeadline } from "@/lib/format";
import { Countdown } from "@/components/countdown";
import { useRegistration } from "@/components/registration-provider";

export function AnnouncementBar() {
  const { open, seatsLeft, capacityEnforced, capacityMax } = useRegistration();
  const deadline = formatDeadline(siteConfig.registration.deadlineISO);

  let capacityText: string | null = null;
  if (open && capacityEnforced) {
    capacityText =
      seatsLeft !== null
        ? `Only ${seatsLeft} of ${capacityMax} seats left`
        : `Limited to ${capacityMax} seats`;
  }

  return (
    <div className="bg-forest text-ivory">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.14em] sm:text-xs">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold"
          />
          Free live masterclass
        </span>

        {open ? (
          <>
            <span className="hidden text-gold/60 sm:inline" aria-hidden>|</span>
            <span>Registration closes {deadline}</span>
            {capacityText && (
              <>
                <span className="hidden text-gold/60 sm:inline" aria-hidden>|</span>
                <span className="text-gold">{capacityText}</span>
              </>
            )}
            <span className="hidden text-gold/60 md:inline" aria-hidden>|</span>
            <Countdown variant="inline" tone="dark" className="text-gold" />
          </>
        ) : (
          <>
            <span className="text-gold/60" aria-hidden>|</span>
            <Countdown variant="inline" tone="dark" />
          </>
        )}
      </div>
    </div>
  );
}