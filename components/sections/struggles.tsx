import { RegisterButton } from "@/components/register-button";
import { LeafSprig } from "@/components/ui/botanical";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { learning } from "@/config/learning";

export function Struggles() {
  return (
    <section id="struggles" className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-28">
      <LeafSprig className="pointer-events-none absolute -right-4 top-10 hidden h-72 rotate-12 text-leaf/30 lg:block" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Sound familiar?"
            title="Knowing You Need to Change Your Lifestyle Is One Thing. Knowing Where to Begin Is Another."
            subtitle="If you have asked yourself any of these questions, you are in good company."
          />
        </Reveal>

        <ol className="mx-auto mt-14 max-w-3xl">
          {learning.struggles.map((q, i) => (
            <Reveal key={q} delay={0.03}>
              <li className="flex items-baseline gap-5 border-b border-ivory/15 py-6 sm:gap-8 sm:py-7">
                <span className="font-serif text-sm font-semibold tracking-widest text-gold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-2xl leading-snug text-ivory sm:text-3xl">
                  {q}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <div className="mx-auto mt-14 max-w-2xl text-center">
            <p className="font-serif text-2xl leading-snug text-gold italic sm:text-3xl">
              You do not have to figure it all out alone.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ivory/85 sm:text-lg">
              In this free masterclass, I will share what worked for me, the
              practical thinking behind it, and the questions worth asking as you
              start.
            </p>
            <div className="mt-8 flex justify-center">
              <RegisterButton variant="gold" className="w-full sm:w-auto" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}