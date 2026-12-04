import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy | OYINKAN" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>Last updated: [DATE]</p>

      <h2>Who we are</h2>
      <p>
        This page explains how {siteConfig.brand.name}, operated by [LEGAL
        BUSINESS NAME], [ADDRESS], handles your personal information when you
        register for our free masterclass. Contact: {siteConfig.contact.email}.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Your first name and WhatsApp phone number.</li>
        <li>Your consent choices and when you made them.</li>
        <li>
          Which link brought you here (for example TikTok, Instagram or
          Facebook), so we know which channels work.
        </li>
      </ul>
      <p>
        We do not ask for medical information, diagnoses or blood sugar readings,
        and we ask you not to send them to us.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To register you and send class updates and reminders on WhatsApp.</li>
        <li>
          If you tick the optional box, to send OYINKAN wellness tips, product
          updates and offers.
        </li>
      </ul>
      <p>
        We rely on your consent. You can withdraw it at any time by messaging us,
        or by leaving the WhatsApp group and asking us to stop contacting you.
      </p>

      <h2>The WhatsApp group</h2>
      <p>
        If you join the class WhatsApp group, your phone number may be visible to
        other group members. Join only if you are comfortable with that.
      </p>

      <h2>Cookies and ad measurement</h2>
      <p>
        If you accept, we use Meta and TikTok pixels to measure how our ads
        perform. They record only that a registration happened. They do not
        receive your name, phone number or any health information. If you
        decline, these tools are not loaded.
      </p>

      <h2>Who we share it with</h2>
      <p>
        Only service providers that help us run this page and class, such as our
        hosting and database providers and WhatsApp. If you accept cookies, Meta
        and TikTok receive the generic registration event described above. We do
        not sell your information.
      </p>

      <h2>How long we keep it</h2>
      <p>[STATE HOW LONG, for example 12 months after the masterclass].</p>

      <h2>Your rights</h2>
      <p>
        Under the Nigeria Data Protection Act, you can ask to see, correct or
        delete your information, withdraw consent, and object to marketing. You
        can also complain to the Nigeria Data Protection Commission. To use any
        of these rights, email {siteConfig.contact.email}.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy and will change the date above when we do.</p>
    </LegalPage>
  );
}