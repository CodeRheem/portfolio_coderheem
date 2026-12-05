import Image from "next/image"
import { Heart, Star } from "lucide-react"
import { interests } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"

const clubStats = [
  { value: "1886", label: "Founded" },
  { value: "14", label: "FA Cups" },
  { value: "49", label: "Unbeaten" },
] as const

export function Interests() {
  return (
    <section id="interests" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Off the clock"
            title={
              <>
                Football,{" "}
                <span className="font-display text-gradient italic">always.</span>
              </>
            }
            description={interests.description}
          />
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-[1.1fr_0.9fr] sm:items-center sm:gap-8">
          <Reveal delay={80}>
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                <span className="size-1.5 rounded-full bg-[#EF0107]" />
                The club
              </div>
              <h3 className="mt-3 text-balance font-display text-3xl italic leading-[1.1] sm:text-[2rem]">
                Arsenal through and through.
              </h3>
              <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                North London is home. I&apos;m an Arsenal fan for life — the
                highs, the late goals, and the endless tactical debates.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {interests.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="rounded-full font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border/50 pt-5">
                {clubStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-2xl italic leading-none tracking-tight sm:text-[1.75rem]">
                      {stat.value}
                    </dd>
                    <p className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="card-bezel group">
              <div className="relative flex flex-col overflow-hidden rounded-xl border border-border/40 bg-card">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted sm:aspect-[3/4]">
                  <Image
                    src="/Champion.jpg"
                    alt="Premier League trophy in front of an Arsenal flag"
                    fill
                    sizes="(max-width: 640px) 100vw, 340px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/45 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                    <Star className="size-2.5 fill-current" />
                    Champions
                  </span>
                </div>
                <div className="relative -mt-8 flex flex-col items-center justify-center px-5 pb-5 text-center">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    {interests.club}
                  </p>
                  <p className="mt-1 text-balance font-display text-base italic sm:text-lg">
                    {interests.honours}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                    <Heart className="size-3 fill-[#EF0107] text-[#EF0107]" />
                    COYG
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
