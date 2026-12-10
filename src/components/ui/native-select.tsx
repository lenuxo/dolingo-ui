import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "relative w-fit min-w-0 max-w-full has-[select:disabled]:opacity-50",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "h-12 w-full min-w-0 cursor-pointer appearance-none truncate rounded-[var(--dolingo-button-radius,1rem)] border-2 border-input bg-muted py-1 ps-4 pe-8 text-base font-bold text-foreground shadow-[0_4px_0_var(--input)] outline-none transition-[border-color,background-color,box-shadow] md:text-[15px] motion-reduce:transition-none data-[size=sm]:h-11",
          "enabled:hover:bg-muted/70 disabled:cursor-not-allowed focus-visible:ring-3 focus-visible:not-aria-invalid:border-ring focus-visible:not-aria-invalid:ring-ring/50",
          "aria-invalid:border-destructive aria-invalid:shadow-[0_4px_0_var(--destructive)] aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 forced-colors:appearance-auto forced-colors:pe-2 forced-colors:focus-visible:outline forced-colors:aria-invalid:border-[Mark]"
        )}
        {...props}
      />
      <ChevronDownIcon className="pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground forced-colors:hidden" aria-hidden="true" data-slot="native-select-icon" />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
