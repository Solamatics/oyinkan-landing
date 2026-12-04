"use client";

import { Countdown } from "@/components/countdown";
import { RegisterButton } from "@/components/register-button";
import { useRegistration } from "@/components/registration-provider";
import { LeafSprig } from "@/components/ui/botanical";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { formatDeadline } from "@/lib/format";

export function FinalCta() {
  const { open, seatsLeft, capacityEnforced, capacityMax } = useRegistration();
  const deadline = formatDeadline(siteConfig.registration.deadlineISO);

  let seatsLine: string | null = null;
  if (open && capacityEnforced) {
    seatsLine =
      seatsLeft !== null
        ? `Only ${seatsLeft} of ${capacityMax} seats left`
        : `Limited to ${capacityMax} seats`;
  }

  return (
    <section
      id="join"
      className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-28"
    >
      <LeafSprig className="pointer-events-none absolute -left-6 bottom-0 h-64 -rotate-12 text-leaf/35" />
      <LeafSprig className="pointer-events-none absolute -right-6 top-0 hidden h-64 rotate-12 text-leaf/35 md:block" />

      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl">
              Your Health Deserves Your Attention at{" "}
              <span className="text-gold italic">Every Age.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ivory/85">
              Don’t wait until you have a health scare before becoming more
              intentional about your food and lifestyle choices.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ivory/85">
              Join me for this free masterclass and take the first step towards
              becoming more informed.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6">
            {open && (
              <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Registration closes {deadline}
                {seatsLine && ` | ${seatsLine}`}
              </p>
            )}
            <Countdown tone="dark" />
            <RegisterButton
              label="Yes! I want to join the free masterclass"
              variant="gold"
              className="w-full"
            />
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ivory/75">
              100% Free | Online via WhatsApp
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}