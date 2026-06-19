export const profile = {
  name: "Joel Sam Donkor",
  role: "Software Engineer",
  location: "Accra, Ghana",
  tagline:
    "I build production web & mobile apps — fintech and AI products live on the web, Google Play, and the App Store.",
  email: "donkorjoel203@gmail.com",
  github: "https://github.com/joeldonkor",
  linkedin: "https://www.linkedin.com/in/joel-sam-donkor-16a49a2b6",
};

export const about = {
  summary:
    "Software engineer and Computer Science student at KNUST (BSc, expected 2027) with a track record of shipping real products. I turn Figma designs into accessible, responsive interfaces, integrate REST and LLM APIs, and lead cross-functional teams. I care about performance, clean UI, and measurable user impact.",
  highlights: [
    { value: "6+", label: "Live products shipped" },
    { value: "2", label: "Apps on Play Store & App Store" },
    { value: "7", label: "Person team led (RAVON)" },
  ],
};

export const experience = [
  {
    role: "Software Engineer Intern",
    company: "Adawise Technologies",
    period: "Jan 2026 – Mar 2026",
    location: "Remote",
    points: [
      "Built and shipped the frontend of the Adawise savings app, now live on Google Play and the Apple App Store.",
      "Developed the mobile frontend and marketing website for Yura, a peer-to-peer money send/request product.",
      "Translated Figma designs into reusable React Native and web components in an Agile workflow.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Alle AI",
    period: "Aug 2025 – Dec 2025",
    location: "Remote",
    points: [
      "Built responsive, accessible React interfaces for production AI products from Figma designs.",
      "Integrated REST and LLM APIs to handle real-time/streaming responses reliably.",
      "Optimized rendering and asset loading (code-splitting, lazy loading) to improve performance.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Rx Health Info Systems",
    period: "Aug 2024 – Sep 2024",
    location: "Remote",
    points: [
      "Built the frontend of a responsive job-search web app with React and Tailwind CSS.",
      "Implemented job listings, search filters, and interactive UI to streamline search.",
      "Integrated backend APIs for real-time job and user data.",
    ],
  },
];

export const projects = [
  {
    title: "Adawise Savings App",
    role: "Software Engineer",
    blurb:
      "Mobile frontend of a fintech savings app, shipped to production on Google Play and the App Store.",
    tags: ["React Native", "Expo", "Fintech"],
    link: "https://play.google.com/store/apps/details?id=com.AdawiseTechnologiesLimited.Adawise",
    linkLabel: "Google Play",
    featured: true,
  },
  {
    title: "Yura — Send & Request Money",
    role: "Software Engineer",
    blurb:
      "Built the mobile app frontend and the marketing website for a peer-to-peer money transfer product.",
    tags: ["React Native", "Web", "Fintech"],
    link: "https://www.myyuraapp.com/",
    linkLabel: "Visit site",
    featured: true,
  },
  {
    title: "RAVON — Ride-Sharing App",
    role: "Project Manager & Software Engineer",
    blurb:
      "Led a 7-member team to build a real-time ride-sharing platform with live tracking and CI/CD pipelines.",
    tags: ["React Native", "Spring Boot", "WebSockets", "PostgreSQL"],
    link: "",
    linkLabel: "",
    featured: true,
  },
  {
    title: "GradApp",
    role: "Software Engineer",
    blurb:
      "University matching, mentor guidance, document creation, and application tracking in one platform.",
    tags: ["React", "Tailwind", "Firebase"],
    link: "https://www.gradappai.com/",
    linkLabel: "Live demo",
  },
  {
    title: "Mansa-to-Mansa",
    role: "Software Engineer",
    blurb:
      "Community platform connecting African students worldwide through mentorship and networking.",
    tags: ["React", "Tailwind", "Firebase"],
    link: "https://www.mansa-to-mansa.org/",
    linkLabel: "Live demo",
  },
  {
    title: "AI Prompt Engineer",
    role: "Software Engineer",
    blurb:
      "A prompt-enhancement tool for large language models with a clean, responsive interface.",
    tags: ["React", "Tailwind", "LLM APIs"],
    link: "https://ai-prompt-engineer-tnzm.vercel.app/",
    linkLabel: "Live demo",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "HTML5", "CSS3"] },
  { group: "Frameworks", items: ["React.js", "Next.js", "React Native (Expo)"] },
  { group: "Styling & Design", items: ["Tailwind CSS", "Figma", "Framer Motion", "UI/UX"] },
  { group: "Backend & Data", items: ["Node.js", "REST APIs", "Firebase", "WebSockets", "LLM APIs"] },
  { group: "Tools", items: ["Git/GitHub", "GitHub Actions", "Vercel", "Agile/Scrum"] },
];
