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
        aria-label="Toggle theme"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {isDark ? <Sun /> : <Moon />}
      </TooltipTrigger>
      <TooltipContent>
        {isDark ? "Switch to light" : "Switch to dark"}
      </TooltipContent>
    </Tooltip>
  )
}
