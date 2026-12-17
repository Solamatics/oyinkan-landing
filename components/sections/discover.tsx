import { BookOpen, CookingPot, Leaf, Salad, Sprout, Users } from "lucide-react";
import { RegisterButton } from "@/components/register-button";
import { LeafSprig } from "@/components/ui/botanical";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { learning } from "@/config/learning";

// One icon per outcome, in the same order as learning.outcomes
const icons = [BookOpen, Users, CookingPot, Salad, Leaf, Sprout];

export function Discover() {
  return (
    <section id="discover" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <LeafSprig className="pointer-events-none absolute -right-8 top-8 hidden h-80 rotate-12 text-leaf/10 lg:block" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="What you will learn"
            title="Here’s What You’ll Discover Inside the FREE Masterclass."
            subtitle="Practical, honest and easy to apply, whether you are managing a diagnosis or simply getting started."
          />
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {learning.outcomes.map((o, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={o.title} delay={(i % 3) * 0.08}>
                <article className="group relative border-t border-forest/15 pt-8">
                  <span
                    aria-hidden
                    className="absolute -top-px left-0 h-0.5 w-12 bg-clay transition-all duration-500 group-hover:w-full"
                  />

                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden
                      className="font-serif text-7xl leading-none font-semibold text-transparent tabular-nums [-webkit-text-stroke:1.5px_var(--color-clay)]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-gold transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-xl leading-snug font-semibold text-forest sm:text-[1.4rem]">
                    {o.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-forest/75">{o.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 flex justify-center">
            <RegisterButton className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}