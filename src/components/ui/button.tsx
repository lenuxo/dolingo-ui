import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[var(--dolingo-button-radius,1rem)] border border-transparent bg-clip-padding text-[15px] font-extrabold uppercase tracking-wide whitespace-nowrap transition-[background-color,box-shadow,translate] duration-100 motion-reduce:transition-none outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground border-2 border-primary shadow-[0_4px_0_var(--dolingo-button-edge)] hover:brightness-105 active:translate-y-px active:shadow-none motion-reduce:active:translate-y-0",
        outline:
          "border-2 border-input text-[color:var(--dolingo-link-blue)] bg-background shadow-[0_4px_0_var(--input)] active:translate-y-px active:shadow-none motion-reduce:active:translate-y-0 hover:bg-muted aria-expanded:bg-muted aria-expanded:text-foreground",
        secondary:
          "border-2 border-transparent shadow-[0_4px_0_var(--dolingo-blue-edge)] active:translate-y-px active:shadow-none motion-reduce:active:translate-y-0 bg-[var(--dolingo-action-blue)] text-white hover:brightness-105 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "border-2 border-destructive bg-destructive text-[var(--dolingo-danger-ink)] hover:brightness-105 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        link: "normal-case text-[color:var(--dolingo-link-blue)] underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-12 gap-2 px-5",
        xs: "h-9 gap-1 px-3.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-10 gap-1 px-4 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "h-14 gap-2 px-8",
        icon: "size-12",
        "icon-xs": "size-9 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-10",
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
