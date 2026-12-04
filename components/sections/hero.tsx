import { CalendarDays, Clock, MessageCircle } from "lucide-react";
import { Countdown } from "@/components/countdown";
import { ReadingsCard } from "@/components/readings-card";
import { RegisterButton } from "@/components/register-button";
import { LeafSprig } from "@/components/ui/botanical";
import { Container } from "@/components/ui/container";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { content } from "@/config/content";
import { formatDate, formatDeadline, formatTimeWAT } from "@/lib/format";

export function Hero() {
  const { masterclass, registration } = siteConfig;

  const details = [
    {
      icon: CalendarDays,
      label: "Class date",
      value: formatDate(masterclass.startISO),
    },
    {
      icon: Clock,
      label: "Time (West Africa Time)",
      value: formatTimeWAT(masterclass.startISO),
    },
    {
      icon: MessageCircle,
      label: "Where",
      value: masterclass.platformLabel,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <LeafSprig className="pointer-events-none absolute -left-8 top-28 hidden h-64 -rotate-12 text-leaf/40 lg:block" />
      <LeafSprig className="pointer-events-none absolute -right-6 bottom-6 h-64 rotate-12 text-leaf/30" />

      <Container className="relative grid items-center gap-14 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Exclusive free online masterclass
          </p>

          <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-[4.25rem]">
            High blood sugar has{" "}
            <span className="italic text-gold">no age limit!</span>
          </h1>

          <p className="mt-6 max-w-xl font-serif text-xl text-ivory italic sm:text-2xl">
            Who told you high blood sugar checks your age before it comes?
          </p>

          <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-ivory/85 sm:text-lg">
            <p>Your age is not a guarantee that your blood sugar is normal.</p>
            <p>
              Join me as I share the personal experience that completely changed
              the way I eat, cook, shop and live, and discover practical ways to
              become more intentional about your own lifestyle.
            </p>
          </div>

          <div className="mt-8">
            <RegisterButton variant="gold" className="w-full sm:w-auto" />
            <p className="mt-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-ivory/75 sm:text-left">
              100% Free | Online via WhatsApp
            </p>
          </div>

          <dl className="mt-9 grid gap-4 border-t border-ivory/15 pt-6 sm:grid-cols-3">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium leading-snug">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Registration closes {formatDeadline(registration.deadlineISO)}
            </p>
            <Countdown tone="dark" />
          </div>
        </div>

        <div className="lg:col-span-5">
          <Reveal y={32}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <ImagePlaceholder
                label="Founder portrait: warm, natural light, smiling, ideally in your kitchen or with fresh ingredients"
                alt="Founder of OYINKAN"
                src={content.images.founderHero || undefined}
                priority
                className="aspect-4/5 rounded-4xl rounded-t-[12rem] bg-ivory shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]"
              />
              <ReadingsCard className="relative z-10 mx-3 -mt-10 lg:absolute lg:-bottom-10 lg:-left-12 lg:mx-0 lg:mt-0 lg:w-76" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}