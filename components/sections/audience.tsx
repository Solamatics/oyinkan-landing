import { Check } from "lucide-react";
import { RegisterButton } from "@/components/register-button";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { content } from "@/config/content";

export function Audience() {
  return (
    <section id="who-its-for" className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Who this free class is for"
            title="If Any of These Sounds Like You, You Belong in This Class."
          />
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-5xl gap-x-14 md:grid-cols-2">
          {content.audience.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.06}>
              <li className="flex gap-4 border-b border-forest/10 py-6">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-forest/75">{item.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <RegisterButton className="w-full sm:w-auto" />
            <p className="text-sm text-forest/70">
              You do not need a diagnosis to attend. Everyone is welcome.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}