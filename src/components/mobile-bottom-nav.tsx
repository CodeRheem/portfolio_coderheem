"use client"

import { useEffect, useId, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  EnvelopeSimple,
  FileText,
  GithubLogo,
} from "@phosphor-icons/react/dist/ssr"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { profile, socials } from "@/data/portfolio"
import { siteNav } from "@/data/nav"
import { useActiveSection } from "@/hooks/use-active-section"
import { cn } from "@/lib/utils"

const BAR_H = 56 // pill height, and the plus diameter
const PAD = 5 // space between the tabs and the pill edge
const CLOSED_W = 46 // width of a closed tab
const ICON = 20 // icon size
const LABEL_GAP = 6 // space between icon and label
const PAD_LEFT = (CLOSED_W - ICON) / 2
const PAD_RIGHT = 14 // breathing room after the label on the open tab
const STAGGER = 0.05 // delay between the actions, bottom one first
const SPRING = { type: "spring", stiffness: 420, damping: 36, mass: 0.8 } as const

const ACTIONS: {
  id: string
  label: string
  href: string
  external: boolean
  Icon: PhosphorIcon
}[] = [
  {
    id: "github",
    label: "GitHub",
    href: socials.find((social) => social.icon === "github")?.href ?? "#",
    external: true,
    Icon: GithubLogo,
  },
  {
    id: "resume",
    label: "Resume",
    href: profile.resumeUrl,
    external: true,
    Icon: FileText,
  },
  {
    id: "email",
    label: "Email me",
    href: `mailto:${profile.email}`,
    external: false,
    Icon: EnvelopeSimple,
  },
]

export function MobileBottomNav() {
  const active = useActiveSection()
  const reduced = useReducedMotion()
  const menuId = useId()
  const navRef = useRef<HTMLElement>(null)
  const plusRef = useRef<HTMLButtonElement>(null)
  const firstActionRef = useRef<HTMLAnchorElement>(null)
  const [open, setOpen] = useState(false)
  const [labelWidths, setLabelWidths] = useState<Record<string, number>>({})
  const spring = reduced ? { duration: 0 } : SPRING

  // Labels are laid out even while clipped, so their widths can be measured.
  useEffect(() => {
    let cancelled = false

    const measure = () => {
      if (cancelled) return
      const labels = navRef.current?.querySelectorAll<HTMLElement>(
        "[data-nav-label]"
      )
      if (!labels) return
      const next: Record<string, number> = {}
      labels.forEach((label) => {
        if (label.dataset.navLabel) next[label.dataset.navLabel] = label.offsetWidth
      })
      setLabelWidths(next)
    }

    measure()
    document.fonts?.ready.then(measure)
    window.addEventListener("resize", measure)

    return () => {
      cancelled = true
      window.removeEventListener("resize", measure)
    }
  }, [])

  const close = () => {
    setOpen(false)
    plusRef.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  useEffect(() => {
    if (open) firstActionRef.current?.focus({ preventScroll: true })
  }, [open])

  return (
    <>
      {/* A tap anywhere on the page closes the actions. */}
      {open ? (
        <div
          aria-hidden
          className="fixed inset-0 z-40 bg-foreground/10 backdrop-blur-[2px] md:hidden"
          onClick={close}
        />
      ) : null}

      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 md:hidden"
        style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}
      >
        <div className="pointer-events-auto relative flex origin-bottom items-center gap-2 max-[359px]:scale-[0.9]">
          <nav
            ref={navRef}
            aria-label="Mobile"
            className="flex rounded-full border border-border/70 bg-card/85 shadow-[0_18px_40px_-20px_rgba(18,34,24,0.55)] backdrop-blur-xl"
            style={{ padding: PAD, height: BAR_H }}
          >
            {siteNav.map(({ id, label, href, icon: Icon }) => {
              const on = active === id
              const labelWidth = labelWidths[id] ?? label.length * 7.2
              const openWidth =
                PAD_LEFT + ICON + LABEL_GAP + labelWidth + PAD_RIGHT

              return (
                <motion.a
                  key={id}
                  href={href}
                  aria-current={on ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  initial={false}
                  animate={{ width: on ? openWidth : CLOSED_W }}
                  transition={spring}
                  className={cn(
                    "flex h-full shrink-0 items-center overflow-hidden rounded-full outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                    on
                      ? "bg-primary text-primary-foreground"
                      : "bg-transparent text-muted-foreground hover:text-foreground"
                  )}
                  style={{ paddingLeft: PAD_LEFT }}
                >
                  <span className="grid shrink-0 place-items-center">
                    <Icon
                      size={ICON}
                      weight={on ? "fill" : "duotone"}
                      aria-hidden
                    />
                  </span>
                  <motion.span
                    data-nav-label={id}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={{
                      duration: reduced ? 0 : on ? 0.2 : 0.08,
                      delay: on && !reduced ? 0.06 : 0,
                    }}
                    className="shrink-0 text-[13px] font-semibold tracking-[-0.02em] whitespace-nowrap"
                    style={{ marginLeft: LABEL_GAP }}
                  >
                    {label}
                  </motion.span>
                </motion.a>
              )
            })}
          </nav>

          <div className="relative">
            <AnimatePresence>
              {open ? (
                <div
                  id={menuId}
                  className="absolute right-0 flex flex-col items-end gap-2"
                  style={{ bottom: BAR_H + 12 }}
                >
                  {ACTIONS.map(({ id, label, href, external, Icon }, index) => (
                    <motion.a
                      key={id}
                      ref={index === 0 ? firstActionRef : undefined}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={() => setOpen(false)}
                      initial={
                        reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.9 }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          ...spring,
                          delay: reduced
                            ? 0
                            : (ACTIONS.length - 1 - index) * STAGGER,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        ...(reduced ? {} : { y: 12, scale: 0.94 }),
                        transition: {
                          duration: reduced ? 0 : 0.16,
                          delay: reduced ? 0 : index * 0.03,
                        },
                      }}
                      className="flex h-12 origin-bottom-right items-center gap-2.5 rounded-full border border-border/70 bg-card pr-5 pl-4 text-[13px] font-semibold tracking-[-0.02em] whitespace-nowrap text-foreground shadow-[0_14px_30px_-16px_rgba(18,34,24,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <Icon
                        size={19}
                        weight="duotone"
                        aria-hidden
                        className="text-primary"
                      />
                      {label}
                    </motion.a>
                  ))}
                </div>
              ) : null}
            </AnimatePresence>

            <motion.button
              ref={plusRef}
              type="button"
              aria-label={open ? "Close quick actions" : "Open quick actions"}
              aria-expanded={open}
              aria-controls={open ? menuId : undefined}
              onClick={() => setOpen(!open)}
              initial={false}
              animate={{ rotate: open ? 45 : 0 }}
              whileTap={reduced ? undefined : { scale: 0.92 }}
              transition={spring}
              className="relative grid place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_14px_30px_-14px_rgba(18,34,24,0.7)] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{ width: BAR_H, height: BAR_H }}
            >
              <span className="absolute h-[2px] w-[18px] rounded-full bg-current" />
              <span className="absolute h-[18px] w-[2px] rounded-full bg-current" />
            </motion.button>
          </div>
        </div>
      </div>
    </>
  )
}
