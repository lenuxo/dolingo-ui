"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"

const tooltipSurface =
  "relative origin-(--transform-origin) rounded-[16px] border-2 border-border bg-popover text-sm leading-5 text-popover-foreground wrap-anywhere"

const tooltipArrow = cn(
  "pointer-events-none size-3 rotate-45 rounded-[2px] border-t-2 border-l-2 border-inherit bg-inherit data-uncentered:invisible",
  "data-[side=bottom]:-top-[7px] data-[side=top]:-bottom-[7px] data-[side=top]:rotate-225",
  "data-[side=left]:-right-[7px] data-[side=left]:rotate-135 data-[side=right]:-left-[7px] data-[side=right]:-rotate-45",
  "data-[side=inline-start]:-end-[7px] data-[side=inline-start]:rotate-135 rtl:data-[side=inline-start]:-rotate-45",
  "data-[side=inline-end]:-start-[7px] data-[side=inline-end]:-rotate-45 rtl:data-[side=inline-end]:rotate-135"
)

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  collisionPadding = 8,
  arrowPadding = 12,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "collisionPadding" | "arrowPadding"
  >) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        arrowPadding={arrowPadding}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={(state) =>
            cn(
              tooltipSurface,
              "inline-flex w-fit max-w-[min(24rem,var(--available-width,100vw),calc(100vw-1rem))] items-center gap-2 px-4 py-2 font-bold **:data-[slot=kbd]:shrink-0 **:data-[slot=kbd]:font-bold",
              "transition-[scale,opacity] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none motion-reduce:transition-none",
              typeof className === "function" ? className(state) : className
            )
          }
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow
            data-slot="tooltip-arrow"
            className={tooltipArrow}
          />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, tooltipSurface, tooltipArrow }
