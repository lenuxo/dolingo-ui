import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Separator } from "@/components/ui/separator"

const buttonGroupVariants = cva(
  [
    "flex w-fit min-w-0 max-w-full items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2",
    "*:data-[slot=select-trigger]:border-2 *:data-[slot=select-trigger]:shadow-[0_4px_0_var(--input)]",
    "*:data-[slot=select-trigger]:data-[size=default]:h-12 *:data-[slot=select-trigger]:data-[size=sm]:h-10",
    "[&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit",
    "not-has-[>[data-slot=button-group]]:[&>[data-slot]:not([hidden],[data-slot=button-group-separator])]:rounded-none",
  ],
  {
    variants: {
      orientation: {
        horizontal: [
          "[&>input:not([aria-hidden=true],[type=hidden])]:min-w-0 [&>input:not([aria-hidden=true],[type=hidden])]:flex-1",
          "not-has-[>[data-slot=button-group]]:[&>:nth-child(1_of_[data-slot]:not([hidden],[data-slot=button-group-separator]))]:rounded-s-[var(--dolingo-button-radius,1rem)]!",
          "not-has-[>[data-slot=button-group]]:[&>:nth-last-child(1_of_[data-slot]:not([hidden],[data-slot=button-group-separator]))]:rounded-e-[var(--dolingo-button-radius,1rem)]!",
          "not-has-[>[data-slot=button-group]]:[&>:nth-child(n+2_of_[data-slot]:not([hidden],[data-slot=button-group-separator]))]:border-s-0",
        ],
        vertical: [
          "flex-col",
          "not-has-[>[data-slot=button-group]]:[&>:nth-child(1_of_[data-slot]:not([hidden],[data-slot=button-group-separator]))]:rounded-t-[var(--dolingo-button-radius,1rem)]!",
          "not-has-[>[data-slot=button-group]]:[&>:nth-last-child(1_of_[data-slot]:not([hidden],[data-slot=button-group-separator]))]:rounded-b-[var(--dolingo-button-radius,1rem)]!",
          "not-has-[>[data-slot=button-group]]:[&>:nth-child(n+2_of_[data-slot]:not([hidden],[data-slot=button-group-separator]))]:border-t-0",
        ],
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[var(--dolingo-button-radius,1rem)] border-2 border-border shadow-[0_4px_0_var(--border)] bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  })
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch bg-border data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
