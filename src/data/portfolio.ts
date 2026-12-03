export const profile = {
  name: "Abdulrahman Ibraheem",
  firstName: "Abdulrahman",
  brand: "coderheem",
  initials: "AI",
  role: "Frontend Software Engineer",
  location: "Lagos, Nigeria",
  email: "ibraheemabdulrahman157@gmail.com",
  phone: "07085653296",
  availability: "Open to new opportunities",
  headline: ["Frontend engineer", "building products that", "feel effortless."],
  description:
    "I'm a frontend-focused software engineer and Computer Science student building production interfaces with React, Next.js, and TypeScript. I currently work as a frontend developer at Tap Inc and intern at Tech and Hi.",
  resumeUrl: "/resume.pdf",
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

export type SocialIcon = "github" | "linkedin" | "x" | "instagram";

export const stats = [
  { value: "2", label: "Production products" },
  { value: "2", label: "Engineering roles" },
  { value: "2023", label: "Building since" },
  { value: "2025", label: "AltSchool Africa" },
] as const;

export const techStack = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Tailwind CSS",
  "shadcn/ui",
  "Supabase",
  "PostgreSQL",
  "Git",
  "GitHub",
  "HTML5",
  "CSS3",
] as const;

export type ProjectIcon =
  | "analytics"
  | "commerce"
  | "chat"
  | "ai"
  | "calendar"
  | "wallet";

export const projects = [
  {
    title: "Tap Inc",
    subtitle: "Instant-settlement checkout",
    description:
      "An identity-verified checkout platform for African social commerce, with instant settlement, merchant trust badges, and bank-grade security.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
    href: "https://usetap.vercel.app/",
    domain: "usetap.vercel.app",
    image: "/projects/tap.png",
    icon: "wallet" as ProjectIcon,
    status: "Live",
    metric: "One-tap checkout",
  },
  {
    title: "Zaf Beauty",
    subtitle: "Skincare brand website",
    description:
      "A brand website for a clean skincare label — an editorial storefront with product categories, favorites, cart, and WhatsApp consultations.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce"],
    year: "2026",
    href: "https://zafbeauty-store.vercel.app/",
    domain: "zafbeauty-store.vercel.app",
    image: "/projects/zaf.png",
    icon: "commerce" as ProjectIcon,
    status: "Live",
    metric: "Full storefront",
  },
] as const;

export type SkillIcon = "code" | "server" | "wrench";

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
      "Contributing to the design, development, and testing of web applications on private projects using TypeScript, React, and Next.js — integrating interfaces with RESTful APIs and learning how client requirements become features.",
    highlights: ["TypeScript", "React", "Next.js", "Code review"],
  },
  {
    period: "Sep 2026 — Present",
    role: "Frontend Developer",
    company: "Tap Inc",
    location: "Nigeria",
    description:
      "Building and maintaining frontend features with React, Next.js, and TypeScript. Collaborating with the frontend team on responsive, accessible UI and working within an Agile workflow with code reviews and sprint planning.",
    highlights: ["React", "Next.js", "Accessibility", "Agile"],
  },
] as const;

export const education = [
  {
    period: "Expected 2029",
    school: "Obafemi Awolowo University",
    location: "Ile-Ife, Osun State",
    detail: "B.Sc. Computer Science and Engineering — Current Level: 400",
  },
  {
    period: "Nov 2024 — Nov 2025",
    school: "AltSchool Africa",
    location: "Remote",
    detail: "Frontend Engineering Program",
  },
] as const;

export const interests = {
  title: "Football, always.",
  description:
    "When I'm not shipping interfaces, I'm watching the beautiful game. Arsenal first, everything else after — matchdays, tactical arguments, and late kickoffs included.",
  club: "Arsenal FC",
  honours: "Premier League Champions · 2025/26",
  tags: ["Arsenal FC", "Premier League", "Matchdays", "COYG"],
} as const;
