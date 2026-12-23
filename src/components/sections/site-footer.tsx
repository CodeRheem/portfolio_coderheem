import Image from "next/image"
import { ArrowUpRight, Heart } from "lucide-react"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { LocalTime } from "@/components/local-time"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Case Study", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About Me", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: profile.resumeUrl, external: true },
]

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="relative size-9 overflow-hidden rounded-full bg-secondary ring-2 ring-secondary">
                <Image
                  src={profile.avatar}
                  alt=""
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <span className="text-sm font-semibold tracking-tight">
                {profile.brand}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {profile.role} crafting thoughtful, high-performance web
              experiences.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "size-9 rounded-full text-muted-foreground hover:text-foreground"
                )}
              >
                <BrandIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <svg
          aria-hidden
          className="my-8 h-px w-full overflow-visible text-muted-foreground opacity-60"
        >
          <line
            x1="0"
            y1="0"
            x2="100%"
            y2="0"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 4"
            strokeOpacity="0.35"
          />
        </svg>

        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}
          </p>
          <p className="flex items-center gap-1.5">
            Built with Next.js, Tailwind CSS &amp; GSAP
            <Heart className="size-3.5 fill-primary text-primary" />
          </p>
          <p className="flex items-center gap-3">
            <span>
              {profile.location} · <LocalTime />
            </span>
            <a
              href="#home"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              Top
              <ArrowUpRight className="size-3.5 rotate-[-45deg]" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
