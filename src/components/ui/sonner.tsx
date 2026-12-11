"use client"

import { useText } from "@/hooks/use-dolingo-locale"
import { cn } from "cn"
import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const buttonClass = cn(
  "group-data-[styled=true]/toast:h-auto! group-data-[styled=true]/toast:min-h-9 group-data-[styled=true]/toast:rounded-xl! group-data-[styled=true]/toast:px-3! group-data-[styled=true]/toast:py-1",
  "group-data-[styled=true]/toast:text-xs! group-data-[styled=true]/toast:font-extrabold! group-data-[styled=true]/toast:uppercase",
  "group-data-[styled=true]/toast:focus-visible:outline-2! group-data-[styled=true]/toast:focus-visible:outline-offset-2 group-data-[styled=true]/toast:focus-visible:outline-ring"
)

function Toaster({
  className,
  icons,
  style,
  toastOptions,
  ...props
}: ToasterProps) {
  const t = useText()
  const { theme = "system" } = useTheme()
  const { classNames, ...otherToastOptions } = toastOptions ?? {}

  return (
    <Sonner
      containerAriaLabel={t("通知", "Notifications")}
      closeButton
      theme={theme as ToasterProps["theme"]}
      className={cn("toaster group [font-family:inherit]!", className)}
      icons={{
        success: <CircleCheckIcon className="size-4 text-primary" />,
        info: <InfoIcon className="size-4 text-[var(--dolingo-link-blue,var(--primary))]" />,
        warning: <TriangleAlertIcon className="size-4 text-[color:var(--dolingo-warning-foreground,currentColor)]" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin motion-reduce:animate-none" />,
        ...icons,
      }}
      style={{
        "--width": "24rem",
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)",
        "--border-radius": "18px",
        ...style,
      } as React.CSSProperties}
      toastOptions={{
        closeButtonAriaLabel: t("关闭通知", "Close notification"),
        ...otherToastOptions,
        classNames: {
          ...classNames,
          toast: cn(
            "cn-toast group/toast data-[styled=true]:min-h-18 data-[styled=true]:flex-wrap data-[styled=true]:gap-2! data-[styled=true]:px-4! data-[styled=true]:py-3!",
            "data-[styled=true]:shadow-[0_8px_0_var(--normal-border)]! data-[styled=true]:focus-visible:outline-2! data-[styled=true]:focus-visible:outline-offset-2 data-[styled=true]:focus-visible:outline-ring",
            classNames?.toast
          ),
          content: cn("group-data-[styled=true]/toast:min-w-20! group-data-[styled=true]/toast:gap-1!", classNames?.content),
          title: cn("group-data-[styled=true]/toast:text-sm! group-data-[styled=true]/toast:leading-5! group-data-[styled=true]/toast:font-bold!", classNames?.title),
          description: cn("group-data-[styled=true]/toast:text-sm! group-data-[styled=true]/toast:leading-5! group-data-[styled=true]/toast:group-data-[rich-colors=false]/toast:text-muted-foreground!", classNames?.description),
          actionButton: cn(
            buttonClass,
            "group-data-[styled=true]/toast:border-2! group-data-[styled=true]/toast:border-border! group-data-[styled=true]/toast:bg-popover! group-data-[styled=true]/toast:text-[var(--dolingo-link-blue,var(--primary))]! group-data-[styled=true]/toast:shadow-[0_3px_0_var(--border)]",
            "group-data-[styled=true]/toast:hover:bg-muted! group-data-[styled=true]/toast:active:translate-y-px group-data-[styled=true]/toast:active:shadow-none motion-reduce:active:translate-y-0",
            classNames?.actionButton
          ),
          cancelButton: cn(
            buttonClass,
            "group-data-[styled=true]/toast:bg-muted! group-data-[styled=true]/toast:text-foreground!",
            classNames?.cancelButton
          ),
          closeButton: cn(
            "group-data-[styled=true]/toast:static! group-data-[styled=true]/toast:order-last group-data-[styled=true]/toast:size-9! group-data-[styled=true]/toast:shrink-0 group-data-[styled=true]/toast:transform-none!",
            "group-data-[styled=true]/toast:rounded-xl! group-data-[styled=true]/toast:border-transparent! group-data-[styled=true]/toast:bg-transparent! group-data-[styled=true]/toast:text-muted-foreground!",
            "group-data-[styled=true]/toast:hover:bg-muted! group-data-[styled=true]/toast:hover:text-foreground! group-data-[styled=true]/toast:focus-visible:outline-2! group-data-[styled=true]/toast:focus-visible:outline-ring group-data-[styled=true]/toast:[&_svg]:size-4",
            classNames?.closeButton
          ),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
