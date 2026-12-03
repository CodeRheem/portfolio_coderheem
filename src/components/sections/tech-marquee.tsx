import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siPostgresql,
  siReact,
  siShadcnui,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from "simple-icons"
import { Cloud } from "lucide-react"
import { techStack } from "@/data/portfolio"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

function isDarkHex(hex: string) {
  const value = Number.parseInt(hex, 16)
  const r = (value >> 16) & 255
  const g = (value >> 8) & 255
  const b = value & 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 56
}

type IconData = {
  title: string
  hex: string
  path: string
}

const iconMap: Record<string, IconData> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Vue.js": siVuedotjs,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  Git: siGit,
  GitHub: siGithub,
  HTML5: siHtml5,
  CSS3: siCss,
}

const items = techStack.map((name) => ({ name, icon: iconMap[name] }))
const doubled = [...items, ...items]

export function TechMarquee() {
  return (
    <section
      id="stack"
      aria-label="Technologies I work with"
      className="relative border-y border-border/50 py-8"
    >
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          Stack
        </p>
      </div>

      <div className="mask-fade-x mt-5 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-6 hover:[animation-play-state:paused]">
          {doubled.map((item, index) => {
            const duplicate = index >= items.length
            const hex = item.icon ? item.icon.hex : "FF9900"
            const useBrandColor = !isDarkHex(hex)

            return (
              <div
                key={`${item.name}-${index}`}
                className="flex items-center gap-6"
                aria-hidden={duplicate}
              >
                <Tooltip>
                  <TooltipTrigger
                    aria-label={item.name}
                    tabIndex={duplicate ? -1 : undefined}
                    style={useBrandColor ? { color: `#${hex}` } : undefined}
                    className={cn(
                      "grid size-11 place-items-center rounded-lg border border-border/50 bg-card/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40",
                      !useBrandColor && "text-foreground"
                    )}
                  >
                    {item.icon ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d={item.icon.path} />
                      </svg>
                    ) : (
                      <Cloud className="size-5" aria-hidden="true" />
                    )}
                  </TooltipTrigger>
                  <TooltipContent side="bottom" sideOffset={8}>
                    {item.name}
                  </TooltipContent>
                </Tooltip>
                <span className="size-1 shrink-0 rounded-full bg-brand/50" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
