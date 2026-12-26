"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import type { ReactNode } from "react"
import { ArrowUpRight, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr"
import gsap from "gsap"
import { profile, socials, stats } from "@/data/portfolio"
import { BrandIcon } from "@/components/brand/brand-icons"
import { Magnetic } from "@/components/magnetic"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function AnimatedWord({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span className="-mb-2 inline-block overflow-hidden pb-2 align-bottom">
      <span data-hero-word className={cn("inline-block", className)}>
        {children}
      </span>
    </span>
  )
}

function Words({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <AnimatedWord className={className}>{word}</AnimatedWord>
        </span>
      ))}
    </>
  )
}

function Headline() {
  const [first, second, third] = profile.headline
  const words = third.split(" ")
  const accent = words[words.length - 1]
  const lead = words.slice(0, -1).join(" ")

  return (
    <h1 className="font-heading mx-auto max-w-4xl text-balance text-center text-[2.65rem] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-[3.7rem] lg:text-[4.2rem]">
      <span className="block">
        <Words text={first} />
      </span>
      <span className="block">
        <Words text={second} />
      </span>
      <span className="block">
        {lead ? (
          <>
            <Words text={lead} />{" "}
          </>
        ) : null}
        <span className="relative inline-block">
          <AnimatedWord className="font-display font-normal tracking-[-0.01em] text-primary italic">
            {accent}
          </AnimatedWord>
          <svg
            aria-hidden
            viewBox="0 0 200 12"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full overflow-visible text-tertiary sm:-bottom-2 sm:h-3"
          >
            <path
              d="M2 8.5C36 3.5 78 2.5 116 5.2c26 1.8 54 2.6 82 0.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>
        </span>
      </span>
    </h1>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const media = gsap.matchMedia()

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } })

        timeline
          .fromTo(
            "[data-hero-meta]",
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              clearProps: "transform,opacity,visibility",
            }
          )
          .fromTo(
            "[data-hero-word]",
            { yPercent: 118, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.045,
              ease: "expo.out",
              clearProps: "transform,opacity,visibility",
            },
            "-=0.3"
          )
          .fromTo(
            "[data-hero-visual]",
            { autoAlpha: 0, scale: 0.8 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.75,
              ease: "back.out(1.6)",
              clearProps: "transform,opacity,visibility",
            },
            "-=0.55"
          )
          .fromTo(
            "[data-hero-copy]",
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              clearProps: "transform,opacity,visibility",
            },
            "-=0.6"
          )
          .fromTo(
            "[data-hero-action]",
            { y: 14, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.07,
              clearProps: "transform,opacity,visibility",
            },
            "-=0.45"
          )
          .fromTo(
            "[data-hero-stats] > *",
            { y: 16, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "transform,opacity,visibility",
            },
            "-=0.35"
          )
      }, root)

      return () => context.revert()
    })

    return () => media.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_72%_58%_at_50%_0%,black,transparent)]" />
        <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_at_top,color-mix(in_oklch,var(--secondary)_48%,transparent),transparent_66%)]" />
        <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary)_12%,transparent),transparent_70%)]" />
        <div className="absolute top-2/3 -right-20 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--tertiary)_16%,transparent),transparent_70%)]" />
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div
          data-hero-meta
          className="flex flex-col items-center gap-4"
        >
          <div className="relative lg:hidden">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={80}
              height={80}
              className="size-20 -rotate-3 rounded-2xl border-2 border-card bg-card object-cover shadow-[0_12px_28px_-14px_rgba(29,42,31,0.45)]"
            />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/80 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-foreground/80 uppercase shadow-[0_8px_22px_-18px_rgba(18,34,24,0.6)] backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-tertiary opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            {profile.availability}
          </span>
        </div>

        <div className="relative mt-7">
          <div
            data-hero-visual
            className="pointer-events-none absolute top-0 -left-3 hidden w-20 -rotate-6 lg:block xl:-left-8 xl:w-24"
          >
            <div className="overflow-hidden rounded-[1.6rem] border-[3px] border-card bg-card shadow-[0_20px_40px_-16px_rgba(18,34,24,0.5)]">
              <Image
                src={profile.avatar}
                alt=""
                width={96}
                height={96}
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          <div className="pointer-events-none absolute top-3 -right-2 hidden rotate-3 lg:block xl:-right-8">
            <span className="font-heading inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-primary/15 bg-secondary px-3.5 py-2 text-[13px] font-semibold tracking-[-0.01em] text-secondary-foreground shadow-[0_16px_30px_-16px_rgba(18,34,24,0.5)]">
              <MapPin weight="duotone" className="size-4 text-tertiary" />
              {profile.location}
            </span>
          </div>

          <Headline />
        </div>

        <p
          data-hero-copy
          className="mx-auto mt-6 max-w-xl text-pretty text-center text-[15px] leading-relaxed text-muted-foreground sm:text-base"
        >
          {profile.description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              data-hero-action
              href="#work"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 px-6 sm:px-7"
              )}
            >
              View selected work
              <ArrowUpRight
                weight="bold"
                className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </a>
          </Magnetic>
          <Magnetic strength={0.18}>
            <a
              data-hero-action
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-6 sm:px-7"
              )}
            >
              <EnvelopeSimple weight="duotone" className="text-primary" />
              Get in touch
            </a>
          </Magnetic>
        </div>

        <nav
          data-hero-action
          aria-label="Social links"
          className="mt-8 flex items-center justify-center gap-2"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "text-muted-foreground hover:border-tertiary/45 hover:text-tertiary"
              )}
            >
              <BrandIcon name={social.icon} />
            </a>
          ))}
        </nav>

        <dl
          data-hero-stats
          className="mx-auto mt-14 grid max-w-xl grid-cols-2 divide-x divide-border/70 overflow-hidden rounded-2xl border border-border/80 bg-card/70 shadow-[0_18px_40px_-32px_rgba(18,34,24,0.55)] backdrop-blur"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse items-center gap-1 px-4 py-4 text-center transition-colors hover:bg-card"
            >
              <dt className="font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="font-heading text-2xl font-semibold tracking-[-0.03em] tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
