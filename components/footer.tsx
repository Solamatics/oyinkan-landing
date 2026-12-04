import { Logo } from "@/components/logo";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const { brand, contact, social, legal } = siteConfig;

  const socials = [
    { label: "Instagram", href: social.instagram },
    { label: "TikTok", href: social.tiktok },
    { label: "Facebook", href: social.facebook },
  ].filter((s) => s.href);

  return (
    <footer className="bg-forest text-ivory">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-4 font-serif text-lg text-gold italic">{brand.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              A Nigerian natural wellness brand born from personal experience with
              natural living.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Contact
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a className="hover:text-gold" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  className="hover:text-gold"
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                >
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Legal
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a className="hover:text-gold" href={legal.privacyUrl}>
                  Privacy policy
                </a>
              </li>
              <li>
                <a className="hover:text-gold" href={legal.termsUrl}>
                  Terms of participation
                </a>
              </li>
            </ul>
          </div>

          {socials.length > 0 && (
            <div className="md:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Follow
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      className="hover:text-gold"
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-12 rounded-xl border border-ivory/15 p-5 text-xs leading-relaxed text-ivory/70">
          <p className="mb-2 font-semibold uppercase tracking-[0.14em] text-ivory/90">
            Educational and medical disclaimer
          </p>
          <p>
            This masterclass and all related content are for educational purposes
            only. They do not diagnose, treat, reverse or cure diabetes or any
            other condition, and they are not a substitute for professional
            medical care. Do not stop or change any prescribed medication without
            speaking to your doctor. The experiences shared are personal to the
            host, and individual results vary and are not guaranteed. Herbs and
            natural products are not intended to replace medical treatment.
          </p>
        </div>

        <p className="mt-8 text-xs text-ivory/60">
          © {COPYRIGHT_YEAR} {brand.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}