import { ArrowUpRight, Briefcase } from "@phosphor-icons/react/dist/ssr"
import { experience } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const orderedExperience = [...experience].sort(
  (a, b) => Number(/present/i.test(b.period)) - Number(/present/i.test(a.period))
)

const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Accessibility",
  "REST APIs",
  "Vue.js",
  "Supabase",
]

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 right-[-10%] size-[26rem] rounded-full bg-secondary/25 blur-3xl" />
        <div className="absolute bottom-10 left-[-12%] size-[22rem] rounded-full bg-secondary/15 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow flex items-center gap-2.5 text-muted-foreground">
                <span className="text-tertiary">02</span>
                <span className="h-px w-6 bg-tertiary/50" />
                Experience
              </div>
              <h2 className="mt-4 font-heading text-3xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-[2.75rem]">
                A track record of{" "}
                <span className="font-display font-normal tracking-[-0.01em] text-primary italic">
                  shipping
                </span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                Frontend work across fintech products and client teams.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <a href="#contact" className={buttonVariants({ size: "lg" })}>
                Let&apos;s work together
                <ArrowUpRight
                  weight="bold"
                  className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                />
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                </span>
                {orderedExperience.length} roles · fintech &amp; product
              </span>
            </div>
          </Reveal>
        </div>

        {/* Career ledger — vertical timeline on mobile, ruled rows on desktop */}
        <ol className="relative mt-10 ml-2.5 border-l border-tertiary/35 pl-5 sm:mt-16 sm:ml-0 sm:border-b sm:border-l-0 sm:border-border/80 sm:pl-0">
          {orderedExperience.map((job, index) => {
            const current = /present/i.test(job.period)

            return (
              <li key={`${job.company}-${job.period}`} className="group">
                <Reveal delay={index * 100}>
                  <div className="relative grid gap-3 border-border/80 py-6 sm:grid-cols-[9.5rem_1fr] sm:gap-8 sm:border-t sm:py-9 lg:grid-cols-[11rem_1fr_5rem] lg:gap-12">
                    <span
                      aria-hidden
                      className="absolute top-[27px] -left-[24.5px] size-[9px] rounded-full border border-tertiary/70 bg-background transition-transform duration-500 group-hover:scale-125 sm:top-[-5px] sm:left-0"
                    >
                      <span
                        className={cn(
                          "absolute inset-[2px] rounded-full bg-primary",
                          current && "animate-pulse"
                        )}
                      />
                    </span>

                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-[0.1em] text-muted-foreground uppercase">
                        {job.period}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        {current ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-secondary-foreground uppercase">
                            <span className="size-1.5 rounded-full bg-primary" />
                            Current
                          </span>
                        ) : null}
                        <span className="text-[11px] text-muted-foreground">
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-primary sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-primary">
                        <Briefcase
                          weight="duotone"
                          aria-hidden
                          className="size-4 shrink-0"
                        />
                        {job.company}
                      </p>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                        {job.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {job.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="rounded-full border border-border/80 bg-card/60 px-2.5 py-1 text-[11px] font-medium text-foreground/80"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span
                      aria-hidden
                      className="font-display hidden text-5xl leading-none text-tertiary/35 italic select-none lg:block lg:text-right lg:text-6xl"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>

        {/* Skills ticker — gives the section a footer rhythm */}
        <div
          aria-hidden
          className="mask-fade-x relative mt-12 flex overflow-hidden border-y border-border/70 py-5 select-none"
        >
          <div className="animate-marquee flex w-max shrink-0 items-center">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-8 pr-8"
              >
                <span className="font-display text-2xl whitespace-nowrap text-foreground/55 italic sm:text-3xl">
                  {item}
                </span>
                <span className="text-base text-tertiary/80">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
