"use client"

import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex min-w-0 flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )}
      {...props}
    />
  )
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 max-w-full font-extrabold wrap-anywhere data-[variant=label]:text-sm data-[variant=legend]:text-base",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full min-w-0 flex-col gap-7 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className
      )}
      {...props}
    />
  )
}

const fieldVariants = cva(
  "group/field flex w-full min-w-0 gap-3 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal: [
          "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto",
          "has-[>[data-slot=field-content]]:[&>:is([role=checkbox],[role=radio],[role=switch])]:mt-px",
          "[&>[data-slot=field-content]+:is([data-slot=input],[data-slot=textarea],[data-slot=input-group],[data-slot=select-trigger],[data-slot=native-select-wrapper],[data-slot=slider])]:min-w-0 [&>[data-slot=field-content]+:is([data-slot=input],[data-slot=textarea],[data-slot=input-group],[data-slot=select-trigger],[data-slot=native-select-wrapper],[data-slot=slider])]:flex-1",
        ],
        responsive: [
          "flex-col *:w-full [&>.sr-only]:w-auto @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto",
          "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>:is([role=checkbox],[role=radio],[role=switch])]:mt-px",
          "@md/field-group:[&>[data-slot=field-content]+:is([data-slot=input],[data-slot=textarea],[data-slot=input-group],[data-slot=select-trigger],[data-slot=native-select-wrapper],[data-slot=slider])]:min-w-0 @md/field-group:[&>[data-slot=field-content]+:is([data-slot=input],[data-slot=textarea],[data-slot=input-group],[data-slot=select-trigger],[data-slot=native-select-wrapper],[data-slot=slider])]:flex-1",
        ],
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

function Field({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex min-w-0 flex-1 flex-col gap-1 leading-snug",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit max-w-full gap-2 leading-snug group-data-[invalid=true]/field:text-destructive",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-[18px] has-[>[data-slot=field]]:border-2 has-[>[data-slot=field]]:border-border *:data-[slot=field]:p-4",
        "has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]:not([data-disabled=false])]:cursor-pointer has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]:not([data-disabled=false])]:hover:bg-input/15",
        "has-[>[data-slot=field]:has([data-checked])]:not-has-[:focus-visible]:border-primary/40 has-[>[data-slot=field]:has([data-checked])]:bg-primary/5 dark:has-[>[data-slot=field]:has([data-checked])]:bg-primary/10",
        "has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit max-w-full items-center gap-2 text-sm font-extrabold wrap-anywhere group-data-[invalid=true]/field:text-destructive group-data-[disabled=true]/field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-start text-sm leading-normal font-normal tracking-normal normal-case wrap-anywhere text-muted-foreground [[data-variant=legend]+&]:-mt-1.5",
        "[&:where([data-slot=field]>[data-slot=field-label]+[data-slot=field-description])]:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}) {
  const hasContent = children != null && typeof children !== "boolean" && children !== ""

  return (
    <div
      data-slot="field-separator"
      data-content={hasContent}
      className={cn(
        "-my-2 flex min-h-5 min-w-0 items-center gap-2 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      )}
      {...props}
    >
      <Separator className="min-w-0 flex-1" />
      {hasContent && (
        <>
          <span className="min-w-0 text-center wrap-anywhere text-muted-foreground" data-slot="field-separator-content">
            {children}
          </span>
          <span aria-hidden="true" className="h-px min-w-0 flex-1 bg-border" />
        </>
      )}
    </div>
  )
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  const messages = [...new Set(errors?.map((error) => error?.message?.trim()).filter((message): message is string => Boolean(message)))]
  const content = children ?? (
    messages.length > 1
      ? <ul className="ms-4 flex list-disc flex-col gap-1">{messages.map((message) => <li key={message}>{message}</li>)}</ul>
      : messages[0]
  )

  if (content == null || content === false || content === "") {
    return null
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-sm font-medium wrap-anywhere text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  )
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}
