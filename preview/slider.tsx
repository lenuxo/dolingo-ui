import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

export function DemoSlider() {
  const t = useText();
  const locale = useDolingoLocale();
  const [volume, setVolume] = useState(50);
  const [temperature, setTemperature] = useState([0.3, 0.7]);
  const formatNumber = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}>
        <div className="flex items-center justify-between gap-2 text-sm">
          <span>{t("音量", "Volume")}</span>
          <span aria-hidden="true" className="font-bold tabular-nums">{volume}%</span>
        </div>
        <Slider
          aria-label={t("音量", "Volume")}
          getAriaValueText={(_, value) => value + "%"}
          value={volume}
          onValueChange={setVolume}
        />
      </ControlExample>
      <ControlExample title={t("范围", "Range")}>
        <Slider
          aria-label={t("预算范围", "Budget range")}
          defaultValue={[25, 65]}
          minStepsBetweenValues={1}
          getAriaLabel={(index) => index === 0 ? t("最低预算", "Minimum budget") : t("最高预算", "Maximum budget")}
        />
      </ControlExample>
      <ControlExample title={t("多个滑块", "Multiple Thumbs")}>
        <Slider
          aria-label={t("三个区间点", "Three breakpoints")}
          defaultValue={[10, 30, 70]}
          getAriaLabel={(index) => t("区间点 " + (index + 1), "Breakpoint " + (index + 1))}
        />
      </ControlExample>
      <ControlExample title={t("禁用", "Disabled")}>
        <Slider aria-label={t("锁定音量", "Locked volume")} defaultValue={50} disabled />
      </ControlExample>
      <ControlExample title={t("垂直", "Vertical")}>
        <div className="flex flex-wrap gap-8">
          <div className="grid justify-items-center gap-2 text-sm">
            <Slider className="h-40" orientation="vertical" defaultValue={50} aria-label={t("低音", "Bass")} />
            <span>{t("低音", "Bass")}</span>
          </div>
          <div className="grid justify-items-center gap-2 text-sm">
            <Slider className="h-40" orientation="vertical" defaultValue={25} aria-label={t("高音", "Treble")} />
            <span>{t("高音", "Treble")}</span>
          </div>
        </div>
      </ControlExample>
      <ControlExample title={t("受控范围", "Controlled")}>
        <div className="flex items-center justify-between gap-2 text-sm">
          <span>{t("温度", "Temperature")}</span>
          <span aria-hidden="true" className="font-bold tabular-nums">
            {temperature.map((value) => formatNumber.format(value)).join(" – ")}
          </span>
        </div>
        <Slider
          aria-label={t("温度范围", "Temperature range")}
          getAriaLabel={(index) => index === 0 ? t("最低温度", "Minimum temperature") : t("最高温度", "Maximum temperature")}
          value={temperature}
          min={0}
          max={1}
          step={0.05}
          minStepsBetweenValues={1}
          locale={locale}
          onValueChange={setTemperature}
        />
        <Button variant="outline" size="xs" className="w-fit" onClick={() => setTemperature([0.3, 0.7])}>
          {t("重置范围", "Reset range")}
        </Button>
      </ControlExample>
    </div>
  );
}
