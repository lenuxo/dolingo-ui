import { useId, useState } from "react";
import type { ComponentProps } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

function LabeledSwitch({ label, ...props }: ComponentProps<typeof Switch> & { label: string }) {
  const id = useId();
  return (
    <div className="flex min-h-9 items-center gap-4">
      <Switch id={id} {...props} />
      <Label htmlFor={id} className={props.disabled ? "opacity-50" : undefined}>{label}</Label>
    </div>
  );
}

export function DemoSwitch() {
  const t = useText();
  const [sync, setSync] = useState(false);
  const id = useId();
  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ControlExample title={t("基础与标签", "Basic and label")}>
        <LabeledSwitch label={t("自动保存", "Autosave")} />
        <LabeledSwitch label={t("显示通知", "Show notifications")} defaultChecked />
      </ControlExample>
      <ControlExample title={t("带说明", "With description")}>
        <Field orientation="horizontal" className="justify-between rounded-xl border border-border p-4">
          <div className="grid gap-1">
            <FieldLabel htmlFor={id}>{t("跨设备同步", "Sync across devices")}</FieldLabel>
            <FieldDescription id={id + "-hint"}>{t("在各设备上使用相同的设置。", "Use the same preferences on each device.")}</FieldDescription>
          </div>
          <Switch id={id} aria-describedby={id + "-hint"} checked={sync} onCheckedChange={setSync} />
        </Field>
        <p role="status" className="text-sm text-muted-foreground">{sync ? t("同步已开启", "Sync on") : t("同步已关闭", "Sync off")}</p>
      </ControlExample>
      <ControlExample title={t("尺寸与禁用", "Sizes and disabled")}>
        <LabeledSwitch label={t("小号", "Small")} size="sm" />
        <LabeledSwitch label={t("默认尺寸", "Default size")} />
        <LabeledSwitch label={t("关闭且禁用", "Off and disabled")} disabled />
        <LabeledSwitch label={t("开启且禁用", "On and disabled")} defaultChecked disabled />
        <Field data-invalid="true">
          <LabeledSwitch label={t("确认偏好设置", "Confirm preferences")} aria-invalid="true" aria-describedby={id + "-error"} />
          <FieldError id={id + "-error"}>{t("请确认后继续。", "Confirm to continue.")}</FieldError>
        </Field>
      </ControlExample>
    </div>
  );
}
