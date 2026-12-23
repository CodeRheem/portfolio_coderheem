export const profile = {
  name: "Abdulrahman Ibraheem",
  brand: "coderheem",
  avatar: "/avatar.jpg",
  role: "Frontend Software Engineer",
  location: "Lagos, Nigeria",
  email: "ibraheemabdulrahman157@gmail.com",
  phone: "07085653296",
  availability: "Open to new opportunities",
  headline: ["Frontend engineer", "building products that", "feel effortless."],
  description:
    "I build fast, accessible products with React, Next.js, and TypeScript. Currently a frontend developer at Tap Inc and an intern at Tech and Hi.",
  resumeUrl: "/Abdulrahman_Ibraheem_Resume_Updated_v6.pdf",
} as const;

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/CodeRheem",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/coderheem1",
    icon: "linkedin",
  },
] as const;

export type SocialIcon = "github" | "linkedin";

export const stats = [
  { value: "2023", label: "Building since" },
  { value: "2025", label: "AltSchool alum" },
] as const;

export const projects = [
  {
    title: "Tap Inc",
    subtitle: "Instant-settlement checkout",
    description:
      "Identity-verified checkout for African social commerce — instant settlement, merchant trust badges, bank-grade security.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
    href: "https://usetap.vercel.app/",
    domain: "usetap.vercel.app",
    image: "/projects/tap.png",
    status: "Live",
    metric: "One-tap checkout",
  },
  {
    title: "Zaf Beauty",
    subtitle: "Skincare brand website",
    description:
      "Editorial storefront for a clean skincare label — product categories, favorites, cart, and WhatsApp consultations.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce"],
    year: "2026",
    href: "https://zafbeauty-store.vercel.app/",
    domain: "zafbeauty-store.vercel.app",
    image: "/projects/zaf.png",
    status: "Live",
    metric: "Full storefront",
  },
] as const;

export type SkillIcon = "code" | "server" | "wrench"

export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    icon: "code" as SkillIcon,
    blurb: "Interfaces that feel fast, accessible, and considered.",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    icon: "server" as SkillIcon,
    blurb: "APIs and data models that keep the product honest.",
    skills: [
      "RESTful APIs",
      "Supabase",
      "PostgreSQL",
      "SQL",
      "Authentication",
      "Storage",
      "Database fundamentals",
    ],
  },
  {
    id: "tools",
    label: "Tools & Practice",
    icon: "wrench" as SkillIcon,
    blurb: "The workflow and fundamentals behind shipping well.",
    skills: [
      "Git",
      "GitHub",
      "Responsive design",
      "UI implementation",
      "Agile development",
      "Debugging",
      "OOP",
      "Data structures",
    ],
  },
] as const;

export const experience = [
  {
    period: "Nov 2026 — Feb 2027",
    role: "Software Engineering Intern (SIWES)",
    company: "Tech and Hi",
    location: "Nigeria",
    description:
      "Building and testing private web apps with TypeScript, React, and Next.js — wiring UI to REST APIs and turning requirements into features.",
    highlights: ["TypeScript", "React", "Next.js", "Code review"],
  },
  {
    period: "Sep 2026 — Present",
    role: "Frontend Developer",
    company: "Tap Inc",
    location: "Nigeria",
    description:
      "Shipping responsive, accessible frontend features with React, Next.js, and TypeScript inside an Agile team.",
    highlights: ["React", "Next.js", "Accessibility", "Agile"],
  },
] as const;
