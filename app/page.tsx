import { AnnouncementBar } from "@/components/announcement-bar";
import { Footer } from "@/components/footer";
import { RegistrationProvider } from "@/components/registration-provider";
import { Audience } from "@/components/sections/audience";
import { Bonus } from "@/components/sections/bonus";
import { Discover } from "@/components/sections/discover";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { FomoStrip } from "@/components/sections/fomo-strip";
import { Hero } from "@/components/sections/hero";
import { Host } from "@/components/sections/host";
import { RegisterSection } from "@/components/sections/register-section";
import { Story } from "@/components/sections/story";
import { Struggles } from "@/components/sections/struggles";
import { Urgency } from "@/components/sections/urgency";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";

export default function Home() {
  return (
    <RegistrationProvider>
      <AnnouncementBar />
      <main>
        <Hero />
        <Story />
        <Audience />
        <Struggles />
        <Discover />
        <FomoStrip />
        <Bonus />
        <Host />
        <Urgency />
        <RegisterSection />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCTA />
    </RegistrationProvider>
  );
}