import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full min-w-0 resize-none rounded-[var(--dolingo-button-radius,1rem)] border-2 border-input bg-muted px-4 py-3 text-base leading-6 font-bold text-foreground shadow-[0_4px_0_var(--input)] placeholder:text-muted-foreground md:text-[15px]",
        "transition-[border-color,box-shadow,background-color] outline-none motion-reduce:transition-none",
        "focus-visible:ring-3 focus-visible:not-aria-invalid:border-ring focus-visible:not-aria-invalid:ring-ring/50",
        "disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
