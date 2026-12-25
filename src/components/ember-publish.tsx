"use client"

import { useEffect, useRef, useState } from "react"
import {
  ArrowUp,
  Check,
  CircleNotch,
} from "@phosphor-icons/react/dist/ssr"
import { cn } from "@/lib/utils"

type Phase = "idle" | "publishing" | "live"

const SPARK_COUNT = 12

type EmberPublishProps = {
  href: string
  label?: string
  className?: string
  onActivate?: () => void
}

export function EmberPublish({
  href,
  label = "Resume",
  className,
  onActivate,
}: EmberPublishProps) {
  const [phase, setPhase] = useState<Phase>("idle")
  const phaseRef = useRef<Phase>("idle")
  const timersRef = useRef<number[]>([])
  const sparksRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const timers = timersRef.current
    const sparks = sparksRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []
      sparks?.replaceChildren()
    }
  }, [])

  function burstSparks() {
    const host = sparksRef.current
    if (!host) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    host.replaceChildren()

    for (let index = 0; index < SPARK_COUNT; index++) {
      const spark = document.createElement("span")
      const size = 4 + Math.random() * 3
      spark.style.cssText = [
        "position:absolute",
        "left:50%",
        "top:50%",
        `width:${size}px`,
        `height:${size}px`,
        `margin:${-size / 2}px 0 0 ${-size / 2}px`,
        "border-radius:9999px",
        "background:var(--brand)",
        "box-shadow:0 0 10px 2px color-mix(in oklch, var(--brand) 80%, transparent)",
        "pointer-events:none",
        "will-change:transform,opacity",
      ].join(";")
      host.appendChild(spark)

      const angle =
        (index / SPARK_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.45
      const distance = 30 + Math.random() * 26
      const dx = Math.cos(angle) * distance
      const dy = Math.sin(angle) * distance

      const animation = spark.animate(
        [
          { transform: "translate(0, 0) scale(0.8)", opacity: 0.9, offset: 0 },
          {
            transform: `translate(${dx * 0.6}px, ${dy * 0.6}px) scale(1)`,
            opacity: 1,
            offset: 0.5,
          },
          {
            transform: `translate(${dx}px, ${dy}px) scale(0.2)`,
            opacity: 0,
            offset: 1,
          },
        ],
        {
          duration: 780 + Math.random() * 280,
          delay: index * 10,
          easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
          fill: "forwards",
        }
      )
      animation.onfinish = () => spark.remove()
    }
  }

  function handleClick() {
    onActivate?.()
    if (phaseRef.current !== "idle") return

    phaseRef.current = "publishing"
    setPhase("publishing")

    const toLive = window.setTimeout(() => {
      phaseRef.current = "live"
      setPhase("live")
      burstSparks()

      const toIdle = window.setTimeout(() => {
        phaseRef.current = "idle"
        setPhase("idle")
      }, 1900)
      timersRef.current.push(toIdle)
    }, 1300)
    timersRef.current.push(toLive)
  }

  const text =
    phase === "publishing" ? "Publishing" : phase === "live" ? "Live" : label

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={
        phase === "publishing"
          ? "Preparing resume"
          : phase === "live"
            ? "Resume ready"
            : `${label} (opens in a new tab)`
      }
      className={cn(
        "group/ember relative inline-flex h-10 shrink-0 cursor-pointer touch-manipulation items-stretch justify-center rounded-full p-[1.5px] align-middle outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]",
        className
      )}
    >
      <span
        aria-hidden
        className="ember-ring pointer-events-none absolute inset-0 rounded-full"
      />
      <span className="relative flex h-full items-center justify-between gap-2 overflow-visible rounded-full bg-primary pr-1.5 pl-4 text-primary-foreground shadow-sm">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <span className="absolute inset-0 bg-secondary [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-focus-visible/ember:[clip-path:inset(0_0_0_0)] group-hover/ember:[clip-path:inset(0_0_0_0)]" />
        </span>

        <span className="relative z-10 text-[13px] leading-none font-semibold tracking-[-0.01em] text-primary-foreground transition-colors duration-300 group-focus-visible/ember:text-secondary-foreground group-hover/ember:text-secondary-foreground">
          {text}
        </span>

        <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground transition-colors duration-300 group-focus-visible/ember:bg-primary group-focus-visible/ember:text-primary-foreground group-hover/ember:bg-primary group-hover/ember:text-primary-foreground">
          {phase === "idle" ? (
            <span className="relative block size-4 overflow-hidden">
              <ArrowUp
                weight="bold"
                className="absolute inset-0 size-4 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ember:-translate-y-[190%]"
              />
              <ArrowUp
                weight="bold"
                className="absolute inset-0 size-4 translate-y-[190%] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/ember:translate-y-0"
              />
            </span>
          ) : phase === "publishing" ? (
            <CircleNotch weight="bold" className="size-4 animate-spin" />
          ) : (
            <Check
              weight="bold"
              className="size-4 motion-safe:animate-[ember-pop_0.4s_cubic-bezier(0.34,1.56,0.64,1)]"
            />
          )}

          <span
            ref={sparksRef}
            aria-hidden
            className="pointer-events-none absolute inset-0"
          />
        </span>

        <span role="status" aria-live="polite" className="sr-only">
          {phase === "publishing"
            ? "Preparing resume"
            : phase === "live"
              ? "Resume ready"
              : ""}
        </span>
      </span>
    </a>
  )
}
