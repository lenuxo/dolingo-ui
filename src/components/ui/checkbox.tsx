"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { CheckIcon, MinusIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group/checkbox peer relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border-2 border-input outline-none transition-[background-color,border-color,box-shadow] motion-reduce:transition-none after:absolute after:-inset-x-3 after:-inset-y-2",
        "disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default",
        "dark:data-unchecked:bg-input/30 [&:is([data-checked],[data-indeterminate])]:border-primary [&:is([data-checked],[data-indeterminate])]:bg-primary [&:is([data-checked],[data-indeterminate])]:text-primary-foreground",
        "focus-visible:ring-3 focus-visible:[&:not([aria-invalid=true],[data-invalid])]:ring-ring/50 focus-visible:data-unchecked:[&:not([aria-invalid=true],[data-invalid])]:border-ring",
        "group-has-[>[data-slot=field]]/field-label:focus-visible:[&:not([aria-invalid=true],[data-invalid])]:ring-0 group-has-[>[data-slot=field]]/field-label:focus-visible:data-unchecked:[&:not([aria-invalid=true],[data-invalid])]:border-input",
        "[&:is([aria-invalid=true],[data-invalid])]:ring-3 [&:is([aria-invalid=true],[data-invalid])]:ring-destructive/20 dark:[&:is([aria-invalid=true],[data-invalid])]:ring-destructive/40 [&:is([aria-invalid=true],[data-invalid])[data-unchecked]]:border-destructive",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current [&>svg]:size-4"
      >
        <CheckIcon strokeWidth={2.5} aria-hidden="true" className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon strokeWidth={2.5} aria-hidden="true" className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
