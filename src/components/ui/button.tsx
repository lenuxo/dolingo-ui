import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const raisedButton = "active:not-aria-[haspopup]:translate-y-1 active:not-aria-[haspopup]:shadow-none motion-reduce:active:not-aria-[haspopup]:translate-y-0"
const pressedButton =
  "aria-pressed:bg-secondary aria-pressed:text-[color:var(--dolingo-link-blue,var(--secondary-foreground))] aria-pressed:inset-shadow-[0_0_0_2px_var(--dolingo-selection-border,var(--ring))]"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[var(--dolingo-button-radius,1rem)] text-[15px] font-extrabold whitespace-nowrap uppercase tracking-wide transition-[background-color,border-color,box-shadow,translate] duration-100 motion-reduce:transition-none outline-none select-none focus-visible:not-aria-invalid:border-ring focus-visible:ring-3 focus-visible:not-aria-invalid:ring-ring forced-colors:focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: [
          raisedButton,
          "[--button-fill:var(--dolingo-action-green,var(--primary))] border-2 border-[color:var(--button-fill)] bg-(--button-fill)",
          "text-[color:var(--dolingo-action-green-foreground,var(--primary-foreground))] shadow-[0_4px_0_var(--dolingo-button-edge)]",
          "hover:bg-[color-mix(in_oklch,var(--button-fill),var(--primary-foreground)_2%)]",
        ],
        secondary: [
          raisedButton,
          "[--button-hover:color-mix(in_oklch,var(--dolingo-action-blue),var(--dolingo-blue-edge)_12%)] dark:[--button-hover:color-mix(in_oklch,var(--dolingo-action-blue),var(--dolingo-action-blue-foreground)_5%)]",
          "border-2 border-[color:var(--dolingo-action-blue)] bg-(--dolingo-action-blue) text-[color:var(--dolingo-action-blue-foreground)]",
          "shadow-[0_4px_0_var(--dolingo-blue-edge)] hover:bg-(--button-hover) aria-expanded:bg-(--button-hover)",
        ],
        outline: [
          raisedButton,
          pressedButton,
          "border-2 border-border bg-background text-[color:var(--dolingo-link-blue)] shadow-[0_4px_0_var(--border)]",
          "hover:not-aria-pressed:bg-muted/60 aria-expanded:bg-muted aria-expanded:text-foreground",
        ],
        ghost: [
          pressedButton,
          "border border-transparent text-foreground shadow-none hover:not-aria-pressed:bg-muted aria-expanded:bg-muted dark:hover:not-aria-pressed:bg-muted/50",
        ],
        destructive:
          "border-2 border-[color:var(--dolingo-danger-fill)] bg-(--dolingo-danger-fill) text-[color:var(--dolingo-danger-ink)] hover:bg-[color-mix(in_oklch,var(--dolingo-danger-fill),white_6%)]",
        link:
          "border border-transparent text-[color:var(--dolingo-link-blue)] normal-case underline-offset-4 shadow-none hover:underline",
      },
      size: {
        xs: "h-9 gap-1 px-3.5 text-xs has-data-[icon=inline-start]:ps-2 has-data-[icon=inline-end]:pe-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-10 gap-1 px-4 has-data-[icon=inline-start]:ps-2 has-data-[icon=inline-end]:pe-2",
        default: "h-12 gap-1.5 px-5",
        lg: "h-14 gap-1.5 px-8 has-data-[icon=inline-start]:ps-3 has-data-[icon=inline-end]:pe-3",
        "icon-xs": "size-9 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-10",
        icon: "size-12",
        "icon-lg": "size-14",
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
