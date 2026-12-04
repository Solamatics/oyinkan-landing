// Central configuration. Edit values here; every section reads from this file.

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  brand: {
    name: "OYINKAN",
    tagline: "Inspired by Nature. Rooted in Experience.",
    // TODO: place your logo files in /public and update these paths
    logoLight: "/logo-light.svg", // for dark backgrounds
    logoDark: "/logo-dark.svg", // for light backgrounds
  },

  seo: {
    title: "High Blood Sugar Has No Age Limit | Free Masterclass by OYINKAN",
    description:
      "Join a free live WhatsApp masterclass. Hear my personal wellness journey and learn practical food and lifestyle habits. Educational only, not medical advice.",
    ogImage: "/og.jpg", // TODO: 1200x630 image
  },

  masterclass: {
    title: "High Blood Sugar Has No Age Limit!",
    // TODO: confirm. ISO format with the +01:00 offset (West Africa Time).
    startISO: "2026-12-12T19:00:00+01:00",
    platformLabel: "Online via WhatsApp",
    paidProgramme: {
      name: "30-Day Lifestyle Education Programme",
      priceLabel: "₦15,000",
    },
  },

  registration: {
    // TODO: confirm. The countdown and the server both use this exact moment,
    // so a refresh can never reset it.
    // deadlineISO: "2026-12-11T20:00:00+01:00",
    deadlineISO: "2026-12-11T20:00:00+01:00",
    capacity: {
      max: 100,
      // Set to true ONLY if registration will genuinely close at `max`.
      // When true, the API refuses new sign-ups once the real count hits max.
      enforce: true,
      // Shows the real number of seats left, taken from the database.
      // It stays hidden until the count is known. Nothing is ever invented.
      showSeatsLeft: true,
    },
  },

  bonus: {
    // Flip to false until the checklist is ready to distribute.
    enabled: true,
    title: "The Healthy Nigerian Kitchen Shopping Checklist",
  },

  whatsapp: {
    // Create the group in WhatsApp > Invite via link, then paste it in .env.local
    groupLink: process.env.NEXT_PUBLIC_WHATSAPP_GROUP_LINK ?? "",
    saveAsName: "OYINKAN Wellness",
  },

  contact: {
    // TODO: replace placeholders
    email: "hello@oyinkan.com",
    phone: "+234 000 000 0000",
  },

  social: {
    // TODO: replace with your real profiles. Leave "" to hide an icon.
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/@",
    facebook: "https://facebook.com/",
  },

  tracking: {
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
    tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID ?? "",
  },

  legal: {
    privacyUrl: "/privacy", // TODO: add your policy pages
    termsUrl: "/terms",
  },
} as const;

export type SiteConfig = typeof siteConfig;