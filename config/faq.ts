import { siteConfig } from "@/config/site";

export interface FaqItem {
  q: string;
  a: string;
}

export function getFaqs(): FaqItem[] {
  const { paidProgramme } = siteConfig.masterclass;

  return [
    {
      q: "Is the masterclass really free?",
      a: `Yes. The masterclass is completely free to attend. At the end, I will introduce an optional paid ${paidProgramme.name} (${paidProgramme.priceLabel}). You are under no obligation to join it.`,
    },
    {
      q: "Who can attend the masterclass?",
      a: "Any adult who wants to be more intentional about their food and lifestyle choices. That includes people living with diabetes or prediabetes, young adults, people with a family history of diabetes, and anyone caring for a loved one. The examples are rooted in Nigerian food and everyday life.",
    },
    {
      q: "Can I attend if I have not been diagnosed with diabetes?",
      a: "Yes. You do not need a diagnosis. This class is for anyone who wants to be more informed about food and lifestyle choices, at any age.",
    },
    {
      q: "Do I need to purchase any OYINKAN products?",
      a: "No. You do not need to buy any OYINKAN product to register for or attend this class. The masterclass is about education and sharing my personal experience.",
    },
    {
      q: "Will you talk about herbs and natural foods?",
      a: "Yes. I will share my own experience exploring herbs and natural foods, including what I have learned about the evidence and the safety questions to ask first, especially if you take medication. I will not claim that any herb or food treats, reverses or cures diabetes.",
    },
    {
      q: "Where will the class take place?",
      a: "Online, on WhatsApp. After you register, you will be taken to a page with a button to join the official class WhatsApp group. All you need is your phone and an internet connection.",
    },
    {
      q: "Will I need to stop taking my medication?",
      a: "No. Please do not stop, reduce or change any prescribed medication because of anything you hear in this class. Speak to your doctor or pharmacist before making changes to your treatment, your diet or before using any herb.",
    },
    {
      q: "Will there be a paid programme after the free class?",
      a: `Yes, and it is entirely optional. At the end of the free class, I will introduce a ${paidProgramme.name} for ${paidProgramme.priceLabel}. You can attend the free class, learn what you came to learn, and decide for yourself.`,
    },
    {
      q: "Is this medical advice?",
      a: "No. The masterclass is for education only. It does not diagnose, treat, reverse or cure diabetes or any other condition, and it is not a substitute for professional medical care. What I share is my personal experience, and results are different for everyone.",
    },
    {
      q: "What information do you collect from me?",
      a: "Only your first name and WhatsApp number, plus your consent choices. We never ask for medical information, diagnoses or blood sugar readings. Your number is used to send class updates, and wellness tips and offers only if you tick the optional box. When you join the class WhatsApp group, your number may be visible to other members. Please see the privacy policy linked in the footer.",
    },
  ];
}