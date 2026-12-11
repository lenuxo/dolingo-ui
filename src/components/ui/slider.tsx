"use client"

import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

function Slider<Value extends number | readonly number[]>({
  className,
  defaultValue,
  value,
  getAriaLabel,
  getAriaValueText,
  ...props
}: SliderPrimitive.Root.Props<Value> &
  Pick<SliderPrimitive.Thumb.Props, "getAriaLabel" | "getAriaValueText">) {
  const initialValue = value ?? defaultValue
  const thumbCount = Array.isArray(initialValue) ? initialValue.length : 1

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={(state) =>
        cn(
          "min-w-0 data-horizontal:w-full data-vertical:h-full data-vertical:w-fit",
          typeof className === "function" ? className(state) : className
        )
      }
      defaultValue={defaultValue}
      value={value}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex touch-none cursor-pointer items-center justify-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-dragging:cursor-grabbing data-horizontal:min-h-9 data-horizontal:w-full data-vertical:h-full data-vertical:min-h-40 data-vertical:w-9 data-vertical:flex-col"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-muted inset-shadow-[0_1px_0_var(--border)] dark:bg-border data-horizontal:h-3 data-horizontal:w-full data-vertical:h-full data-vertical:w-3"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            index={index}
            data-slot="slider-thumb"
            getAriaLabel={getAriaLabel}
            getAriaValueText={getAriaValueText}
            aria-label={props["aria-label"]}
            aria-labelledby={getAriaLabel ? undefined : props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
            aria-valuetext={props["aria-valuetext"]}
            className={cn(
              "block size-4 shrink-0 cursor-grab rounded-full bg-primary-foreground shadow-[0_0_0_4px_var(--primary)] outline-none data-disabled:pointer-events-none data-dragging:cursor-grabbing",
              "transition-shadow hover:shadow-[0_0_0_4px_var(--primary),0_0_0_6px_var(--border)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-offset-[5px] has-[:focus-visible]:outline-ring motion-reduce:transition-none"
            )}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
