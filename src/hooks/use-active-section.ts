"use client"

import { useEffect, useState } from "react"
import { siteNav } from "@/data/nav"

/** Tracks which in-page section is currently under the reading line. */
export function useActiveSection() {
  const [active, setActive] = useState("")

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.4
      let current = ""

      for (const item of siteNav) {
        const section = document.getElementById(item.id)
        if (section && section.getBoundingClientRect().top <= marker) {
          current = item.id
        }
      }

      setActive(current)
    }

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", request)

    return () => {
      window.removeEventListener("scroll", request)
      window.removeEventListener("resize", request)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return active
}
