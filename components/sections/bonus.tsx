import { Check } from "lucide-react";
import { BookletMockup } from "@/components/booklet-mockup";
import { RegisterButton } from "@/components/register-button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { learning } from "@/config/learning";
import { siteConfig } from "@/config/site";

export function Bonus() {
  if (!siteConfig.bonus.enabled) return null;

  const points = [
    "Practical and simple to follow",
    "Made for everyday Nigerian food shopping",
    "Free when you register for the masterclass",
  ];

  return (
    <section id="bonus" className="overflow-hidden bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 sm:h-[28rem] sm:w-[28rem]"
            />
            <div className="relative">
              <BookletMockup />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay">
            Exclusive free bonus
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-semibold text-balance text-forest sm:text-4xl lg:text-5xl">
            Register and receive {siteConfig.bonus.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest/80 sm:text-lg">
            A practical guide to making more intentional choices when shopping
            for everyday food ingredients. Keep it on your phone and use it the
            next time you go to the market.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-forest/90">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-forest/70">{learning.bonus.delivery}</p>

          <div className="mt-8">
            <RegisterButton
              label="Register and get my free checklist"
              className="w-full sm:w-auto"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}