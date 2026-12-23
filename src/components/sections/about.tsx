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
        className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-[0.22] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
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

              <ul className="mt-6 space-y-2.5">
                {facts.map((fact) => (
                  <li
                    key={fact.text}
                    className="flex items-center gap-3 text-sm text-muted-foreground"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/70 bg-background/60 text-primary">
                      <fact.icon className="size-4" />
                    </span>
                    {fact.text}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-bezel">
              <div className="overflow-hidden rounded-xl border border-border/40 bg-card">
                <div className="flex items-center gap-3 border-b border-border/40 px-5 py-3.5 sm:px-6">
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

                <div className="p-5 sm:p-6">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                    Toolbox
                  </p>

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
                              className="h-7 rounded-full px-2.5 text-[12px] font-normal"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>

                <div className="flex items-center gap-2 border-t border-border/40 bg-muted/30 px-5 py-3 text-xs text-muted-foreground sm:px-6">
                  <Sparkle className="size-4 shrink-0 text-primary" />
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
