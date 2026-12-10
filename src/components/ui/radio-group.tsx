"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-input outline-none transition-[background-color,border-color,box-shadow] motion-reduce:transition-none after:absolute after:-inset-x-3 after:-inset-y-2",
        "disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default",
        "dark:data-unchecked:bg-input/30 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground",
        "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:data-unchecked:border-ring",
        "group-has-[>[data-slot=field]]/field-label:focus-visible:ring-0 group-has-[>[data-slot=field]]/field-label:focus-visible:data-unchecked:border-input",
        "[&:is([aria-invalid=true],[data-invalid],[data-slot=radio-group]:is([aria-invalid=true],[data-invalid])_*)]:ring-3 [&:is([aria-invalid=true],[data-invalid],[data-slot=radio-group]:is([aria-invalid=true],[data-invalid])_*)]:ring-destructive/20 dark:[&:is([aria-invalid=true],[data-invalid],[data-slot=radio-group]:is([aria-invalid=true],[data-invalid])_*)]:ring-destructive/40 [&:is([aria-invalid=true],[data-invalid],[data-slot=radio-group]:is([aria-invalid=true],[data-invalid])_*)[data-unchecked]]:border-destructive",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="grid size-5 place-items-center"
      >
        <span className="size-2.5 rounded-full bg-current" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
