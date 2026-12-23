"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import {
  ArrowUpRight,
  Briefcase,
  List,
  SquaresFour,
  User,
} from "@phosphor-icons/react/dist/ssr"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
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
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const nav = [
  { id: "work", label: "Case Study", href: "#work", icon: SquaresFour },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "about", label: "About Me", href: "#about", icon: User },
]

function useActiveSection() {
  const [active, setActive] = useState("")

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section))

    const ratios = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            ratios.set(entry.target.id, entry.intersectionRatio)
          } else {
            ratios.delete(entry.target.id)
          }
        }
        let next = ""
        let highest = 0
        for (const [id, ratio] of ratios) {
          if (ratio > highest) {
            highest = ratio
            next = id
          }
        }
        setActive(next)
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return active
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border border-border/80 bg-card/85 p-1.5 pl-2 shadow-[0_12px_34px_-18px_rgba(29,42,31,0.45)] backdrop-blur-xl">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2 rounded-full pr-2"
        >
          <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-secondary ring-2 ring-secondary">
            <Image
              src={profile.avatar}
              alt={`${profile.name} avatar`}
              fill
              sizes="36px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-sm font-semibold tracking-tight">
              {profile.brand}
            </span>
            <span className="mt-1 hidden font-mono text-[9px] tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase xl:block">
              {profile.role}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-border/70 bg-background/70 p-1 md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors",
                active === item.id
                  ? "bg-secondary font-medium text-secondary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="size-3.5 text-primary" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <EmberPublish href={profile.resumeUrl} className="hidden sm:inline-flex" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-9 rounded-full md:hidden"
              )}
            >
              <List />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85%] border-l-border/60 sm:max-w-sm"
            >
              <SheetHeader className="px-5 pt-5">
                <SheetTitle className="flex items-center gap-2.5">
                  <span className="relative size-9 overflow-hidden rounded-full bg-secondary ring-2 ring-secondary">
                    <Image
                      src={profile.avatar}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                  {profile.brand}
                </SheetTitle>
                <SheetDescription>
                  {profile.role} — {profile.location}
                </SheetDescription>
              </SheetHeader>

              <nav className="flex flex-col px-3">
                {nav.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "page" : undefined}
                    className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors hover:bg-muted"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-lg bg-secondary text-primary">
                        <item.icon className="size-4" />
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </nav>

              <div className="mt-auto space-y-4 p-5">
                <Separator />
                <EmberPublish
                  href={profile.resumeUrl}
                  className="self-start"
                  onActivate={() => setOpen(false)}
                />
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
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
