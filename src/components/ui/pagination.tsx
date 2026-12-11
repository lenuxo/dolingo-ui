"use client"

import { useText } from "@/hooks/use-dolingo-locale"
import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  const t = useText()
  return (
    <nav
      aria-label={t("分页", "Pagination")}
      data-slot="pagination"
      className={cn("mx-auto flex w-full min-w-0 justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex min-w-0 flex-wrap items-center justify-center gap-x-1 gap-y-2", className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
  disabled?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  disabled,
  href,
  onClick,
  size = "icon",
  "aria-disabled": ariaDisabled,
  ...props
}: PaginationLinkProps) {
  const unavailable = disabled || ariaDisabled === true || ariaDisabled === "true"

  return (
    <Button
      variant={isActive ? "outline" : "ghost"}
      size={size}
      className={cn(
        "cursor-pointer tabular-nums aria-disabled:cursor-not-allowed",
        size === "icon" && "size-9 sm:size-12",
        isActive && "border-[color:var(--dolingo-selection-border,var(--ring))] bg-secondary hover:not-aria-pressed:bg-secondary",
        className
      )}
      disabled={unavailable}
      nativeButton={false}
      render={
        <a
          href={unavailable ? undefined : href}
          onClick={unavailable ? undefined : onClick}
          role={href || unavailable ? "link" : "button"}
          aria-current={isActive ? "page" : undefined}
          data-slot="pagination-link"
          data-active={isActive}
          {...props}
        />
      }
    />
  )
}

function PaginationPrevious({
  className,
  text,
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  const t = useText()
  return (
    <PaginationLink
      aria-label={t("上一页", "Go to previous page")}
      size="default"
      className={cn("size-9 p-0 sm:h-12 sm:w-auto sm:pe-5 sm:ps-2", className)}
      {...props}
    >
      <ChevronLeftIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
      <span className="hidden sm:block">{text ?? t("上一页", "Previous")}</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  text,
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  const t = useText()
  return (
    <PaginationLink
      aria-label={t("下一页", "Go to next page")}
      size="default"
      className={cn("size-9 p-0 sm:h-12 sm:w-auto sm:pe-2 sm:ps-5", className)}
      {...props}
    >
      <span className="hidden sm:block">{text ?? t("下一页", "Next")}</span>
      <ChevronRightIcon aria-hidden="true" data-icon="inline-end" className="rtl:rotate-180" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const t = useText()
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center text-muted-foreground", className)}
      {...props}
    >
      <MoreHorizontalIcon aria-hidden="true" className="size-4" />
      <span className="sr-only">{t("更多页", "More pages")}</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
