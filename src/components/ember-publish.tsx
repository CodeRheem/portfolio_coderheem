"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp, Check, CircleNotch } from "@phosphor-icons/react/dist/ssr"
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
      const size = 3 + Math.random() * 2.5
      spark.style.cssText = [
        "position:absolute",
        "left:50%",
        "top:50%",
        `width:${size}px`,
        `height:${size}px`,
        `margin:${-size / 2}px 0 0 ${-size / 2}px`,
        "border-radius:9999px",
        "background:var(--tertiary)",
        "box-shadow:0 0 8px 1px color-mix(in oklch, var(--tertiary) 75%, transparent)",
        "pointer-events:none",
        "will-change:transform,opacity",
      ].join(";")
      host.appendChild(spark)

      const angle =
        (index / SPARK_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.45
      const distance = 26 + Math.random() * 24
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
          duration: 700 + Math.random() * 260,
          delay: index * 12,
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
        "group/ember relative inline-flex h-10 shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full border border-transparent bg-primary px-5 text-sm font-semibold tracking-[-0.01em] whitespace-nowrap text-primary-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,white_22%,transparent),0_14px_28px_-15px_color-mix(in_oklch,var(--primary)_85%,transparent)] transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-300 ease-out outline-none select-none hover:-translate-y-0.5 hover:bg-[color-mix(in_oklch,var(--primary)_90%,black)] hover:shadow-[inset_0_1px_0_color-mix(in_oklch,white_28%,transparent),0_18px_34px_-15px_color-mix(in_oklch,var(--primary)_88%,transparent)] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 active:scale-[0.97]",
        className
      )}
    >
      <span className="relative z-10 leading-none">{text}</span>

      <span className="relative z-10 grid size-4 shrink-0 place-items-center">
        {phase === "idle" ? (
          <ArrowUp
            weight="bold"
            className="size-4 transition-transform duration-300 group-hover/ember:-translate-y-0.5"
          />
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
          className="pointer-events-none absolute inset-0 overflow-visible"
        />
      </span>

      <span role="status" aria-live="polite" className="sr-only">
        {phase === "publishing"
          ? "Preparing resume"
          : phase === "live"
            ? "Resume ready"
            : ""}
      </span>
    </a>
  )
}
