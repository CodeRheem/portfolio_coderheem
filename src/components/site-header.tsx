"use client"

import { useEffect, useRef, useState } from "react"
import {
  ArrowUpRight,
  Briefcase,
  EnvelopeSimple,
  List,
  SquaresFour,
  User,
} from "@phosphor-icons/react/dist/ssr"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { LogoMark } from "@/components/brand/logo-mark"
import { EmberPublish } from "@/components/ember-publish"
import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const nav = [
  { id: "work", index: "01", label: "Work", href: "#work", icon: SquaresFour },
  {
    id: "experience",
    index: "02",
    label: "Experience",
    href: "#experience",
    icon: Briefcase,
  },
  { id: "about", index: "03", label: "About", href: "#about", icon: User },
  {
    id: "contact",
    index: "04",
    label: "Contact",
    href: "#contact",
    icon: EnvelopeSimple,
  },
]

function useActiveSection() {
  const [active, setActive] = useState("")

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const marker = window.innerHeight * 0.4
      let current = ""

      for (const item of nav) {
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
  const [open, setOpen] = useState(false)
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
            {nav.map((item) => {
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

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "md:hidden"
              )}
            >
              <List weight="bold" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[90%] gap-0 border-l border-border bg-card p-0 text-foreground sm:max-w-md"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div className="absolute -top-24 -right-20 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_30%,transparent),transparent_68%)]" />
                <div className="absolute -bottom-24 -left-16 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--tertiary)_32%,transparent),transparent_70%)] blur-2xl" />
                <div className="absolute inset-0 bg-grid opacity-[0.14] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
              </div>

              <div className="relative flex h-full flex-col">
                <SheetHeader className="px-6 pt-6 pr-14 pb-2">
                  <SheetTitle className="flex items-center gap-3 text-foreground">
                    <LogoMark className="size-10" />
                    <span className="flex flex-col leading-none">
                      <span className="font-heading text-lg font-semibold tracking-[-0.035em]">
                        {profile.brand}
                        <span className="text-primary">.</span>
                      </span>
                      <span className="mt-1.5 font-mono text-[9px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                        {profile.role}
                      </span>
                    </span>
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation and contact links
                  </SheetDescription>
                </SheetHeader>

                <nav
                  aria-label="Mobile"
                  className="flex flex-1 flex-col justify-center px-4 py-6"
                >
                  {nav.map((item) => {
                    const isActive = active === item.id
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "group flex items-center gap-4 border-b border-border/70 px-3 py-4 transition-colors last:border-0",
                          isActive
                            ? "text-primary"
                            : "text-foreground hover:text-primary"
                        )}
                      >
                        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-tertiary">
                          {item.index}
                        </span>
                        <span className="font-heading text-[1.75rem] leading-none font-semibold tracking-[-0.035em]">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          weight="bold"
                          aria-hidden
                          className="ml-auto size-5 opacity-40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </a>
                    )
                  })}
                </nav>

                <div className="space-y-5 border-t border-border/70 px-6 py-6">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="relative flex size-2 shrink-0">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                      <span className="relative inline-flex size-2 rounded-full bg-primary" />
                    </span>
                    <span>
                      {profile.availability} · {profile.location}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <EmberPublish
                      href={profile.resumeUrl}
                      onActivate={() => setOpen(false)}
                      className="h-11 w-full justify-center px-5"
                    />
                    <a
                      href={`mailto:${profile.email}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        buttonVariants({ size: "default" }),
                        "h-11 w-full justify-center px-5 text-center"
                      )}
                    >
                      Get in touch
                      <ArrowUpRight weight="bold" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className={buttonVariants({
                          variant: "outline",
                          size: "icon",
                        })}
                      >
                        <BrandIcon name={social.icon} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
