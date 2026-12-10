"use client"

import { useText } from "@/hooks/use-dolingo-locale"
import { cn } from "cn"
import { LoaderIcon } from "lucide-react"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const t = useText()

  return (
    <LoaderIcon
      data-slot="spinner"
      role="status"
      aria-label={t("加载中", "Loading")}
      strokeWidth={2.5}
      className={cn("size-4 shrink-0 animate-spin motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Spinner }
