import type { ProjectProps } from "@/components/project-card"

export const projects: ProjectProps[] = [
  {
    title: "Ask the Handbook · AI Document Q&A",
    description:
      "Answers questions about a sample staff handbook and highlights the exact lines each answer came from. If the handbook doesn't cover something, it says so instead of guessing. 29 of 30 test questions passed, with each one asked three times, running on Cloudflare's free tier.",
    technologies: [
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "Workers AI",
      "Vectorize",
    ],
    repoUrl: "https://github.com/shamar-morrison/handbook-ai",
    liveUrl: "https://handbook-ai.shamar-webdev.workers.dev",
    imageUrl: "/ask-the-handbook.webp",
    categories: ["Full Stack"],
  },
  {
    title: "Second Look · AI Receipt Reader",
    description:
      "Receipt and invoice reader that knows when it's unsure. Two Workers AI models read each document, OCR confirms values on the page, and code checks the sums, so only genuinely doubtful fields get flagged. 119/120 fields correct on a 20-document test set, running on Cloudflare's free tier.",
    technologies: ["TypeScript", "Cloudflare Workers", "Workers AI", "OCR"],
    repoUrl: "https://github.com/shamar-morrison/second-look",
    liveUrl: "https://receipt-reader.shamar-webdev.workers.dev",
    imageUrl: "/second-look.webp",
    categories: ["Full Stack"],
  },
  {
    title: "Evolutionz · Gym Management Platform",
    description:
      "Built and maintain a full gym management PWA for an active client: PT payments, revenue reporting, trainer scheduling, and biometric access control via HikVision integration. Designed and shipped an automated invoicing system using a Cloudflare Worker with PDFShift and Brevo, removing manual billing entirely.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Cloudflare Workers"],
    repoUrl: undefined,
    liveUrl: undefined,
    imageUrl: "/evo.png",
    categories: ["Full Stack"],
  },
  {
    title: "Music API · Music Streaming Platform",
    description:
      "Music API provides a complete backend solution for managing a music streaming platform.",
    technologies: [
      "Node.js",
      "MongoDB",
      "Express.js",
      "Swagger",
      "Cloudinary",
      "TypeScript",
    ],
    repoUrl: "https://github.com/shamar-morrison/music-api",
    liveUrl: "https://music-api-dnrm.onrender.com",
    imageUrl: "/music-api.webp",
    categories: ["Backend APIs"],
  },
  {
    title: "ShowSeek · Movie & TV Show Tracker",
    description:
      "ShowSeek is a movie and TV tracker that allows users to discover, create and manage lists of movies and TV shows.",
    technologies: [
      "React Native",
      "TypeScript",
      "Firebase",
      "In-App Purchases",
    ],
    repoUrl: "https://github.com/shamar-morrison/show-seek",
    liveUrl: "https://show-seek.app/",
    imageUrl: "/showseek-mobile.png",
    categories: ["Mobile Apps"],
  },
  {
    title: "Recurr · Subscription Manager",
    description:
      "Recurr is a subscription manager that allows users to manage their subscriptions and track their expenses.",
    technologies: [
      "React Native",
      "TypeScript",
      "Firebase",
      "In-App Purchases",
    ],
    repoUrl: "https://github.com/shamar-morrison/recurr",
    liveUrl: "https://recurr.shamar.online",
    imageUrl: "/recurr-ss.png",
    categories: ["Mobile Apps"],
  },
]
