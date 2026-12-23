import {
  Briefcase,
  Code,
  Database,
  MapPin,
  Sparkle,
  Wrench,
} from "@phosphor-icons/react/dist/ssr"
import { profile, skillGroups, type SkillIcon } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const skillIcons: Record<SkillIcon, typeof Code> = {
  code: Code,
  server: Database,
  wrench: Wrench,
}

const facts = [
  { icon: MapPin, text: `Based in ${profile.location}` },
  { icon: Briefcase, text: "Open to new roles & collaborations" },
  { icon: Sparkle, text: "Focused on frontend, fintech & product" },
]

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-dots opacity-[0.22] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute top-1/2 -right-16 size-72 -translate-y-1/2 rounded-full bg-secondary/30 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="About"
                title={
                  <>
                    Developer by craft,{" "}
                    <span className="font-display text-primary italic">
                      designer
                    </span>{" "}
                    by instinct.
                  </>
                }
                description="I turn product ideas into polished interfaces — from first wireframe to production."
              />

              <ul className="mt-7 space-y-3">
                {facts.map((fact, index) => (
                  <li
                    key={fact.text}
                    className="group flex items-center gap-3.5 rounded-2xl border border-border/60 bg-card/50 px-4 py-3 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-primary/30 hover:bg-card hover:text-foreground"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border/70 bg-background/70 text-primary transition-colors group-hover:border-primary/30 group-hover:bg-secondary/50">
                      <fact.icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">{fact.text}</span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-bezel h-full">
              <div className="relative h-full overflow-hidden rounded-xl border border-border/40 bg-card">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklch,var(--secondary)_45%,transparent),transparent_70%)]"
                />

                <div className="relative flex items-center gap-3 border-b border-border/40 px-5 py-3.5 sm:px-6">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                  </span>
                  <p className="text-[13px]">
                    <span className="font-medium">Currently building at</span>{" "}
                    <span className="text-muted-foreground">
                      Tap Inc &amp; Tech and Hi
                    </span>
                  </p>
                </div>

                <div className="relative p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                      Toolbox
                    </p>
                    <span className="text-[11px] text-muted-foreground">
                      {skillGroups.length} disciplines
                    </span>
                  </div>

                  <Tabs defaultValue="frontend" className="mt-3">
                    <TabsList
                      variant="line"
                      className="w-full justify-start gap-0 border-b border-border/50"
                    >
                      {skillGroups.map((group) => {
                        const Icon = skillIcons[group.icon]
                        return (
                          <TabsTrigger
                            key={group.id}
                            value={group.id}
                            className="flex-none gap-1.5 px-2 text-[11px] sm:px-3 sm:text-[12px]"
                          >
                            <Icon className="size-3.5 shrink-0" />
                            <span className="sm:hidden">
                              {group.label.split(" ")[0]}
                            </span>
                            <span className="hidden sm:inline">
                              {group.label}
                            </span>
                          </TabsTrigger>
                        )
                      })}
                    </TabsList>

                    {skillGroups.map((group) => (
                      <TabsContent
                        key={group.id}
                        value={group.id}
                        className="mt-5"
                      >
                        <p className="text-[13px] leading-relaxed text-muted-foreground">
                          {group.blurb}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {group.skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="h-7 rounded-full px-2.5 text-xs font-normal"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>

                <div className="relative flex items-center gap-2 border-t border-border/40 bg-muted/30 px-5 py-3 text-xs text-muted-foreground sm:px-6">
                  <Sparkle className="size-3.5 shrink-0 text-primary" />
                  CS at OAU · fintech &amp; design engineering.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
