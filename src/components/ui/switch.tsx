"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex h-[18px] w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-input transition-[background-color,box-shadow] outline-none motion-reduce:transition-none data-checked:bg-primary data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[size=sm]:[--switch-travel:0.5rem] [--switch-travel:1rem]",
        "after:absolute after:-inset-x-3 after:-inset-y-3.5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        "focus-visible:not-aria-invalid:ring-3 focus-visible:not-aria-invalid:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background aria-invalid:ring-3 aria-invalid:ring-destructive/30 dark:aria-invalid:ring-destructive/50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none -ms-px block size-5 shrink-0 rounded-full bg-background ring-2 ring-input transition-[translate,box-shadow] motion-reduce:transition-none data-checked:translate-x-(--switch-travel) rtl:data-checked:-translate-x-(--switch-travel) group-data-[size=sm]/switch:size-4 dark:bg-foreground"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
