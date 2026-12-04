import { FaqAccordion } from "@/components/faq-accordion";
import { RegisterButton } from "@/components/register-button";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getFaqs } from "@/config/faq";

export function Faq() {
  const items = getFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Questions, answered"
            title="Frequently Asked Questions"
            subtitle="Everything you may be wondering before you reserve your free seat."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mx-auto mt-14 max-w-3xl">
            <FaqAccordion items={items} />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="font-serif text-2xl text-forest">
              Ready to join us?
            </p>
            <RegisterButton className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}