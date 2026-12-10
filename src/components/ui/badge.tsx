import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "group/badge inline-flex min-h-6 w-fit min-w-0 max-w-full shrink-0 items-center justify-center gap-1 rounded-full border-2 border-transparent px-2.5 py-0.5 text-xs leading-4 font-extrabold tracking-[0.025em] uppercase wrap-anywhere transition-colors outline-none has-data-[icon=inline-start]:ps-1.5 has-data-[icon=inline-end]:pe-1.5 focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/25 motion-reduce:transition-none [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*=size-])]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [&:is(a[href],button)]:hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground [&:is(a[href],button)]:hover:bg-secondary/75",
        destructive:
          "bg-destructive/10 text-destructive dark:bg-destructive/15 [&:is(a[href],button)]:hover:bg-destructive/20",
        outline:
          "border-border bg-muted/70 text-foreground [&:is(a[href],button)]:hover:bg-muted",
        ghost:
          "text-foreground [&:is(a[href],button)]:hover:bg-muted",
        link: "text-primary underline-offset-4 [&:is(a[href],button)]:underline [&:is(a[href],button)]:hover:decoration-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
