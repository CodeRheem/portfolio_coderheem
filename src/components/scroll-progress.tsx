"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const element = ref.current
    if (!element) return

    gsap.set(element, { scaleX: 0, transformOrigin: "left center" })

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(element, { scaleX: self.progress })
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]"
    >
      <div ref={ref} className="h-full w-full bg-gradient-to-r from-primary to-tertiary" />
    </div>
  )
}
