import {
  ArrowUpRight,
  Clock,
  EnvelopeSimple,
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
    icon: EnvelopeSimple,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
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
    <section id="contact" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="card-bezel">
            <div className="relative overflow-hidden rounded-xl border border-border/40 bg-card p-6 sm:p-8">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
                <div className="absolute -top-24 -right-20 size-72 rounded-full bg-secondary/50 blur-3xl" />
                <div className="absolute -bottom-24 -left-20 size-64 rounded-full bg-primary/10 blur-3xl" />
              </div>

              <div className="relative grid grid-cols-1 gap-9 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                    <span className="size-1.5 rounded-full bg-primary" />
                    Contact
                  </div>
                  <h2 className="font-heading mt-3 text-balance text-2xl leading-tight font-medium tracking-tight sm:text-3xl">
                    Have an idea?{" "}
                    <span className="font-display text-primary italic">
                      Let&apos;s make it real.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
                    Open to frontend, fintech, and product conversations. Tell me
                    what you&apos;re building.
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                    </span>
                    {profile.availability}
                  </div>

                  <div className="mt-6 space-y-2.5">
                    {details.map((detail) => {
                      const content = (
                        <>
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/70 bg-background/70 text-primary">
                            <detail.icon className="size-3.5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                              {detail.label}
                            </span>
                            <span className="block break-words text-sm font-medium">
                              {detail.value}
                            </span>
                          </span>
                          {detail.href ? (
                            <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                          ) : null}
                        </>
                      )

                      return detail.href ? (
                        <a
                          key={detail.label}
                          href={detail.href}
                          className="group flex items-center gap-3"
                        >
                          {content}
                        </a>
                      ) : (
                        <div key={detail.label} className="flex items-center gap-3">
                          {content}
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-6 flex items-center gap-2">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "icon" }),
                          "size-9 rounded-full border-border/70 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                        )}
                      >
                        <BrandIcon name={social.icon} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 rounded-xl border border-border/50 bg-background/70 p-5 sm:p-6">
                  <div className="mb-4">
                    <h3 className="font-heading text-sm font-medium">
                      Start a conversation
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Fill in the form and I&apos;ll be in touch.
                    </p>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
