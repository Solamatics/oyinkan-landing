"use client";

import { Countdown } from "@/components/countdown";
import { RegisterButton } from "@/components/register-button";
import { useRegistration } from "@/components/registration-provider";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { formatDeadline } from "@/lib/format";

export function FomoStrip() {
  const { open, seatsLeft, capacityEnforced, capacityMax } = useRegistration();
  const deadline = formatDeadline(siteConfig.registration.deadlineISO);

  let seatsLine: string | null = null;
  if (open && capacityEnforced) {
    seatsLine =
      seatsLeft !== null
        ? `Only ${seatsLeft} of ${capacityMax} seats left.`
        : `This class is limited to ${capacityMax} seats.`;
  }

  return (
    <section className="bg-gold text-forest">
      <Container className="flex flex-col items-center gap-8 py-14 text-center lg:flex-row lg:justify-between lg:gap-12 lg:text-left">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest/80">
            Some things are better learned live
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-balance sm:text-4xl">
            You can read about healthy living anywhere. This is your chance to
            ask your own questions.
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">
            I will be there in real time, sharing what I have learned and
            answering what you ask.
            {open ? ` Registration closes ${deadline}.` : ""}{" "}
            {seatsLine && <strong>{seatsLine}</strong>}
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-5 lg:w-auto lg:items-end">
          <Countdown tone="light" className="lg:max-w-sm" />
          <RegisterButton
            label="Claim my free seat"
            variant="forest"
            className="w-full lg:w-auto"
          />
        </div>
      </Container>
    </section>
  );
}