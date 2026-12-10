"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "group/input-otp flex w-fit min-w-0 max-w-full items-center gap-2 has-disabled:opacity-50 has-[[data-slot=input-otp][aria-invalid=true]]:[--otp-border:var(--destructive)]",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex min-w-0 items-center rounded-[var(--dolingo-button-radius,1rem)] shadow-[0_4px_0_var(--input)]",
        "has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
        "group-has-[[data-slot=input-otp][aria-invalid=true]]/input-otp:ring-3 group-has-[[data-slot=input-otp][aria-invalid=true]]/input-otp:ring-destructive/20 dark:group-has-[[data-slot=input-otp][aria-invalid=true]]/input-otp:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      aria-hidden="true"
      className={cn(
        "relative flex h-12 w-12 min-w-0 items-center justify-center border-y-2 border-e-2 border-[color:var(--otp-border,var(--input))] bg-muted text-lg font-extrabold text-foreground tabular-nums transition-[border-color,box-shadow] motion-reduce:transition-none",
        "first:rounded-s-[var(--dolingo-button-radius,1rem)] first:border-s-2 last:rounded-e-[var(--dolingo-button-radius,1rem)] aria-invalid:border-destructive",
        "data-[active=true]:z-10 data-[active=true]:border-[color:var(--otp-border,var(--ring))] data-[active=true]:ring-3 data-[active=true]:ring-ring/50",
        "data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/30 dark:data-[active=true]:aria-invalid:ring-destructive/50",
        "group-has-[[data-slot=input-otp][aria-invalid=true]]/input-otp:data-[active=true]:ring-destructive/30 dark:group-has-[[data-slot=input-otp][aria-invalid=true]]/input-otp:data-[active=true]:ring-destructive/50",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-5 w-0.5 animate-caret-blink rounded-full bg-current motion-reduce:animate-none" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className={cn("flex shrink-0 items-center text-muted-foreground", className)}
      role="separator"
      aria-hidden="true"
      {...props}
    >
      <MinusIcon className="size-4" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
