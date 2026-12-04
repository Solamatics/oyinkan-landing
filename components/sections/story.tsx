import { RegisterButton } from "@/components/register-button";
import { Container, SectionHeading } from "@/components/ui/container";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { content } from "@/config/content";
import { siteConfig } from "@/config/site";

export function Story() {
  const { paragraphs } = content.story;

  return (
    <section id="story" className="bg-ivory py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <ImagePlaceholder
              label="You preparing food, shopping at the market, or with your OYINKAN ingredients"
              alt="Founder preparing wholesome Nigerian food"
              src={content.images.storyKitchen || undefined}
              className="aspect-[4/5] rounded-[2rem]"
            />
            <p className="mt-4 font-serif text-lg text-clay italic">
              {siteConfig.brand.tagline}
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="My story"
              title="I Never Imagined That My Personal Experience Would Lead Me Here…"
            />
          </Reveal>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-forest/85">
            {paragraphs.map((p, i) => {
              const isPlaceholder = p.startsWith("[");
              return (
                <Reveal key={i} delay={0.04}>
                  {isPlaceholder ? (
                    <p className="rounded-xl border-2 border-dashed border-clay/40 bg-gold/15 p-4 text-base text-clay">
                      {p}
                    </p>
                  ) : (
                    <p>{p}</p>
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <blockquote className="mt-10 border-l-2 border-gold pl-5 font-serif text-2xl leading-snug font-semibold text-forest sm:text-3xl">
              {siteConfig.brand.tagline}
            </blockquote>
            <div className="mt-8">
              <RegisterButton
                label="Hear the full story live"
                className="w-full sm:w-auto"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}