import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const increments = [0, 25, 50, 75, 100];
const uploads = [
  { name: "brief.pdf", initial: 45, steps: 8 },
  { name: "slides.pptx", initial: 78, steps: 4 },
  { name: "catalog.csv", initial: 12, steps: 16 },
  { name: "cover.webp", initial: 100, steps: 0 },
];
const intervalMs = 350;
const lastStep = Math.max(...uploads.map(({ steps }) => steps));

function UploadList() {
  const t = useText();
  const [step, setStep] = useState(0);
  const [active, setActive] = useState(false);
  const complete = step === lastStep;
  const running = active && !complete;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setStep((value) => Math.min(lastStep, value + 1)), intervalMs);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <>
      <ul className="grid divide-y rounded-[18px] border border-border bg-card px-4">
        {uploads.map(({ name, initial, steps }) => {
          const value = steps ? Math.round(initial + (100 - initial) * Math.min(1, step / steps)) : 100;
          const remaining = Math.ceil((steps - step) * intervalMs / 1000);
          const status = value === 100
            ? t("已完成", "Complete")
            : running
              ? t(`约 ${remaining} 秒`, `About ${remaining}s`)
              : step > 0 ? t("已暂停", "Paused") : `${value}%`;

          return (
            <li key={name} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-3 sm:grid-cols-[minmax(0,1fr)_8rem_5rem]">
              <span className="min-w-0 truncate text-sm font-semibold" title={name}>{name}</span>
              <Progress
                value={value}
                aria-label={t(`${name} 上传进度`, `${name} upload progress`)}
                className="order-last col-span-2 w-full sm:order-none sm:col-span-1"
              />
              <span className={value === 100 ? "text-end text-xs font-bold text-primary" : "text-end text-xs text-muted-foreground tabular-nums"}>
                {status}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" disabled={complete} onClick={() => setActive((active) => !active)}>
          {running ? t("暂停", "Pause") : step > 0 ? t("继续模拟", "Resume simulation") : t("开始模拟", "Start simulation")}
        </Button>
        <Button size="sm" variant="ghost" disabled={!active && step === 0} onClick={() => {
          setActive(false);
          setStep(0);
        }}>{t("重置", "Reset")}</Button>
      </div>
      <p role="status" className="text-sm text-primary empty:hidden">
        {complete && t("模拟上传已完成。", "Simulated uploads are complete.")}
      </p>
    </>
  );
}

export function DemoProgress() {
  const t = useText();
  const locale = useDolingoLocale();
  const [value, setValue] = useState(50);
  const percent = new Intl.NumberFormat(locale, { style: "percent" });

  function taskCount(task: number | null) {
    return t(`已完成 ${task ?? 0} / 12 项`, `${task ?? 0} of 12 complete`);
  }

  return (
    <div className="grid w-full min-w-0 items-start gap-6 lg:grid-cols-2">
      <ControlExample title={t("基础进度", "Progress Bar")}>
        <div className="grid gap-3">
          {increments.map((amount) => (
            <div key={amount} className="grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-3">
              <Progress value={amount} locale={locale} aria-label={t(`进度示例 ${amount}%`, `Progress example ${amount}%`)} />
              <span aria-hidden="true" className="text-end text-xs text-muted-foreground tabular-nums">{percent.format(amount / 100)}</span>
            </div>
          ))}
        </div>
      </ControlExample>
      <ControlExample title={t("带标签", "With Label")}>
        <Progress value={56} locale={locale}>
          <ProgressLabel>{t("上传进度", "Upload progress")}</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={7} max={12} getAriaValueText={(_, value) => taskCount(value)}>
          <ProgressLabel>{t("任务进度", "Task progress")}</ProgressLabel>
          <ProgressValue>{(_, value) => taskCount(value)}</ProgressValue>
        </Progress>
        <Progress value={null} aria-valuetext={t("正在准备，进度未知", "Preparing, progress unknown")}>
          <ProgressLabel>{t("正在准备", "Preparing")}</ProgressLabel>
        </Progress>
      </ControlExample>
      <ControlExample title={t("受控进度", "Controlled")}>
        <Progress value={value} locale={locale}>
          <ProgressLabel>{t("完成进度", "Completion")}</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Slider value={value} onValueChange={setValue} aria-label={t("调整完成进度", "Adjust completion")} />
      </ControlExample>
      <ControlExample title={t("文件上传列表", "File Upload List")}><UploadList /></ControlExample>
    </div>
  );
}
