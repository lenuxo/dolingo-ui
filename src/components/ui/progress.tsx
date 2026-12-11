"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

function Progress({
  className,
  children,
  value,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={(state) =>
        cn("flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-3", typeof className === "function" ? className(state) : className)
      }
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={(state) =>
        cn(
          "relative flex h-4 w-full min-w-0 items-center overflow-hidden rounded-full bg-[color:var(--dolingo-progress-track,var(--muted))]",
          typeof className === "function" ? className(state) : className
        )
      }
      data-slot="progress-track"
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={(state) =>
        cn(
          "h-full rounded-full bg-primary transition-[width] duration-150 ease-out motion-reduce:transition-none",
          "data-[indeterminate]:mx-auto data-[indeterminate]:w-1/3 data-[indeterminate]:bg-primary/75 data-[indeterminate]:[background-image:repeating-linear-gradient(135deg,transparent_0_4px,color-mix(in_oklab,var(--background)_36%,transparent)_4px_8px)] motion-safe:data-[indeterminate]:animate-pulse",
          typeof className === "function" ? className(state) : className
        )
      }
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={(state) =>
        cn(
          "min-w-0 flex-1 text-sm leading-5 font-medium text-foreground wrap-anywhere",
          typeof className === "function" ? className(state) : className
        )
      }
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={(state) =>
        cn(
          "ms-auto min-w-0 max-w-full text-end text-sm leading-5 text-muted-foreground tabular-nums wrap-anywhere",
          typeof className === "function" ? className(state) : className
        )
      }
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
