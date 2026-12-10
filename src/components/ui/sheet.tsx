"use client"

import { useText } from "@/hooks/use-dolingo-locale"
import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

const sheetSides = {
  top: "inset-x-0 top-0 border-b-2 shadow-[0_6px_0_var(--border)] motion-safe:data-starting-style:-translate-y-10 motion-safe:data-ending-style:-translate-y-10",
  right: "inset-y-0 right-0 h-dvh w-3/4 max-w-[min(24rem,100%)] border-l-2 shadow-[-6px_0_0_var(--border)] motion-safe:data-starting-style:translate-x-10 motion-safe:data-ending-style:translate-x-10",
  bottom: "inset-x-0 bottom-0 border-t-2 shadow-[0_-6px_0_var(--border)] motion-safe:data-starting-style:translate-y-10 motion-safe:data-ending-style:translate-y-10",
  left: "inset-y-0 left-0 h-dvh w-3/4 max-w-[min(24rem,100%)] border-r-2 shadow-[6px_0_0_var(--border)] motion-safe:data-starting-style:-translate-x-10 motion-safe:data-ending-style:-translate-x-10",
}

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={(state) =>
        cn(
          "fixed inset-0 z-50 bg-black/80 transition-opacity duration-150 motion-safe:data-ending-style:opacity-0 motion-safe:data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs motion-reduce:transition-none",
          typeof className === "function" ? className(state) : className
        )
      }
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: keyof typeof sheetSides
  showCloseButton?: boolean
}) {
  const t = useText()

  return (
    <SheetPrimitive.Portal data-slot="sheet-portal">
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={(state) =>
          cn(
            "fixed z-50 flex max-h-dvh min-w-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain border-border bg-popover bg-clip-padding text-sm leading-5 text-popover-foreground outline-none",
            "transition-[translate,opacity] duration-200 ease-out motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:opacity-0 motion-reduce:transition-none",
            "has-[>[data-sheet-dismiss]]:[&_[data-slot=sheet-header]]:pe-16",
            sheetSides[side],
            typeof className === "function" ? className(state) : className
          )
        }
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetClose
            data-sheet-dismiss=""
            aria-label={t("关闭", "Close")}
            render={<Button variant="ghost" className="absolute end-3 top-3 sm:end-4 sm:top-4" size="icon-sm" />}
          >
            <XIcon aria-hidden="true" />
          </SheetClose>
        )}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex min-w-0 shrink-0 flex-col gap-1.5 px-4 py-4 sm:px-6 sm:py-6", className)}
      {...props}
    />
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn(
        "min-h-0 min-w-0 flex-auto overflow-y-auto overscroll-contain px-4 pt-1 pb-3 sm:px-6",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex shrink-0 flex-col gap-2 px-4 py-4 sm:px-6 sm:py-6", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={(state) => cn("text-base leading-6 font-extrabold text-foreground wrap-anywhere", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={(state) => cn("text-sm leading-5 text-muted-foreground wrap-anywhere", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
