"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  const gapStyle = { "--gap": spacing } as React.CSSProperties
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      orientation={orientation}
      style={typeof style === "function"
        ? (state) => ({ ...gapStyle, ...style(state) })
        : { ...gapStyle, ...style }}
      className={cn(
        "group/toggle-group flex w-fit max-w-full flex-row items-center gap-[--spacing(var(--gap))] data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)
  const itemVariant = context.variant ?? variant
  const itemSize = context.size ?? size

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={itemVariant}
      data-size={itemSize}
      data-spacing={context.spacing}
      className={cn(
        toggleVariants({ variant: itemVariant, size: itemSize }),
        "relative shrink-0 focus-visible:z-10 data-[spacing=0]:rounded-none",
        "group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-s-[var(--dolingo-button-radius,1rem)] group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-e-[var(--dolingo-button-radius,1rem)]",
        "group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-[var(--dolingo-button-radius,1rem)] group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-[var(--dolingo-button-radius,1rem)]",
        "group-data-horizontal/toggle-group:data-[spacing=0]:[&:is([data-variant=outline]+[data-variant=outline])]:border-s-0 group-data-vertical/toggle-group:data-[spacing=0]:[&:is([data-variant=outline]+[data-variant=outline])]:border-t-0",
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
