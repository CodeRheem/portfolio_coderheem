"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Menu } from "lucide-react"
import { profile, socials } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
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
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
]

function useActiveSection() {
  const [active, setActive] = useState("")

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.5, 1] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return active
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-border/60 bg-background/75 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-md border border-border/70 bg-secondary font-display text-sm italic text-foreground">
              A
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-medium tracking-tight">
                {profile.brand}
              </span>
              <span className="mt-1 hidden font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase sm:block">
                {profile.role}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={active === item.id ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === item.id
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden h-8 gap-1.5 rounded-full px-3.5 text-[13px] sm:inline-flex"
              )}
            >
              Let&apos;s talk
              <ArrowUpRight data-icon="inline-end" />
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "md:hidden"
                )}
              >
                <Menu />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[85%] border-l-border/60 sm:max-w-sm"
              >
                <SheetHeader className="px-5 pt-5">
                  <SheetTitle className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-md border border-border/70 bg-secondary font-display text-base italic">
                      A
                    </span>
                    {profile.brand}
                  </SheetTitle>
                  <SheetDescription>
                    {profile.role} — {profile.location}
                  </SheetDescription>
                </SheetHeader>

                <nav className="flex flex-col px-3">
                  {nav.map((item, index) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors hover:bg-muted"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted-foreground">
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </nav>

                <div className="mt-auto space-y-4 p-5">
                  <Separator />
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
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className={cn(buttonVariants({ size: "lg" }), "w-full")}
                  >
                    Start a project
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
