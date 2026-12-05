import { ArrowUpRight, Mail, MapPin } from "lucide-react"
import { profile, socials, stats } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { Reveal } from "@/components/reveal"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -top-40 left-1/2 h-[26rem] w-[40rem] -translate-x-1/2 animate-aurora rounded-full bg-brand/15 blur-3xl" />
      <div className="absolute top-24 -right-16 size-64 rounded-full bg-brand-2/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-16 size-56 rounded-full bg-spice/10 blur-3xl" />
    </div>
  )
}

export function Hero() {
  const [first, second, third] = profile.headline

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20"
    >
      <HeroBackground />

      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <Avatar className="size-12 shrink-0 ring-1 ring-border/70">
                <AvatarFallback className="bg-foreground font-display text-base italic text-background">
                  {profile.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <h1 className="text-base leading-snug font-medium tracking-tight">
                  {profile.name}
                </h1>
                <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm leading-snug text-muted-foreground">
                  {profile.role}
                  <span className="text-border">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3 shrink-0" />
                    {profile.location}
                  </span>
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              {profile.availability}
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-10 text-balance text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-[2.85rem]">
            {first} {second}{" "}
            <span className="font-display text-gradient italic">{third}</span>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-6 max-w-2xl space-y-4 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            <p>{profile.description}</p>
            <p>
              I build products, not just features — sitting close enough to the
              user to know what matters, and technical enough to ship it myself.
            </p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 gap-2 rounded-full px-5 text-sm"
              )}
            >
              View selected work
              <ArrowUpRight data-icon="inline-end" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 gap-2 rounded-full px-5 text-sm"
              )}
            >
              <Mail data-icon="inline-start" />
              Get in touch
            </a>
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex items-center gap-4">
            <nav aria-label="Social links" className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "size-9 rounded-full text-muted-foreground transition-colors hover:text-foreground"
                  )}
                >
                  <BrandIcon name={social.icon} />
                </a>
              ))}
            </nav>
            <svg
              aria-hidden
              className="h-px w-full overflow-visible text-muted-foreground opacity-60 max-sm:hidden"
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
          </div>
        </Reveal>

        <Reveal delay={320}>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/50 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-background/70 px-4 py-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-xl font-medium tracking-tight">
                  {stat.value}
                </dd>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>

        <p className="mt-8 font-mono text-[11px] tracking-wide text-muted-foreground">
          {profile.location} — working worldwide
        </p>
      </div>
    </section>
  )
}
