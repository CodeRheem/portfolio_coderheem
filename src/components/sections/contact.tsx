import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const details = [
  {
    icon: Mail,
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
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="card-bezel">
            <div className="relative overflow-hidden rounded-xl border border-border/40 bg-card p-6 sm:p-10">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
                <div className="absolute -top-24 -right-20 size-72 rounded-full bg-brand/10 blur-3xl" />
                <div className="absolute -bottom-24 -left-20 size-64 rounded-full bg-brand-2/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/3 size-40 rounded-full bg-spice/10 blur-3xl" />
              </div>

              <div className="relative grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                    <span className="size-1.5 rounded-full bg-brand" />
                    Contact
                  </div>
                  <h2 className="mt-3 text-balance text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                    Have an idea?{" "}
                    <span className="font-display text-gradient italic">
                      Let&apos;s make it real.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
                    I&apos;m open to conversations about frontend, fintech, and
                    interesting products. Tell me what you&apos;re building and
                    let&apos;s figure out how I can help — no pressure, no
                    jargon.
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-brand" />
                    </span>
                    {profile.availability}
                  </div>

                  <div className="mt-7 space-y-3">
                    {details.map((detail) => {
                      const content = (
                        <>
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border/70 bg-background/70 text-brand">
                            <detail.icon className="size-4" />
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
                            <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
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

                  <div className="mt-7 flex items-center gap-2">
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

                <div className="rounded-xl border border-border/50 bg-background/70 p-5">
                  <div className="mb-4">
                    <h3 className="text-sm font-medium">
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
