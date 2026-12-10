"use client"

import { useDolingoLocale } from "@/hooks/use-dolingo-locale"
import { enUS, zhCN } from "react-day-picker/locale"
import * as React from "react"
import { cn } from "cn"
import {
  DayPicker,
  DateLib,
  getDefaultClassNames,
  type DayButton,
  type Labels,
  type Locale,
} from "react-day-picker"

import { Button, buttonVariants } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react"

const chineseLabels: Partial<Labels> = {
  labelNav: () => "日历导航",
  labelNext: () => "下个月",
  labelPrevious: () => "上个月",
  labelMonthDropdown: () => "选择月份",
  labelYearDropdown: () => "选择年份",
  labelWeekNumberHeader: () => "周数",
  labelWeekNumber: (number) => `第 ${number} 周`,
  labelDayButton: (date, modifiers, options, dateLib) => {
    const formatted = (dateLib ?? new DateLib(options)).format(date, "PPPP")
    return [modifiers.today && "今天", formatted, modifiers.selected && "已选中"].filter(Boolean).join("，")
  },
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale: requestedLocale,
  formatters,
  labels,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const language = useDolingoLocale()
  const locale = requestedLocale ?? (language === "zh-CN" ? zhCN : enUS)
  const defaultClassNames = getDefaultClassNames()
  const navButtonClass = cn(buttonVariants({ variant: buttonVariant }), "size-(--cell-size) p-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-50")
  const LocalizedDayButton = React.useMemo(() => {
    return (props: React.ComponentProps<typeof DayButton>) => <CalendarDayButton locale={locale} {...props} />
  }, [locale])

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar rounded-[10px] border border-border bg-card p-3 text-card-foreground [--cell-radius:var(--dolingo-button-radius,1rem)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:border-transparent in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:border-transparent in-data-[slot=popover-content]:bg-transparent",
        className
      )}
      captionLayout={captionLayout}
      locale={locale}
      labels={{ ...(locale?.code === zhCN.code ? chineseLabels : undefined), ...labels }}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(navButtonClass, defaultClassNames.button_previous),
        button_next: cn(navButtonClass, defaultClassNames.button_next),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-semibold",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-full border border-border bg-card has-[select:enabled:hover]:bg-muted has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-ring has-[select:disabled]:opacity-50",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 size-full cursor-pointer bg-popover text-popover-foreground opacity-0 disabled:cursor-not-allowed",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "font-semibold select-none",
          captionLayout === "label"
            ? "text-sm"
            : "flex h-(--cell-size) items-center gap-1 ps-3 pe-2 text-sm [&>svg]:size-3.5 [&>svg]:shrink-0 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "w-(--cell-size) text-[0.8rem] font-normal text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("flex w-full", defaultClassNames.week),
        weeks: cn("mt-2 block", defaultClassNames.weeks),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative size-(--cell-size) p-0 text-center select-none [&:last-child[data-selected]]:rounded-e-(--cell-radius)",
          props.showWeekNumber
            ? "[&:nth-child(2)[data-selected]]:rounded-s-(--cell-radius)"
            : "[&:first-child[data-selected]]:rounded-s-(--cell-radius)",
          defaultClassNames.day
        ),
        range_start: cn(
          "rounded-s-(--cell-radius) bg-accent",
          defaultClassNames.range_start
        ),
        range_middle: cn("bg-accent text-accent-foreground", defaultClassNames.range_middle),
        range_end: cn(
          "rounded-e-(--cell-radius) bg-accent",
          defaultClassNames.range_end
        ),
        today: cn(
          "not-data-selected:rounded-(--cell-radius) not-data-selected:bg-muted",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        footer: cn("mt-3 text-xs text-muted-foreground", defaultClassNames.footer),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4 rtl:rotate-180", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon className={cn("size-4 rtl:rotate-180", className)} {...props} />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: LocalizedDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames()
  const { focused, outside, range_start, range_end, range_middle, selected } = modifiers
  const single = selected && !range_start && !range_end && !range_middle
  const solid = single || range_start || range_end

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (focused) ref.current?.focus()
  }, [focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={single}
      data-range-start={range_start}
      data-range-end={range_end}
      data-range-middle={range_middle}
      className={cn(
        "relative flex size-(--cell-size) flex-col gap-0.5 rounded-(--cell-radius) border-0 text-sm leading-none font-bold normal-case tracking-normal enabled:cursor-pointer focus-visible:z-10 focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:translate-y-0 [&>span]:text-[0.625rem] [&>span]:font-medium",
        outside && !selected && "text-muted-foreground",
        range_middle && "text-accent-foreground hover:bg-accent/60 dark:hover:bg-accent/60",
        solid && "bg-primary text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90 focus-visible:outline-primary-foreground",
        defaultClassNames.day_button,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
