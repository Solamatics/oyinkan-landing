import { RegisterButton } from "@/components/register-button";
import { Container, SectionHeading } from "@/components/ui/container";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { learning } from "@/config/learning";

export function Discover() {
  return (
    <section id="discover" className="bg-ivory py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What you will learn"
            title="Here’s What You’ll Discover Inside the FREE Masterclass."
            subtitle="Practical, honest and easy to apply, whether you are managing a diagnosis or simply getting started."
          />
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {learning.outcomes.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 0.08}>
              <article>
                <ImagePlaceholder
                  label={o.imageLabel}
                  alt={o.title}
                  src={o.image || undefined}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-4/3 rounded-2xl"
                />
                <div className="mt-5 flex items-start gap-4">
                  <span className="font-serif text-4xl leading-none font-semibold text-clay/60 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl leading-snug font-semibold text-forest">
                      {o.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-forest/75">{o.text}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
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