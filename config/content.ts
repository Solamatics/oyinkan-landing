// Editable page content. Anything in [square brackets] needs YOUR input before launch.

export const content = {
  // Put image files in /public/images and set the path here, e.g. "/images/founder.jpg".
  // Leave "" to show a labelled placeholder.
  images: {
    founderHero: "",
    storyKitchen: "",
  },

  readings: {
    before: "345",
    after: "86–95",
    period: "Approximately two months apart",
    unit: "[CONFIRM UNIT, e.g. mg/dL]",
    conditions: "[CONFIRM TESTING CONDITIONS, e.g. fasting or random]",
  },

  story: {
    paragraphs: [
      "My blood sugar readings once stood at 345. A little over two months later, they were sitting in a steady range of 86 to 95.",
      "I did not get there by chasing a miracle. I got there by paying attention to what I ate, how I cooked, what I bought at the market and how I lived each day. Along the way, I also explored herbs and learned what I could about them, including what the evidence says and what to be careful about.",
      "[ADD YOUR OWN WORDS HERE: one or two sentences about the moment or season that pushed you to change. Write only what is true for you. Delete this box if you prefer not to include it.]",
      "That journey changed my relationship with food. The kitchen stopped being just the place where meals happen. It became the place where I made small, deliberate choices, one meal at a time.",
      "OYINKAN was born from that experience. It started as a way to share what I had learned and has grown into a space for people who want to live more intentionally, with food and habits rooted in nature.",
      "In this free masterclass, I will share the changes I made, the lessons I learned and the questions I believe are worth asking before you begin. My story is my own and it is not a promise of results, but I hope it gives you a clearer place to start.",
    ],
  },

  audience: [
    {
      title: "Diagnosed or borderline",
      text: "You have been diagnosed with diabetes or prediabetes and want to understand your daily food and lifestyle choices better.",
    },
    {
      title: "Young and intentional",
      text: "You are a young adult who feels fine today and wants to be intentional about your health before anything goes wrong.",
    },
    {
      title: "It runs in your family",
      text: "You have seen diabetes in your family and you do not want to simply wait and see.",
    },
    {
      title: "Told to change, not shown how",
      text: "You have been advised to change your diet, but nobody has shown you where to begin.",
    },
    {
      title: "Healthy choices feel hard",
      text: "You know what you should be eating, yet making better choices consistently is a struggle.",
    },
    {
      title: "Curious about natural foods and herbs",
      text: "You want honest information about herbs and natural foods, not hype.",
    },
    {
      title: "You love Nigerian food",
      text: "You want to keep enjoying your favourite Nigerian meals while making better choices.",
    },
    {
      title: "Caring for someone",
      text: "A loved one is living with diabetes and you want to support them with food they will actually eat.",
    },
  ],
} as const;