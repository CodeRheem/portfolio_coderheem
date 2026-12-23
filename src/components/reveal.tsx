"use client"

import { useEffect, useRef } from "react"
import type { ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className, delay = 0, y = 26 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    gsap.registerPlugin(ScrollTrigger)

    const media = gsap.matchMedia()

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        element,
        { y, autoAlpha: 0, filter: "blur(6px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.85,
          delay: delay / 1000,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility,filter",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        }
      )

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => media.revert()
  }, [delay, y])

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}
