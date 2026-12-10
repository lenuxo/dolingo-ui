"use client"

import { useText } from "@/hooks/use-dolingo-locale"
import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const t = useText()
  return (
    <Loader2Icon data-slot="spinner" role="status" aria-label={t("加载中", "Loading")} className={cn("size-4 animate-spin", className)} {...props} />
  )
}

export { Spinner }
