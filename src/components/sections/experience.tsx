import {
  ArrowUpRight,
  Briefcase,
} from "@phosphor-icons/react/dist/ssr"
import { experience } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-1/3 left-1/2 size-72 -translate-x-1/2 rounded-full bg-secondary/25 blur-3xl lg:left-1/4" />
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Experience"
                title={
                  <>
                    A track record of{" "}
                    <span className="font-display text-primary italic">
                      shipping
                    </span>
                  </>
                }
                description="Frontend work across fintech products and client teams."
              />

              <div className="mt-6 flex flex-col items-start gap-4">
                <a
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-10 gap-2 rounded-full border-border/70 px-5 text-sm"
                  )}
                >
                  Let&apos;s work together
                  <ArrowUpRight />
                </a>

                <div className="inline-flex items-center gap-2.5 rounded-full border border-border/70 bg-card/60 px-3.5 py-2 text-xs text-muted-foreground backdrop-blur">
                  <span className="relative flex size-1.5 shrink-0">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                  </span>
                  <span>
                    <span className="font-medium text-foreground">
                      {experience.length} roles
                    </span>{" "}
                    · fintech &amp; product
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <ol className="relative space-y-4 border-l border-dashed border-border/70 pl-6">
            {experience.map((job, index) => {
              const current = /present/i.test(job.period)
              return (
                <li key={`${job.company}-${job.period}`} className="relative">
                  <span className="absolute top-6 -left-[2rem] z-10 grid size-4 place-items-center rounded-full border border-border bg-background shadow-sm">
                    <span
                      className={cn(
                        "size-1.5 rounded-full bg-primary",
                        current && "animate-pulse"
                      )}
                    />
                  </span>

                  <Reveal delay={index * 100}>
                    <div className="group card-bezel transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[0_18px_40px_-30px_rgba(0,0,0,0.4)]">
                      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-card p-5 sm:p-6">
                        <span
                          aria-hidden
                          className="text-foreground/[0.045] font-display pointer-events-none absolute -top-2 right-4 text-5xl leading-none italic select-none sm:text-6xl"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="relative">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-full border border-border/60 bg-background/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                              {job.period}
                            </span>
                            {current ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[10px] font-medium text-secondary-foreground">
                                <span className="size-1.5 rounded-full bg-primary" />
                                Current
                              </span>
                            ) : null}
                            <span className="ml-auto text-[11px] text-muted-foreground">
                              {job.location}
                            </span>
                          </div>

                          <h3 className="font-heading mt-3 text-base font-medium tracking-tight sm:text-lg">
                            {job.role}
                          </h3>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Briefcase className="size-3.5 shrink-0 text-primary" />
                            {job.company}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                            {job.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {job.highlights.map((highlight) => (
                              <Badge
                                key={highlight}
                                variant="secondary"
                                className="rounded-full px-2.5 font-normal"
                              >
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
