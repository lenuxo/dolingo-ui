import * as React from "react"
import { cn } from "cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex min-w-0 items-center gap-2 text-xs leading-4 font-extrabold tracking-[0.053em] text-muted-foreground uppercase wrap-anywhere select-none",
        "data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 group-data-[disabled=true]:cursor-not-allowed group-data-[disabled=true]:opacity-50 group-data-[disabled=true]/field:cursor-not-allowed group-data-[disabled=true]/field:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 has-[:disabled,[data-disabled]:not([data-disabled=false])]:cursor-not-allowed has-[:disabled,[data-disabled]:not([data-disabled=false])]:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
