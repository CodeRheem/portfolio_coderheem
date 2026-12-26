import Image from "next/image"
import { ArrowUpRight, Clock } from "@phosphor-icons/react/dist/ssr"
import { projects } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Project = (typeof projects)[number]

function ProjectPreview({ project }: { project: Project }) {
  const isLive = project.href.startsWith("http")
  const image = project.image
  const title = project.title

  return (
    <div className="card-bezel shadow-[0_28px_60px_-40px_rgba(18,34,24,0.55)] transition-[transform,border-color,box-shadow] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-primary/30 group-hover:shadow-[0_40px_76px_-40px_rgba(18,34,24,0.62)]">
      <div className="overflow-hidden rounded-[calc(var(--radius)*1.8-0.375rem)] border border-border/50 bg-card">
        <div className="flex items-center gap-1.5 border-b border-border/50 bg-background/60 px-4 py-2.5">
          <span className="size-2 rounded-full bg-foreground/20" />
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/10" />
          <span className="ml-2 truncate rounded-full border border-border/60 bg-background/70 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {project.domain}
          </span>
          <span className="ml-auto shrink-0 rounded-full bg-tertiary/15 px-2.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.06em] text-tertiary uppercase">
            {project.metric}
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          {image ? (
            <>
              <Image
                src={image}
                alt={`${title} website preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:from-black/40" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-foreground/10 via-foreground/5 to-transparent">
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="relative flex h-full flex-col items-center justify-center gap-2.5">
                <span className="grid size-12 place-items-center rounded-xl border border-border/60 bg-background/80 font-display text-2xl italic">
                  {title.charAt(0)}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  In development
                </span>
              </div>
            </div>
          )}

          {isLive ? (
            <span className="pointer-events-none absolute bottom-4 left-4 inline-flex translate-y-1.5 items-center gap-1.5 rounded-full border border-border/70 bg-card/90 px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] text-foreground uppercase opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="size-1.5 rounded-full bg-primary" />
              Visit live site
            </span>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="work" className="relative py-16 sm:py-24">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <div className="eyebrow flex items-center gap-2.5 text-muted-foreground">
                <span className="text-tertiary">01</span>
                <span className="h-px w-6 bg-tertiary/50" />
                Selected work
              </div>
              <h2 className="mt-4 font-heading text-3xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-[2.75rem]">
                Projects with{" "}
                <span className="font-display font-normal tracking-[-0.01em] text-primary italic">
                  purpose
                </span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                Two products shipped end to end — walkthroughs on request.
              </p>
              <p className="mt-4 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase sm:hidden">
                <span className="text-tertiary">Swipe</span>
                <span className="h-px w-5 bg-tertiary/50" />
                {projects.length} projects
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <a
              href="#contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Start a project
              <ArrowUpRight
                weight="bold"
                className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        {/* Mobile: swipeable snap rail. Desktop: alternating editorial rows */}
        <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-16 sm:block sm:space-y-24 sm:overflow-visible sm:p-0">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1
            const isLive = project.href.startsWith("http")

            return (
              <article
                key={project.title}
                className="group flex min-w-[86%] snap-center flex-col gap-5 rounded-[1.75rem] border border-border/70 bg-card/75 p-3.5 shadow-[0_24px_48px_-36px_rgba(18,34,24,0.5)] backdrop-blur sm:grid sm:min-w-0 sm:grid-cols-1 sm:items-center sm:gap-7 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none lg:grid-cols-12 lg:gap-12"
              >
                <Reveal
                  delay={80}
                  className={cn("lg:col-span-7", reversed && "lg:order-2")}
                >
                  {isLive ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.title} live site`}
                      className="block rounded-[calc(var(--radius)*1.8)] outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                    >
                      <ProjectPreview project={project} />
                    </a>
                  ) : (
                    <ProjectPreview project={project} />
                  )}
                </Reveal>

                <Reveal
                  delay={160}
                  className={cn("lg:col-span-5", reversed && "lg:order-1")}
                >
                  <div className="flex flex-col px-1.5 pb-2 sm:px-0 sm:pb-0">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-tertiary uppercase">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-tertiary/40" />
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-primary">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border/80 bg-card/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-tertiary/45 hover:text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {isLive ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className={buttonVariants({ size: "default" })}
                        >
                          Visit live site
                          <ArrowUpRight
                            weight="bold"
                            className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                          />
                        </a>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                        {isLive ? (
                          <span className="relative flex size-1.5">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-50" />
                            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                          </span>
                        ) : (
                          <Clock weight="duotone" className="size-3.5" />
                        )}
                        {project.status}
                      </span>
                    </div>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
