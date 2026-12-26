import Image from "next/image"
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
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-dots opacity-[0.2] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        <div className="absolute top-1/2 -right-20 size-80 -translate-y-1/3 rounded-full bg-secondary/25 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Centered opening statement */}
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-start text-left sm:items-center sm:text-center">
            <div className="eyebrow flex items-center gap-2.5 text-muted-foreground">
              <span className="text-tertiary">03</span>
              <span className="h-px w-6 bg-tertiary/50" />
              About
            </div>
            <h2 className="mt-4 font-heading text-3xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-[2.75rem] lg:text-[3.1rem]">
              Developer by craft,{" "}
              <span className="font-display font-normal tracking-[-0.01em] text-primary italic">
                designer
              </span>{" "}
              by instinct.
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              I turn product ideas into polished interfaces — from first
              wireframe to production.
            </p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase sm:hidden">
              <span className="text-tertiary">Profile</span>
              <span className="h-px w-5 bg-tertiary/50" />
              {profile.name.split(" ")[0]}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Arched portrait column */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-none pb-9 sm:max-w-[19rem] lg:max-w-none">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-border/70 bg-secondary/60 shadow-[0_36px_64px_-42px_rgba(18,34,24,0.55)] sm:aspect-[4/5] sm:rounded-t-[999px] sm:rounded-b-[2rem]">
                <Image
                  src={profile.avatar}
                  alt={`${profile.name} portrait`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 300px, 380px"
                  className="object-cover object-[center_28%] transition-transform duration-700 ease-out hover:scale-[1.03] sm:object-center"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tertiary/30 via-transparent to-transparent"
                />
              </div>

              <div
                aria-hidden
                className="absolute top-3 right-3 grid size-14 rotate-6 place-items-center rounded-full border border-tertiary/35 bg-card shadow-[0_16px_30px_-20px_rgba(18,34,24,0.55)] sm:top-8 sm:-right-5 sm:size-16"
              >
                <Sparkle weight="duotone" className="size-6 text-tertiary" />
              </div>

              <div className="absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl border border-border/70 bg-card/95 px-4 py-3.5 shadow-[0_22px_44px_-30px_rgba(18,34,24,0.55)] backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-tertiary opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-foreground">
                      Currently building at
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Tap Inc &amp; Tech and Hi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio, facts and toolbox in open space */}
          <Reveal delay={180} className="lg:col-span-7">
            <div className="flex flex-col lg:pt-2">
              <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  Based in {profile.location}, I build fast, accessible
                  products with React, Next.js and TypeScript — turning product
                  ideas into interfaces that feel considered from the first
                  click.
                </p>
                <p>
                  I care about the details behind that feeling: clean type,
                  honest motion, thoughtful states and code that stays easy to
                  change.
                </p>
              </div>

              <ul className="mt-8 grid gap-2 sm:border-t sm:border-border/80">
                {facts.map((fact) => (
                  <li
                    key={fact.text}
                    className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/60 px-3.5 py-3 text-sm font-medium text-foreground/90 sm:rounded-none sm:border-0 sm:border-b sm:border-border/80 sm:bg-transparent sm:px-0 sm:py-3.5"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-tertiary/30 bg-card/70 text-tertiary">
                      <fact.icon weight="duotone" className="size-3.5" />
                    </span>
                    {fact.text}
                  </li>
                ))}
              </ul>

              <div className="mt-10 max-sm:rounded-3xl max-sm:border max-sm:border-border/70 max-sm:bg-card/55 max-sm:p-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                      Toolbox
                    </p>
                    <h3 className="mt-1.5 font-heading text-xl font-semibold tracking-[-0.03em]">
                      What I build with
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {skillGroups.length} disciplines
                  </span>
                </div>

                <Tabs defaultValue="frontend" className="mt-5">
                  <TabsList
                    variant="line"
                    className="h-auto w-full justify-start gap-1 border-b border-border/80 p-0"
                  >
                    {skillGroups.map((group) => {
                      const Icon = skillIcons[group.icon]
                      return (
                        <TabsTrigger
                          key={group.id}
                          value={group.id}
                          className="h-auto flex-none gap-1.5 px-2.5 py-3 text-xs font-semibold after:bottom-0 after:bg-tertiary data-active:text-primary sm:px-3 sm:text-[13px]"
                        >
                          <Icon
                            weight="duotone"
                            aria-hidden
                            className="size-4 shrink-0"
                          />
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
                    <TabsContent key={group.id} value={group.id} className="mt-5">
                      <p className="text-[13px] leading-relaxed text-muted-foreground">
                        {group.blurb}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-border/80 bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-tertiary/45 hover:bg-tertiary/10 hover:text-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
