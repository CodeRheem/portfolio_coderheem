import {
  Briefcase,
  EnvelopeSimple,
  SquaresFour,
  User,
} from "@phosphor-icons/react/dist/ssr"

export const siteNav = [
  { id: "work", index: "01", label: "Work", href: "#work", icon: SquaresFour },
  {
    id: "experience",
    index: "02",
    label: "Experience",
    href: "#experience",
    icon: Briefcase,
  },
  { id: "about", index: "03", label: "About", href: "#about", icon: User },
  {
    id: "contact",
    index: "04",
    label: "Contact",
    href: "#contact",
    icon: EnvelopeSimple,
  },
] as const
