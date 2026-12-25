import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 overflow-hidden rounded-full border border-transparent bg-clip-padding text-sm font-semibold tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-300 ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 active:not-aria-[haspopup]:translate-y-0 active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_color-mix(in_oklch,white_22%,transparent),0_14px_28px_-15px_color-mix(in_oklch,var(--primary)_85%,transparent)] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-[130%] before:skew-x-[-18deg] before:bg-[linear-gradient(90deg,transparent,color-mix(in_oklch,white_28%,transparent),transparent)] before:transition-transform before:duration-700 before:ease-out hover:-translate-y-0.5 hover:bg-[color-mix(in_oklch,var(--primary)_90%,black)] hover:shadow-[inset_0_1px_0_color-mix(in_oklch,white_28%,transparent),0_18px_34px_-15px_color-mix(in_oklch,var(--primary)_88%,transparent)] hover:before:translate-x-[130%]",
        outline:
          "border-border/80 bg-card/75 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_6px_-2px_rgba(0,0,0,0.06)] backdrop-blur-md hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card hover:shadow-[0_16px_30px_-22px_color-mix(in_oklch,var(--primary)_75%,transparent)] aria-expanded:border-primary/45 aria-expanded:bg-card dark:border-input dark:bg-card/40 dark:hover:bg-card/75",
        secondary:
          "bg-secondary text-secondary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:-translate-y-0.5 hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_7%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "text-muted-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/60",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 gap-2 px-5 text-sm",
        xs: "h-7 gap-1.5 px-3 text-xs",
        sm: "h-9 gap-1.5 px-4 text-[0.8125rem]",
        lg: "h-11 gap-2 px-6 text-[0.9375rem] sm:h-12 sm:px-7 [&_svg:not([class*='size-'])]:size-[1.05rem]",
        icon: "size-10",
        "icon-xs": "size-7",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
