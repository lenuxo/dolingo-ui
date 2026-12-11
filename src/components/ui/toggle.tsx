import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const toggleVariants = cva(
  [
    "group/toggle inline-flex cursor-pointer items-center justify-center gap-1 rounded-[var(--dolingo-button-radius,1rem)] text-xs font-extrabold whitespace-nowrap tracking-wide text-foreground uppercase transition-[background-color,border-color,box-shadow] outline-none motion-reduce:transition-none enabled:hover:not-aria-pressed:bg-muted/70",
    "aria-pressed:bg-secondary aria-pressed:text-[color:var(--dolingo-link-blue,var(--secondary-foreground))] aria-pressed:inset-shadow-[0_0_0_2px_var(--dolingo-selection-border,var(--ring))]",
    "focus-visible:ring-3 focus-visible:not-aria-invalid:border-ring focus-visible:not-aria-invalid:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-2 border-border bg-transparent",
      },
      size: {
        default: "h-12 min-w-12 px-3 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
        sm: "h-10 min-w-10 px-3 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        lg: "h-14 min-w-14 px-4 has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
