"use client"

import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import type * as React from "react"

import "./marker.css"

type MarkerVariant = "default" | "border" | "separator"

function Marker({
  className,
  variant = "default",
  render,
  ref,
  ...props
}: useRender.ComponentProps<"div", { variant: MarkerVariant }> & {
  variant?: MarkerVariant
}) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { variant },
    props: {
      "data-slot": "marker",
      className: cn(
        "flex w-full min-w-0 items-center gap-2 text-start text-sm leading-5 text-muted-foreground",
        "[&:is(a,button)]:cursor-pointer [&:is(a,button)]:rounded-sm [&:is(a,button):hover]:text-foreground [&:is(a,button):focus-visible]:outline-2 [&:is(a,button):focus-visible]:outline-offset-2 [&:is(a,button):focus-visible]:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        variant === "border" && "border-b border-border pb-2",
        variant === "separator" && "after:ms-1 after:h-px after:min-w-6 after:flex-1 after:bg-border",
        className
      ),
      ...props,
    },
  })
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn("inline-flex size-4 shrink-0 items-center justify-center [&>svg]:size-full", className)}
      {...props}
    />
  )
}

function MarkerContent({
  className,
  shimmer = false,
  ...props
}: React.ComponentProps<"span"> & { shimmer?: boolean }) {
  return (
    <span
      data-slot="marker-content"
      data-shimmer={shimmer || undefined}
      className={cn("min-w-0 font-medium wrap-break-word [&_a]:underline [&_a]:underline-offset-3 [&_strong]:font-bold", className)}
      {...props}
    />
  )
}

export { Marker, MarkerContent, MarkerIcon }
