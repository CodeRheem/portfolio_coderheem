import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
} from "@phosphor-icons/react/dist/ssr"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const details = [
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Usually within 24 hours",
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-12 sm:py-28">
      {/* Soft, slowly drifting colour fields — the only motion in this section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_62%_55%_at_50%_35%,black,transparent)]" />
        <div className="animate-blob absolute -top-32 left-[calc(50%-24rem)] size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--primary)_32%,transparent),transparent_68%)] blur-[80px]" />
        <div className="animate-blob absolute top-24 left-[calc(50%+1rem)] size-[28rem] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--tertiary)_36%,transparent),transparent_68%)] blur-[90px] [animation-delay:-6s] [animation-duration:24s]" />
        <div className="animate-blob absolute -bottom-28 left-[calc(50%-14rem)] size-[26rem] rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--secondary)_55%,transparent),transparent_70%)] blur-[96px] [animation-delay:-12s] [animation-duration:28s]" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Mobile: a single composer card. Desktop: open, two-column spread */}
        <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/60 px-4 py-6 shadow-[0_28px_60px_-44px_rgba(18,34,24,0.55)] backdrop-blur-sm sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
          {/* Centered invitation */}
          <Reveal>
            <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
              <div className="eyebrow flex items-center gap-2.5 text-muted-foreground">
                <span className="text-tertiary">04</span>
                <span className="h-px w-6 bg-tertiary/50" />
                Contact
              </div>
              <h2 className="mt-4 font-heading text-[2.15rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[3.6rem]">
                Have an idea?{" "}
                <span className="font-display font-normal tracking-[-0.01em] text-primary italic">
                  Let&apos;s make it real.
                </span>
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                Open to frontend, fintech, and product conversations. Tell me
                what you&apos;re building — or reach out directly.
              </p>
              <div className="relative isolate mt-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-foreground/80 uppercase backdrop-blur sm:mt-6">
                <span
                  aria-hidden
                  className="animate-halo pointer-events-none absolute inset-0 rounded-full border border-primary/45 blur-[0.5px]"
                />
                <span
                  aria-hidden
                  className="animate-halo pointer-events-none absolute inset-0 rounded-full border border-tertiary/45 blur-[0.5px] [animation-delay:1.8s]"
                />
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-tertiary opacity-60 blur-[1px]" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                </span>
                {profile.availability}
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-7 sm:mt-16 sm:gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            {/* Direct lines */}
            <Reveal delay={100}>
              <div className="flex h-full flex-col">
                <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                  Prefer email?
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="group mt-2.5 flex max-w-full items-start gap-2 self-start sm:mt-3"
                >
                  <span className="font-heading min-w-0 text-[15px] leading-tight font-semibold tracking-[-0.03em] break-words underline decoration-primary/30 decoration-2 underline-offset-[6px] transition-colors duration-300 group-hover:text-primary group-hover:decoration-tertiary min-[380px]:text-base sm:text-2xl lg:text-[1.3rem]">
                    {profile.email}
                  </span>
                  <ArrowUpRight
                    weight="bold"
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <ul className="mt-6 border-t border-border/80 sm:mt-9">
                  {details.map((detail) => {
                    const row = (
                      <>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border/70 bg-card/70 text-primary transition-colors duration-300 group-hover:border-tertiary/50 group-hover:bg-tertiary/10 group-hover:text-tertiary">
                          <detail.icon weight="duotone" className="size-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                            {detail.label}
                          </span>
                          <span className="mt-0.5 block text-sm font-medium break-words text-foreground">
                            {detail.value}
                          </span>
                        </span>
                        {detail.href ? (
                          <ArrowUpRight
                            weight="bold"
                            aria-hidden
                            className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-tertiary"
                          />
                        ) : null}
                      </>
                    )

                    return (
                      <li
                        key={detail.label}
                        className="border-b border-border/80"
                      >
                        {detail.href ? (
                          <a
                            href={detail.href}
                            className="group flex items-center gap-4 py-3.5 sm:py-4"
                          >
                            {row}
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 py-3.5 sm:py-4">
                            {row}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-6 flex items-center gap-2.5 sm:mt-7">
                  <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                    Elsewhere
                  </span>
                  <span className="h-px flex-1 bg-border/80" />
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
            </Reveal>

            {/* Underlined editorial form — no card wrapper on desktop */}
            <Reveal delay={180}>
              <div>
                <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em]">
                  Start a conversation
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Fill in the details and I&apos;ll be in touch.
                </p>
                <div className="mt-5 sm:mt-7">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
