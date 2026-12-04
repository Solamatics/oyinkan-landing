import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Terms of Participation | OYINKAN" };

export default function TermsPage() {
  const { paidProgramme } = siteConfig.masterclass;

  return (
    <LegalPage title="Terms of Participation">
      <p>Last updated: [DATE]</p>

      <h2>The masterclass</h2>
      <p>
        The masterclass is a free online educational session held on WhatsApp by{" "}
        {siteConfig.brand.name} ([LEGAL BUSINESS NAME]). By registering, you
        agree to these terms.
      </p>

      <h2>Who can take part</h2>
      <p>The class is for adults aged 18 and over.</p>

      <h2>Education only, not medical advice</h2>
      <p>
        The masterclass is for education only. It does not diagnose, treat,
        reverse or cure diabetes or any other condition, and it is not a
        substitute for professional medical care. The host shares personal
        experience and is not a medical professional.
      </p>

      <h2>Your medication</h2>
      <p>
        Do not stop, reduce or change any prescribed medication because of
        anything shared in the class. Speak to your doctor or pharmacist first,
        including before using any herb or supplement.
      </p>

      <h2>Personal experience and results</h2>
      <p>
        Experiences shared in the class are personal to the host. They are not
        guarantees, and individual results vary.
      </p>

      <h2>Optional paid programme</h2>
      <p>
        At the end of the free class, we will introduce an optional{" "}
        {paidProgramme.name} for {paidProgramme.priceLabel}. You are under no
        obligation to join. Separate terms will apply if you do.
      </p>

      <h2>Conduct in the WhatsApp group</h2>
      <p>
        Please be respectful. Do not share other members’ details, spam, promote
        other products or post medical advice. We may remove anyone who breaks
        these rules.
      </p>

      <h2>Materials</h2>
      <p>
        Class materials, including any checklist, are for your personal use and
        must not be resold or republished without permission.
      </p>

      <h2>Changes to the class</h2>
      <p>
        We may reschedule or change the class if we need to, and we will tell
        registered participants in the WhatsApp group.
      </p>

      <h2>Limits and governing law</h2>
      <p>
        [Have your lawyer add a limitation-of-liability clause.] These terms are
        governed by the laws of the Federal Republic of Nigeria.
      </p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
      </p>
    </LegalPage>
  );
}