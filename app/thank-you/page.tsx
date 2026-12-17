import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Footer } from "@/components/footer";
import { ThankYouContent } from "@/components/thank-you-content";
import { TrackRegistration } from "@/components/track-registration";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export const metadata: Metadata = {
  title: "You’re registered | OYINKAN",
  robots: { index: false, follow: false },
};

async function Gate() {
  const store = await cookies();
  if (!verifySessionToken(store.get(SESSION_COOKIE)?.value)) {
    redirect("/");
  }

  return (
    <>
      <ThankYouContent groupLink={process.env.WHATSAPP_GROUP_LINK ?? ""} />
      <Footer />
      <TrackRegistration />
    </>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-forest" aria-busy="true" />}>
      <Gate />
    </Suspense>
  );
}