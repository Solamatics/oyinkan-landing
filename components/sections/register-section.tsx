import { Check } from "lucide-react";
import { RegistrationForm } from "@/components/registration-form";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { formatDate, formatDeadline, formatTimeWAT } from "@/lib/format";

export function RegisterSection() {
  const { masterclass, registration } = siteConfig;

  const reassurance = [
    "100% free to attend",
    "Online via WhatsApp, join from your phone",
    "No medical information needed",
  ];

  return (
    <section id="register" className="bg-ivory py-20 sm:py-28">
      <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Free registration"
            title="Reserve Your Free Seat"
            subtitle="Enter your first name and WhatsApp number, and I will send you everything you need for the class."
          />

          <ul className="mt-8 space-y-3">
            {reassurance.map((r) => (
              <li key={r} className="flex items-center gap-3 text-forest">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-forest/10 pt-6 text-sm leading-relaxed text-forest/80">
            <p>
              <strong className="text-forest">Class:</strong>{" "}
              {formatDate(masterclass.startISO)}, {formatTimeWAT(masterclass.startISO)}
            </p>
            <p className="mt-1">
              <strong className="text-forest">Registration closes:</strong>{" "}
              {formatDeadline(registration.deadlineISO)}
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="mx-auto max-w-xl lg:max-w-none">
            <RegistrationForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}