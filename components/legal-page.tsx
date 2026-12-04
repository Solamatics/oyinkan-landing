import { Footer } from "@/components/footer";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bg-forest">
        <Container className="flex h-16 items-center">
          <Link href="/" aria-label="Home">
            <Logo tone="light" />
          </Link>
        </Container>
      </header>

      <main className="bg-ivory py-14 sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="font-serif text-4xl font-semibold text-forest sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 rounded-xl border-2 border-dashed border-clay/40 bg-gold/15 p-4 text-sm text-clay">
            Starter draft. Fill in the [bracketed] details and have a Nigerian
            lawyer review this page before you launch. Delete this box once done.
          </p>
          <div className="mt-8 space-y-4 leading-relaxed text-forest/85 [&_a]:font-semibold [&_a]:text-leaf [&_a]:underline [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-forest [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}