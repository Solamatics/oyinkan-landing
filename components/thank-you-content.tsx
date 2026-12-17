"use client";

import { useSyncExternalStore } from "react";
import { CircleCheck, MessageCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import { LeafSprig } from "@/components/ui/botanical";
import { Container } from "@/components/ui/container";
import { learning } from "@/config/learning";
import { siteConfig } from "@/config/site";
import { formatDate, formatTimeWAT } from "@/lib/format";
import Link from "next/link";

function readFirstName(): string | null {
  try {
    return sessionStorage.getItem("oyinkan_first_name");
  } catch {
    return null;
  }
}

export function ThankYouContent({ groupLink }: { groupLink: string }) {
  const firstName = useSyncExternalStore(
    () => () => {},
    readFirstName,
    () => null
  );

  const { whatsapp, contact, masterclass, bonus } = siteConfig;
  const link = groupLink;

  const steps = [
    {
      title: "Join the WhatsApp masterclass group",
      text: "This is where class updates, reminders and important information will be shared.",
    },
    {
      title: `Save our number as “${whatsapp.saveAsName}”`,
      text: `Save ${contact.phone} so you do not miss important updates.`,
    },
    {
      title: "Mark the date",
      text: `${formatDate(masterclass.startISO)} at ${formatTimeWAT(masterclass.startISO)}.`,
    },
  ];

  return (
    <>
      <header className="bg-forest">
        <Container className="flex h-16 items-center">
          <Link href="/" aria-label={`${siteConfig.brand.name} home`}>
            <Logo tone="light" />
          </Link>
        </Container>
      </header>

      <main>
        <section className="relative overflow-hidden bg-forest pt-10 pb-20 text-center text-ivory sm:pt-16 sm:pb-28">
          <LeafSprig className="pointer-events-none absolute -left-6 bottom-0 h-56 -rotate-12 text-leaf/35" />
          <LeafSprig className="pointer-events-none absolute -right-6 top-6 hidden h-56 rotate-12 text-leaf/35 md:block" />

          <Container className="relative max-w-3xl">
            <CircleCheck className="mx-auto h-14 w-14 text-gold" aria-hidden />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {firstName ? `You’re in, ${firstName}` : "Registration complete"}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] font-semibold text-balance sm:text-5xl lg:text-6xl">
              Congratulations! Your Free Seat Is Reserved.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ivory/85">
              You’ve taken an important step towards becoming more intentional
              about your food and lifestyle choices.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ivory/85">
              Your registration is complete. Join our official WhatsApp
              masterclass group to receive class updates, reminders and important
              information.
            </p>

            <div className="mt-9 flex flex-col items-center gap-4">
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.07em] text-forest shadow-[0_12px_30px_-14px_rgba(0,0,0,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#f0d9a8] sm:w-auto sm:text-[15px]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Join the WhatsApp masterclass group
                </a>
              ) : (
                <div className="w-full max-w-md rounded-xl border border-gold/40 bg-ivory/10 p-4 text-sm">
                  {process.env.NODE_ENV === "development"
                    ? "Dev notice: set WHATSAPP_GROUP_LINK in .env to show the group button."
                    : "The group link is being set up. Please check back in a few minutes."}
                </div>
              )}
              <p className="text-sm text-ivory/75">
                Save our WhatsApp number as <strong>{whatsapp.saveAsName}</strong>{" "}
                so you don’t miss important updates.
              </p>
            </div>
          </Container>
        </section>

        <section className="bg-ivory py-16 sm:py-20">
          <Container className="max-w-3xl">
            <h2 className="text-center font-serif text-3xl font-semibold text-forest">
              What to do next
            </h2>

            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-lg font-semibold text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-forest">
                      {s.title}
                    </h3>
                    <p className="mt-1 leading-relaxed text-forest/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {bonus.enabled && (
              <p className="mt-10 rounded-xl bg-white p-5 text-forest/85 ring-1 ring-forest/10">
                <strong className="text-forest">Your free bonus:</strong>{" "}
                {bonus.title}. {learning.bonus.delivery}
              </p>
            )}

            <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-relaxed text-forest/75">
              Please note: when you join the WhatsApp group, your phone number may
              be visible to other group members.
            </p>

            <p className="mt-10 text-center">
              <Link href="/" className="text-sm font-semibold text-leaf underline">
                Back to the home page
              </Link>
            </p>
          </Container>
        </section>
      </main>
    </>
  );
}