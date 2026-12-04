import { Container, SectionHeading } from "@/components/ui/container";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Reveal } from "@/components/ui/reveal";
import { host } from "@/config/host";
import { siteConfig } from "@/config/site";

export function Host() {
  return (
    <section id="host" className="bg-ivory py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-gold"
            />
            <ImagePlaceholder
              label="Professional portrait of you: confident, warm, natural light"
              alt={`${host.name}, founder of OYINKAN`}
              src={host.image || undefined}
              className="relative aspect-[4/5] rounded-2xl bg-ivory"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Your host"
              title="Meet the Woman Behind OYINKAN."
            />
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-6 font-serif text-2xl font-semibold text-forest">
              {host.name}
            </p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-clay">
              {host.title}
            </p>
            {host.credentials && (
              <p className="mt-2 inline-block rounded-full border border-leaf/40 px-3 py-1 text-xs font-semibold text-leaf">
                {host.credentials}
              </p>
            )}
          </Reveal>

          <div className="mt-6 space-y-5 text-lg leading-relaxed text-forest/85">
            {host.bio.map((p, i) => (
              <Reveal key={i} delay={0.05}>
                {p.startsWith("[") ? (
                  <p className="rounded-xl border-2 border-dashed border-clay/40 bg-gold/15 p-4 text-base text-clay">
                    {p}
                  </p>
                ) : (
                  <p>{p}</p>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-8 border-l-2 border-gold pl-4 text-sm leading-relaxed text-forest/75">
              {host.disclaimer}
            </p>
            <p className="mt-6 font-serif text-xl text-clay italic">
              {siteConfig.brand.tagline}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}