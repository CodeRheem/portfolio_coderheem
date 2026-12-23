import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr"
import type { SocialIcon } from "@/data/portfolio"
import { cn } from "@/lib/utils"

const icons = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
} satisfies Record<SocialIcon, typeof GithubLogo>

type BrandIconProps = {
  name: SocialIcon
  className?: string
}

export function BrandIcon({ name, className }: BrandIconProps) {
  const Icon = icons[name]

  return (
    <Icon
      aria-hidden="true"
      weight="fill"
      className={cn("size-4", className)}
    />
  )
}
