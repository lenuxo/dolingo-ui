import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-[var(--dolingo-button-radius,1rem)] border-2 border-input bg-muted px-4 py-1 text-base font-bold text-foreground shadow-[0_4px_0_var(--input)] transition-[border-color,box-shadow,background-color] outline-none motion-reduce:transition-none md:text-[15px]",
        "placeholder:text-muted-foreground file:me-2 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-foreground",
        "focus-visible:ring-3 focus-visible:not-aria-invalid:border-ring focus-visible:not-aria-invalid:ring-ring/50",
        "disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
