import { ArrowUpRight } from "lucide-react"
import { experience } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const highlights = [
  { value: "2", label: "Production products" },
  { value: "3", label: "Years building" },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Experience"
                title={
                  <>
                    A track record of{" "}
                    <span className="font-display text-gradient italic">
                      shipping
                    </span>
                  </>
                }
                description="Building production interfaces across marketplaces, fintech, and client work."
              />

              <dl className="mt-6 grid grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border/60 bg-card/50 p-3.5"
                  >
                    <dt className="sr-only">{item.label}</dt>
                    <dd className="font-mono text-2xl font-medium tracking-tight">
                      {item.value}
                    </dd>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </dl>

              <a
                href="#contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "mt-5 h-9 gap-2 rounded-full px-4 text-[13px]"
                )}
              >
                Let&apos;s work together
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </div>
          </Reveal>

          <ol className="relative space-y-8 border-l border-dashed border-border/70 pl-6">
            {experience.map((job, index) => (
              <li key={`${job.company}-${job.period}`} className="relative">
                <span className="absolute top-1.5 -left-[2rem] grid size-4 place-items-center rounded-full border border-border bg-background">
                  <span className="size-1.5 rounded-full bg-brand" />
                </span>
                <Reveal delay={index * 100}>
                  <div className="group">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                        {job.period}
                      </p>
                      <span className="text-[11px] text-muted-foreground">
                        {job.location}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-base font-medium tracking-tight">
                        {job.role}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        @ {job.company}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {job.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.highlights.map((highlight) => (
                        <Badge
                          key={highlight}
                          variant="outline"
                          className="rounded-full text-[11px] font-normal"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
