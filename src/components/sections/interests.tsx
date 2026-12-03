import { Heart } from "lucide-react"
import { interests } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"

function TrophyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} fill="none" aria-hidden>
      <defs>
        <radialGradient id="trophy-glow" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="62" r="56" fill="url(#trophy-glow)" />

      <path d="M40 132h40l-3 8H43l-3-8Z" fill="currentColor" opacity="0.9" />
      <rect
        x="47"
        y="125"
        width="26"
        height="7"
        rx="2"
        fill="currentColor"
        opacity="0.65"
      />
      <path d="M55 88h10l3 37H52l3-37Z" fill="currentColor" opacity="0.8" />

      <path
        d="M42 52c0-15 8-25 18-25s18 10 18 25c0 16-8 29-18 29S42 68 42 52Z"
        fill="currentColor"
        opacity="0.92"
      />

      <path
        d="M42 50c-11 0-16 7-16 15s6 15 16 16"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M78 50c11 0 16 7 16 15s-6 15-16 16"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.55"
      />

      <path
        d="M60 27V17"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="60" cy="12" r="4.5" fill="currentColor" />
      <path
        d="M46 36l-8-7 6-2 5 6M74 36l8-7-6-2-5 6"
        fill="currentColor"
        opacity="0.75"
      />

      <path
        d="M53 44c2-6 7-10 12-11"
        stroke="var(--background)"
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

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

        <div className="mt-8 grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
          <Reveal delay={80} className="h-full">
            <div className="card-bezel h-full">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border/40 bg-card p-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    The club
                  </p>
                  <h3 className="mt-2 font-display text-2xl italic">
                    Arsenal through and through.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    North London is home. I&apos;m an Arsenal fan for life — the
                    highs, the late goals, and the endless tactical debates.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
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
              </div>
            </div>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <div className="card-bezel h-full">
              <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border/40 bg-card p-6 text-center">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-dots opacity-20"
                />
                <TrophyMark className="relative size-28 text-foreground" />
                <p className="relative mt-2 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  {interests.club}
                </p>
                <p className="relative mt-1 font-display text-lg italic">
                  {interests.honours}
                </p>
                <span className="relative mt-3 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
                  <Heart className="size-3" />
                  COYG
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
