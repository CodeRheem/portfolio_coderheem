import Image from "next/image"
import { ArrowUpRight, Clock } from "lucide-react"
import { projects } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Project = (typeof projects)[number]

function ProjectPreview({
  project,
  featured,
}: {
  project: Project
  featured: boolean
}) {
  return (
    <div className="border-b border-border/40 bg-background/60">
      <div className="flex items-center gap-1.5 border-b border-border/40 px-4 py-2.5">
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="size-2 rounded-full bg-foreground/15" />
        <span className="size-2 rounded-full bg-foreground/10" />
        <span className="ml-2 truncate font-mono text-[10px] text-muted-foreground">
          {project.domain}
        </span>
        <span className="ml-auto shrink-0 rounded-full bg-foreground/10 px-2 py-0.5 font-mono text-[9px] text-foreground">
          {project.metric}
        </span>
      </div>
      <div
        className={cn(
          "relative w-full overflow-hidden bg-muted",
          featured ? "aspect-[16/9]" : "aspect-[16/10]"
        )}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} website preview`}
            fill
            sizes="(max-width: 640px) 100vw, 384px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/10 via-foreground/5 to-transparent">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="relative flex h-full flex-col items-center justify-center gap-2.5">
              <span className="grid size-12 place-items-center rounded-xl border border-border/60 bg-background/80 font-display text-2xl italic">
                {project.title.charAt(0)}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                In development
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project
  featured?: boolean
}) {
  return (
    <article className="group card-bezel relative h-full transition-colors duration-300 hover:border-foreground/40">
      {project.href.startsWith("http") ? (
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${project.title} live site`}
          className="absolute inset-0 z-20 rounded-2xl"
        />
      ) : null}
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border/40 bg-card">
        <ProjectPreview project={project} featured={featured} />

        <div className={cn("flex flex-1 flex-col p-5", featured && "sm:p-6")}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                {project.subtitle} — {project.year} · {project.status}
              </p>
              <h3
                className={cn(
                  "mt-1.5 font-medium tracking-tight",
                  featured ? "text-xl" : "text-lg"
                )}
              >
                {project.title}
              </h3>
            </div>
            {project.href.startsWith("http") ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.title} live site`}
                className="relative z-30 grid size-8 shrink-0 place-items-center rounded-full border border-border/70 bg-background text-muted-foreground transition-all duration-300 hover:border-foreground/40 hover:bg-foreground hover:text-background"
              >
                <ArrowUpRight className="size-4" />
              </a>
            ) : (
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full border border-dashed border-border/70 bg-background text-muted-foreground"
              >
                <Clock className="size-3.5" />
              </span>
            )}
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="rounded-full font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="work" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title={
                <>
                  Projects with{" "}
                  <span className="font-display text-gradient italic">
                    purpose
                  </span>
                </>
              }
              description="A few products I've designed and built — full walkthroughs on request."
            />
          </Reveal>
          <Reveal delay={100}>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-9 gap-2 rounded-full px-4 text-[13px]"
              )}
            >
              Have a project in mind
              <ArrowUpRight data-icon="inline-end" />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 90} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
