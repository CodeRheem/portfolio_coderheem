"use client"

import { useEffect, useRef, useState } from "react"
import { profile } from "@/data/portfolio"
import { siteNav } from "@/data/nav"
import { useActiveSection } from "@/hooks/use-active-section"
import { LogoMark } from "@/components/brand/logo-mark"
import { EmberPublish } from "@/components/ember-publish"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > threshold)
    }

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", request, { passive: true })

    return () => {
      window.removeEventListener("scroll", request)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [threshold])

  return scrolled
}

export function SiteHeader() {
  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
    visible: false,
  })
  const navListRef = useRef<HTMLDivElement>(null)
  const active = useActiveSection()
  const scrolled = useScrolled()

  useEffect(() => {
    const container = navListRef.current
    if (!container) return

    const update = () => {
      const target = container.querySelector<HTMLElement>(
        `[data-nav-id="${active}"]`
      )
      if (!active || !target) {
        setIndicator((current) =>
          current.visible ? { ...current, visible: false } : current
        )
        return
      }
      setIndicator({
        left: target.offsetLeft,
        width: target.offsetWidth,
        visible: true,
      })
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(container)
    document.fonts?.ready.then(update)

    return () => observer.disconnect()
  }, [active])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-4 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6",
        scrolled ? "pt-2 sm:pt-2.5" : "pt-3 sm:pt-4"
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border p-1.5 pl-2 backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-500 ease-out",
          scrolled
            ? "border-border/80 bg-card/85 shadow-[0_22px_48px_-26px_rgba(18,34,24,0.65)]"
            : "border-border/60 bg-card/70 shadow-[0_12px_32px_-26px_rgba(18,34,24,0.55)]"
        )}
      >
        <a
          href="#home"
          aria-label={`${profile.brand} — back to top`}
          className="group/logo flex shrink-0 items-center gap-2.5 rounded-full pr-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <LogoMark className="size-9 shadow-[0_8px_18px_-8px_rgba(24,48,34,0.75)] transition-transform duration-500 ease-out group-hover/logo:-rotate-6 group-hover/logo:scale-105" />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[17px] font-semibold tracking-[-0.035em]">
              {profile.brand}
              <span className="text-primary">.</span>
            </span>
            <span className="mt-1.5 hidden font-mono text-[9px] font-medium tracking-[0.18em] whitespace-nowrap text-muted-foreground uppercase lg:block">
              {profile.role}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <div
            ref={navListRef}
            className="relative flex items-center gap-0.5 rounded-full border border-border/70 bg-background/60 p-1"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_20px_-12px_color-mix(in_oklch,var(--primary)_85%,transparent)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: indicator.width,
                transform: `translateX(${indicator.left}px)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
            {siteNav.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  data-nav-id={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-semibold tracking-[-0.005em] transition-colors duration-300",
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon
                    weight={isActive ? "fill" : "duotone"}
                    aria-hidden
                    className={cn(
                      "size-3.5 transition-all duration-300",
                      isActive
                        ? "opacity-90"
                        : "opacity-60 group-hover:scale-110 group-hover:text-primary group-hover:opacity-100"
                    )}
                  />
                  {item.label}
                </a>
              )
            })}
          </div>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <EmberPublish
            href={profile.resumeUrl}
            className="hidden sm:inline-flex"
          />
        </div>
      </div>
    </header>
  )
}
