import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { useState, type ComponentProps } from "react";
import type { DateRange } from "react-day-picker";
import { ControlExample } from "./control-example";

const date = (day: number) => new Date(2026, 1, day);
const previewDates = { defaultMonth: date(1), today: date(11), fixedWeeks: true };
const compact = "[--cell-size:clamp(1.625rem,calc((100cqw_-_1.625rem)/7),2rem)]";
const withWeekNumber = "[--cell-size:clamp(1.5rem,calc((100cqw_-_1.625rem)/8),2rem)]";
const withRates = "[--cell-size:clamp(1.75rem,calc((100cqw_-_1.625rem)/7),3rem)]";

function RateDayButton({ day, modifiers, children, ...props }: ComponentProps<typeof CalendarDayButton>) {
  const locale = useDolingoLocale();
  const t = useText();
  const rate = [0, 6].includes(day.date.getDay()) ? 120 : 95;
  const price = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(rate);

  return (
    <CalendarDayButton
      {...props}
      day={day}
      modifiers={modifiers}
      aria-label={modifiers.outside ? props["aria-label"] : `${props["aria-label"]}, ${t(`${price} 每晚`, `${price} per night`)}`}
    >
      {children}
      {!modifiers.outside && <span aria-hidden="true">{price}</span>}
    </CalendarDayButton>
  );
}

export function DemoCalendar() {
  const locale = useDolingoLocale();
  const t = useText();
  const [single, setSingle] = useState<Date | undefined>(date(11));
  const [multiple, setMultiple] = useState<Date[] | undefined>([date(4), date(9)]);
  const [weekDate, setWeekDate] = useState<Date | undefined>(date(3));
  const [booking, setBooking] = useState<Date | undefined>(date(3));
  const [range, setRange] = useState<DateRange | undefined>({ from: date(12), to: date(20) });
  const format = (date: Date) => new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }).format(date);
  const count = multiple?.length ?? 0;

  return (
    <div className="grid min-w-0 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      <ControlExample title={t("单选", "Single")}>
        <div className="@container min-w-0">
          <Calendar {...previewDates} className={compact} captionLayout="dropdown" startMonth={new Date(2024, 0)} endMonth={new Date(2028, 11)} mode="single" selected={single} onSelect={setSingle} footer={single ? t(`已选 ${format(single)}`, `Selected ${format(single)}`) : t("请选择一个日期。", "Select a date.")} />
        </div>
      </ControlExample>
      <ControlExample title={t("多选", "Multiple")}>
        <div className="@container min-w-0">
          <Calendar {...previewDates} className={compact} mode="multiple" selected={multiple} onSelect={setMultiple} footer={t(`已选 ${count} 个日期`, `${count} ${count === 1 ? "date" : "dates"} selected`)} />
        </div>
      </ControlExample>
      <ControlExample title={t("周数", "Week Numbers")}>
        <div className="@container min-w-0">
          <Calendar {...previewDates} className={withWeekNumber} mode="single" showWeekNumber selected={weekDate} onSelect={setWeekDate} />
        </div>
      </ControlExample>
      <ControlExample title={t("已预订日期", "Booked Dates")}>
        <div className="@container min-w-0">
          <Calendar {...previewDates} className={compact} mode="single" selected={booking} onSelect={setBooking} disabled={{ from: date(12), to: date(26) }} footer={t("2 月 12 日至 26 日已订满。", "February 12–26 is fully booked.")} />
        </div>
      </ControlExample>
      <div className="min-w-0 sm:col-span-2 lg:col-span-2">
        <ControlExample title={t("日期范围", "Range")}>
          <div className="@container min-w-0">
            <Calendar
              {...previewDates}
              className={withRates}
              mode="range"
              selected={range}
              onSelect={setRange}
              components={{ DayButton: RateDayButton }}
              footer={range?.from && range.to ? t(`${format(range.from)} 至 ${format(range.to)}`, `${format(range.from)} to ${format(range.to)}`) : t("请选择入住和退房日期。", "Select check-in and check-out dates.")}
            />
          </div>
        </ControlExample>
      </div>
    </div>
  );
}
