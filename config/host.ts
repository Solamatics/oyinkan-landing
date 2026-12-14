export const host = {
  name: "Kanyinsola Afikode",
  title: "Founder of OYINKAN",
  // Put your photo in /public/images and set the path, e.g. "/images/host.jpg"
  image: "/images/oyinkan.jpeg",
  // Only fill this if you hold verified qualifications (e.g. "Registered Dietitian").
  // Leave empty otherwise. If you add credentials, also edit the disclaimer below.
  credentials: "",
  bio: [
    "OYINKAN was born from my personal wellness journey and my passion for helping people make more intentional food and lifestyle choices.",
    "What I share comes from lived experience: changing how I eat, cook, shop and live, and exploring herbs with curiosity and care.",
  ],
} as const;

export const urgency = {
  // CONFIRM both reasons are genuinely true for you before launch, then edit freely.
  // {max} is replaced with the capacity from config/site.ts.
  deadlineReason:
    "Registration closes on a fixed date so that everyone receives the class details and reminders in good time.",
  capacityReason:
    "I am keeping this first class to {max} people so it stays personal and there is real time for your questions.",
} as const;