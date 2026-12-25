"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "@phosphor-icons/react/dist/ssr"
import { useTheme } from "next-themes"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useMounted()

  const isDark = mounted ? resolvedTheme === "dark" : true

  return (
    <Tooltip>
      <TooltipTrigger
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "border-transparent text-muted-foreground hover:border-border hover:bg-card hover:text-primary"
        )}
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        <span className="relative grid size-[18px] place-items-center">
          <Sun
            weight="duotone"
            aria-hidden
            className={cn(
              "absolute size-[18px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isDark
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0"
            )}
          />
          <Moon
            weight="duotone"
            aria-hidden
            className={cn(
              "absolute size-[18px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isDark
                ? "rotate-90 scale-50 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            )}
          />
        </span>
      </TooltipTrigger>
      <TooltipContent>
        {isDark ? "Switch to light" : "Switch to dark"}
      </TooltipContent>
    </Tooltip>
  )
}
