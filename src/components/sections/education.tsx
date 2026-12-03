import { MapPin } from "lucide-react"
import { education } from "@/data/portfolio"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Education() {
  return (
    <section id="education" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title={
              <>
                Always{" "}
                <span className="font-display text-gradient italic">
                  learning
                </span>
              </>
            }
            description="Where I'm studying and the programs that shaped how I build."
          />
        </Reveal>

        <div className="mt-8">
          {education.map((item, index) => (
            <Reveal key={item.school} delay={index * 80}>
              <div className="flex flex-col gap-1 border-b border-border/50 py-4 first:border-t first:border-border/50 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="shrink-0 font-mono text-sm text-muted-foreground sm:w-40">
                  {item.period}
                </span>
                <div className="flex-1 sm:ml-6">
                  <h3 className="font-medium">{item.school}</h3>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-3.5" />
                  {item.location}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
