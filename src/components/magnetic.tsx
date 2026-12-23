"use client"

import { useRef } from "react"
import type { PointerEvent, ReactNode } from "react"
import gsap from "gsap"
import { cn } from "@/lib/utils"

type MagneticProps = {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({
  children,
  className,
  strength = 0.26,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current
    if (!element) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * strength
    const y = (event.clientY - rect.top - rect.height / 2) * strength

    gsap.to(element, {
      x,
      y,
      scale: 1.035,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    })
  }

  function handlePointerLeave() {
    const element = ref.current
    if (!element) return

    gsap.to(element, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.65,
      ease: "elastic.out(1, 0.45)",
      overwrite: "auto",
    })
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("inline-flex will-change-transform", className)}
    >
      {children}
    </div>
  )
}
