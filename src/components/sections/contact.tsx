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

/** Slowly spinning type stamp, drawn in-house so the contact intro has its own voice. */
function HelloStamp() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className="size-full">
      <defs>
        <path
          id="contact-stamp-path"
          d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
        />
      </defs>
      <g className="origin-center animate-[spin_30s_linear_infinite]">
        <text className="fill-current font-mono text-[9.5px] font-semibold uppercase">
          <textPath
            href="#contact-stamp-path"
            startOffset="0"
            textLength="282"
            lengthAdjust="spacing"
          >
            SAY HELLO ✦ LET&apos;S TALK ✦ SAY HELLO ✦ LET&apos;S TALK ✦
          </textPath>
        </text>
      </g>
      <path
        d="M60 47.5 L63.6 56.4 L72.5 60 L63.6 63.6 L60 72.5 L56.4 63.6 L47.5 60 L56.4 56.4 Z"
        fill="currentColor"
      />
      <circle cx="60" cy="60" r="2.4" className="fill-background" />
    </svg>
  )
}

/** Hand-drawn six-arm bloom that gently drifts beside the heading. */
function BloomDoodle() {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden className="size-full">
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        <path d="M36 36C33 28 33 18 35 9" />
        <path d="M36 36C44 31 52 25 59 22" />
        <path d="M36 36C45 40 53 46 60 50" />
        <path d="M36 36C39 44 39 54 37 63" />
        <path d="M36 36C28 41 20 46 12 50" />
        <path d="M36 36C28 31 20 25 13 21" />
      </g>
      <circle
        cx="36"
        cy="36"
        r="5"
        className="fill-background"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  )
}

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
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_62%_55%_at_50%_35%,black,transparent)]" />
        <div className="absolute top-1/3 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-secondary/25 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Centered invitation */}
        <Reveal>
          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <span
              aria-hidden
              className="absolute top-4 -left-24 hidden size-[6.75rem] text-primary/60 lg:block"
            >
              <HelloStamp />
            </span>
            <span
              aria-hidden
              className="animate-drift absolute -right-10 bottom-0 hidden size-[4.5rem] text-primary/55 lg:block"
            >
              <BloomDoodle />
            </span>

            <div className="eyebrow flex items-center gap-2.5 text-muted-foreground">
              <span className="text-primary">04</span>
              <span className="h-px w-6 bg-primary/50" />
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
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-foreground/80 uppercase backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              {profile.availability}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 sm:mt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* Direct lines */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col">
              <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Prefer email?
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-3 flex max-w-full items-start gap-2 self-start"
              >
                <span className="font-heading min-w-0 text-[15px] leading-tight font-semibold tracking-[-0.03em] break-words underline decoration-primary/30 decoration-2 underline-offset-[6px] transition-colors duration-300 group-hover:text-primary group-hover:decoration-primary min-[380px]:text-base sm:text-2xl lg:text-[1.3rem]">
                  {profile.email}
                </span>
                <ArrowUpRight
                  weight="bold"
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <ul className="mt-9 border-t border-border/80">
                {details.map((detail) => {
                  const row = (
                    <>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border/70 bg-card/70 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-secondary/60">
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
                          className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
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
                          className="group flex items-center gap-4 py-4"
                        >
                          {row}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 py-4">
                          {row}
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>

              <div className="mt-7 flex items-center gap-2.5">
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
                      "text-muted-foreground hover:border-primary/40 hover:text-primary"
                    )}
                  >
                    <BrandIcon name={social.icon} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Underlined editorial form — no card wrapper */}
          <Reveal delay={180}>
            <div>
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em]">
                Start a conversation
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Fill in the details and I&apos;ll be in touch.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
