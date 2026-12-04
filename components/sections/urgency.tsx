"use client";

import {
  CalendarClock,
  Gift,
  MessagesSquare,
  Mic,
  UtensilsCrossed,
  Users,
} from "lucide-react";
import { Countdown } from "@/components/countdown";
import { RegisterButton } from "@/components/register-button";
import { useRegistration } from "@/components/registration-provider";
import { LeafSprig } from "@/components/ui/botanical";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { urgency } from "@/config/host";
import { siteConfig } from "@/config/site";
import { formatDate, formatDeadline, formatTimeWAT } from "@/lib/format";

export function Urgency() {
  const { open, seatsLeft } = useRegistration();
  const { masterclass, registration, bonus } = siteConfig;
  const { capacity } = registration;
  const deadline = formatDeadline(registration.deadlineISO);

  const highlights = [
    { icon: Mic, text: "A live opportunity to hear my personal story" },
    { icon: UtensilsCrossed, text: "Practical food and lifestyle education" },
    { icon: MessagesSquare, text: "An interactive question-and-answer session" },
    ...(bonus.enabled
      ? [{ icon: Gift, text: `A complimentary ${bonus.title}` }]
      : []),
    { icon: CalendarClock, text: `A genuine registration deadline: ${deadline}` },
    ...(capacity.enforce
      ? [{ icon: Users, text: `Limited to ${capacity.max} participants` }]
      : []),
  ];

  const details = [
    { label: "Class date", value: formatDate(masterclass.startISO) },
    { label: "Time", value: formatTimeWAT(masterclass.startISO) },
    { label: "Registration closes", value: deadline },
    ...(capacity.enforce
      ? [{ label: "Maximum participants", value: String(capacity.max) }]
      : []),
  ];

  const taken = seatsLeft !== null ? capacity.max - seatsLeft : null;
  const showBar = open && capacity.enforce && taken !== null;

  return (
    <section
      id="urgency"
      className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-28"
    >
      <LeafSprig className="pointer-events-none absolute -left-6 bottom-0 hidden h-72 -rotate-12 text-leaf/30 lg:block" />

      <Container className="relative grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Why you should not wait
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.1] font-semibold text-balance sm:text-4xl lg:text-5xl">
              Don’t Miss This Live Learning Experience.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/85 sm:text-lg">
              {urgency.deadlineReason}
              {capacity.enforce &&
                ` ${urgency.capacityReason.replace("{max}", String(capacity.max))}`}{" "}
              Once registration closes, it closes for everyone, so if this feels
              like your class, reserve your seat while it is open.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-4">
            {highlights.map(({ icon: Icon, text }) => (
              <Reveal key={text} delay={0.03}>
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="pt-2 text-base text-ivory sm:text-lg">{text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="rounded-3xl bg-ivory p-6 text-forest shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
              Your seat
            </p>

            {showBar && taken !== null && seatsLeft !== null && (
              <div className="mt-4">
                <div className="flex items-baseline justify-between text-sm font-semibold">
                  <span>
                    {taken} of {capacity.max} seats taken
                  </span>
                  <span className="text-clay">{seatsLeft} left</span>
                </div>
                <div
                  className="mt-2 h-2.5 overflow-hidden rounded-full bg-forest/10"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={capacity.max}
                  aria-valuenow={taken}
                  aria-label="Seats taken"
                >
                  <div
                    className="h-full rounded-full bg-clay transition-all duration-700"
                    style={{ width: `${(taken / capacity.max) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest/70">
                Registration closes in
              </p>
              <Countdown tone="light" />
            </div>

            <dl className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
              {details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-forest/70">{d.label}</dt>
                  <dd className="text-right font-semibold">{d.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <RegisterButton
                label="Claim my free seat before registration closes"
                fullWidth
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}