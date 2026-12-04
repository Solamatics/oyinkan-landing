import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { ThankYouContent } from "@/components/thank-you-content";
import { TrackRegistration } from "@/components/track-registration";

export const metadata: Metadata = {
  title: "You’re registered | OYINKAN",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <ThankYouContent />
      <Footer />
      <TrackRegistration />
    </>
  );
}