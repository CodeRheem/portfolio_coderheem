import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { LogoMark } from "@/components/brand/logo-mark"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: profile.resumeUrl, external: true },
]

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60">
      <div className="mx-auto w-full max-w-5xl px-4 pt-14 pb-28 sm:px-6 md:pb-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#home"
              aria-label={`${profile.brand} — back to top`}
              className="group/logo inline-flex items-center gap-2.5"
            >
              <LogoMark className="size-9 transition-transform duration-500 ease-out group-hover/logo:-rotate-6 group-hover/logo:scale-105" />
              <span className="font-heading text-[17px] font-semibold tracking-[-0.035em]">
                {profile.brand}
                <span className="text-primary">.</span>
              </span>
            </a>
            <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
              {profile.role} crafting thoughtful, high-performance web
              experiences.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-5 gap-y-2.5"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-tertiary hover:underline"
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
                  "text-muted-foreground hover:border-tertiary/45 hover:text-tertiary"
                )}
              >
                <BrandIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div aria-hidden className="mt-12 flex justify-center overflow-hidden">
          <p className="font-heading w-full bg-gradient-to-b from-tertiary/40 via-foreground/15 to-transparent bg-clip-text text-center text-[clamp(3.75rem,16vw,11rem)] leading-[0.8] font-bold tracking-[-0.06em] whitespace-nowrap text-transparent select-none">
            {profile.brand}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}
          </p>
          <p className="flex items-center gap-3">
            <span>{profile.location}</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1 transition-colors hover:text-tertiary"
            >
              Back to top
              <ArrowUpRight
                weight="bold"
                className="size-3.5 rotate-[-45deg]"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
