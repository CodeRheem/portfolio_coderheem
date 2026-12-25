import { cn } from "@/lib/utils"

type LogoMarkProps = {
  className?: string
}

/**
 * coderheem brand mark — a cream "C" with a lime dot nested in the opening.
 * Used in the nav, footer, mobile menu and favicon.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("size-9 shrink-0", className)}
    >
      <rect width="40" height="40" rx="12" fill="#31543b" />
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="11.5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.14"
      />
      <path
        d="M26.2 14A9 9 0 1 0 26.2 26"
        fill="none"
        stroke="#f6f3eb"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle
        cx="28"
        cy="20"
        r="2.7"
        fill="#c0eaa2"
        className="origin-center transition-transform duration-300 ease-out [transform-box:fill-box] group-hover/logo:scale-125"
      />
    </svg>
  )
}
