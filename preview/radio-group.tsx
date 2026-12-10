import { useId, useState } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";

function RadioRow({
  value,
  label,
  subdued,
}: {
  value: string;
  label: string;
  subdued?: boolean;
}) {
  const id = useId();
  return (
    <Field orientation="horizontal">
      <RadioGroupItem value={value} id={id} />
      <Label htmlFor={id} className={subdued ? "opacity-50" : undefined}>
        {label}
      </Label>
    </Field>
  );
}

function RadioCard({
  value,
  label,
  description,
}: {
  value: string;
  label: string;
  description?: string;
}) {
  const id = useId();
  return (
    <FieldLabel
      htmlFor={id}
      className="normal-case tracking-normal [&>[data-slot=field]]:p-3"
    >
      <Field orientation="horizontal">
        <RadioGroupItem
          value={value}
          id={id}
          aria-labelledby={id + "-title"}
          aria-describedby={description ? id + "-description" : undefined}
        />
        <FieldContent>
          <FieldTitle id={id + "-title"}>{label}</FieldTitle>
          {description && (
            <FieldDescription id={id + "-description"}>
              {description}
            </FieldDescription>
          )}
        </FieldContent>
      </Field>
    </FieldLabel>
  );
}

function BasicRadioGroup() {
  const t = useText();
  return (
    <div className="grid gap-4">
      <RadioGroup
        aria-label={t("显示密度", "Display density")}
        defaultValue="balanced"
      >
        <RadioRow value="roomy" label={t("宽松", "Roomy")} />
        <RadioRow value="balanced" label={t("适中", "Balanced")} />
        <RadioRow value="compact" label={t("紧凑", "Compact")} />
      </RadioGroup>
      <p className="text-sm text-muted-foreground">
        {t(
          "按 Tab 进入选项组，再用方向键切换。",
          "Press Tab to enter the group, then use the arrow keys to choose.",
        )}
      </p>
    </div>
  );
}

function DescriptionRadioGroup() {
  const t = useText();
  return (
    <RadioGroup
      aria-label={t("协作空间", "Workspace plan")}
      defaultValue="solo"
    >
      <RadioCard
        value="solo"
        label={t("个人", "Personal")}
        description={t(
          "整理自己的项目与资料。",
          "Organize your own projects and files.",
        )}
      />
      <RadioCard
        value="team"
        label={t("团队", "Team")}
        description={t(
          "共享文件，与同事协作。",
          "Share files and work with teammates.",
        )}
      />
      <RadioCard
        value="studio"
        label={t("工作室", "Studio")}
        description={t(
          "在一个空间管理多组项目。",
          "Manage several projects in one workspace.",
        )}
      />
    </RadioGroup>
  );
}

function FieldsetRadioGroup() {
  const t = useText();
  const id = useId();
  return (
    <FieldSet className="gap-3">
      <FieldLegend id={id}>{t("图像质量", "Image quality")}</FieldLegend>
      <FieldDescription id={id + "-description"}>
        {t(
          "选择导出图片的质量。",
          "Choose a quality level for exported images.",
        )}
      </FieldDescription>
      <RadioGroup
        aria-labelledby={id}
        aria-describedby={id + "-description"}
        defaultValue="standard"
      >
        <RadioRow value="high" label={t("高画质", "High")} />
        <RadioRow value="standard" label={t("标准", "Standard")} />
        <RadioRow value="small" label={t("小文件", "Small file")} />
      </RadioGroup>
    </FieldSet>
  );
}

function GridRadioGroup() {
  const t = useText();
  return (
    <RadioGroup
      aria-label={t("纸张尺寸", "Paper size")}
      defaultValue="a4"
      className="grid-cols-2 gap-2"
    >
      <RadioCard value="a5" label="A5" />
      <RadioCard value="a4" label="A4" />
      <RadioCard value="a3" label="A3" />
      <RadioCard value="letter" label={t("美式信纸", "Letter")} />
    </RadioGroup>
  );
}

function DisabledRadioGroup() {
  const t = useText();
  return (
    <RadioGroup
      disabled
      aria-label={t("更新频率（已锁定）", "Update frequency (locked)")}
      defaultValue="weekly"
    >
      <RadioRow value="daily" label={t("每日", "Daily")} subdued />
      <RadioRow value="weekly" label={t("每周", "Weekly")} subdued />
      <RadioRow value="monthly" label={t("每月", "Monthly")} subdued />
    </RadioGroup>
  );
}

function InvalidRadioGroup() {
  const t = useText();
  const id = useId();
  const [value, setValue] = useState("");
  return (
    <FieldSet className="gap-3">
      <FieldLegend id={id}>{t("通知方式", "Notification method")}</FieldLegend>
      <RadioGroup
        aria-labelledby={id}
        aria-describedby={value ? undefined : id + "-error"}
        aria-invalid={!value}
        required
        value={value}
        onValueChange={setValue}
      >
        <RadioRow value="email" label={t("电子邮件", "Email")} />
        <RadioRow value="sms" label={t("短信", "SMS")} />
        <RadioRow value="both" label={t("邮件和短信", "Email and SMS")} />
      </RadioGroup>
      {!value && (
        <FieldError id={id + "-error"}>
          {t("请选择一种通知方式。", "Choose a notification method.")}
        </FieldError>
      )}
    </FieldSet>
  );
}

export function DemoRadioGroup() {
  const t = useText();
  const examples = [
    { id: "basic", label: t("基础", "Basic"), Demo: BasicRadioGroup },
    {
      id: "descriptions",
      label: t("带说明", "With Descriptions"),
      Demo: DescriptionRadioGroup,
    },
    {
      id: "fieldset",
      label: t("带字段集", "With FieldSet"),
      Demo: FieldsetRadioGroup,
    },
    { id: "grid", label: t("网格布局", "Grid Layout"), Demo: GridRadioGroup },
    { id: "disabled", label: t("禁用", "Disabled"), Demo: DisabledRadioGroup },
    { id: "invalid", label: t("无效", "Invalid"), Demo: InvalidRadioGroup },
  ];
  return (
    <Tabs defaultValue="basic" className="w-full">
      <TabsList
        className="max-w-full flex-wrap group-data-horizontal/tabs:h-auto"
        aria-label={t("单选组示例", "Radio Group examples")}
      >
        {examples.map(({ id, label }) => (
          <TabsTrigger key={id} value={id}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {examples.map(({ id, Demo }) => (
        <TabsContent
          key={id}
          value={id}
          className="mx-auto w-full max-w-md px-2 py-4"
        >
          <Demo />
        </TabsContent>
      ))}
    </Tabs>
  );
}
