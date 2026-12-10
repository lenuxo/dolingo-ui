import { useId, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel,
  FieldLegend, FieldSeparator, FieldSet, FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

type ControlAttributes = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  disabled?: boolean;
};

function LabeledField({
  label, hint, error, disabled, marker, layout, hintFirst, children,
}: {
  label: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  marker?: ReactNode;
  layout?: ComponentProps<typeof Field>["orientation"];
  hintFirst?: boolean;
  children: (attributes: ControlAttributes) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? id + "-hint" : undefined;
  const errorId = error ? id + "-error" : undefined;
  const inline = layout === "horizontal" || layout === "responsive";
  const labelElement = <FieldLabel htmlFor={id}>{label}{marker}</FieldLabel>;
  const description = hint && <FieldDescription id={hintId}>{hint}</FieldDescription>;
  const feedback = error && <FieldError id={errorId}>{error}</FieldError>;

  return (
    <Field orientation={layout} data-invalid={Boolean(error) || undefined} data-disabled={disabled}>
      {inline ? (
        <FieldContent>{labelElement}{description}{feedback}</FieldContent>
      ) : (
        <>{labelElement}{hintFirst && description}</>
      )}
      {children({
        id,
        "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
        "aria-invalid": error ? true : undefined,
        disabled,
      })}
      {!inline && !hintFirst && description}
      {!inline && feedback}
    </Field>
  );
}

function FieldForm() {
  const t = useText();
  const id = useId();
  const [name, setName] = useState("");
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(false);
  const errors = checked ? [
    name.trim().length < 4 ? { message: t("至少输入 4 个字符。", "Use at least 4 characters.") } : undefined,
    /[^a-zA-Z0-9-]/.test(name) ? { message: t("只能使用字母、数字和连字符。", "Use letters, numbers, and hyphens only.") } : undefined,
  ] : [];
  const invalid = errors.some(Boolean);
  return (
    <ControlExample title={t("输入框与验证", "Inputs and validation")}>
      <form noValidate onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
        setSaved(name.trim().length >= 4 && /^[a-zA-Z0-9-]+$/.test(name));
      }}>
        <FieldGroup className="gap-5">
          <Field data-invalid={invalid || undefined}>
            <FieldLabel htmlFor={id}>
              {t("工作区标识", "Workspace identifier")}
              <span aria-hidden="true" className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id={id}
              name="name"
              value={name}
              onChange={(event) => { setName(event.target.value); setChecked(false); setSaved(false); }}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? id + "-hint " + id + "-error" : id + "-hint"}
              required
            />
            <FieldDescription id={id + "-hint"}>{t("用于工作区链接，例如 design-team。", "Used in workspace URLs, for example design-team.")}</FieldDescription>
            <FieldError id={id + "-error"} errors={errors} />
          </Field>
          <div className="grid justify-items-start gap-3">
            <Button type="submit" size="sm">{t("验证标识", "Check identifier")}</Button>
            <p role="status" className="text-sm font-bold text-primary empty:hidden">{saved && t("标识格式有效。", "Identifier is valid.")}</p>
          </div>
        </FieldGroup>
      </form>
      <LabeledField label={t("邮箱", "Email")} disabled hint={t("由工作区管理员管理。", "Managed by your workspace admin.")}>
        {(attributes) => <Input {...attributes} type="email" defaultValue="team@example.com" />}
      </LabeledField>
    </ControlExample>
  );
}

function ChoiceFields() {
  const t = useText();
  const id = useId();
  return (
    <>
      <ControlExample title={t("复选框", "Checkbox fields")}>
        <FieldSet className="gap-3">
          <FieldLegend variant="label">{t("通知偏好", "Notification preferences")}</FieldLegend>
          <FieldGroup data-slot="checkbox-group">
            <Field orientation="horizontal">
              <Checkbox id={id + "-digest"} defaultChecked />
              <FieldLabel htmlFor={id + "-digest"}>{t("发送每周摘要", "Send a weekly digest")}</FieldLabel>
            </Field>
            <FieldLabel>
              <Field orientation="horizontal">
                <Checkbox aria-labelledby={id + "-card-title"} aria-describedby={id + "-card-hint"} />
                <FieldContent>
                  <FieldTitle id={id + "-card-title"}>{t("重大更新", "Major updates")}</FieldTitle>
                  <FieldDescription id={id + "-card-hint"}>{t("发布新版本时发送通知。", "Receive an alert when a new version ships.")}</FieldDescription>
                </FieldContent>
              </Field>
            </FieldLabel>
          </FieldGroup>
        </FieldSet>
      </ControlExample>
      <ControlExample title={t("单选组", "Radio fields")}>
        <FieldSet>
          <FieldLegend id={id + "-legend"}>{t("默认视图", "Default view")}</FieldLegend>
          <FieldDescription id={id + "-views"}>{t("选择打开工作区时看到的布局。", "Choose the layout shown when you open the workspace.")}</FieldDescription>
          <RadioGroup aria-labelledby={id + "-legend"} aria-describedby={id + "-views"} defaultValue="list">
            <Field orientation="horizontal">
              <RadioGroupItem id={id + "-list"} value="list" />
              <FieldLabel htmlFor={id + "-list"}>{t("列表", "List")}</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem id={id + "-grid"} value="grid" />
              <FieldLabel htmlFor={id + "-grid"}>{t("网格", "Grid")}</FieldLabel>
            </Field>
            <Field orientation="horizontal" data-disabled="true">
              <RadioGroupItem id={id + "-map"} value="map" disabled />
              <FieldLabel htmlFor={id + "-map"}>{t("地图", "Map")}</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
      </ControlExample>
    </>
  );
}

function SliderField() {
  const t = useText();
  const id = useId();
  const [volume, setVolume] = useState(50);
  return (
    <Field>
      <FieldTitle id={id}>{t("通知音量", "Alert volume")}</FieldTitle>
      <Slider value={[volume]} onValueChange={(value) => setVolume(Array.isArray(value) ? value[0] : value)} aria-labelledby={id} aria-describedby={id + "-hint"} />
      <FieldDescription id={id + "-hint"}>{t(`当前音量 ${volume}%`, `Current volume ${volume}%`)}</FieldDescription>
    </Field>
  );
}

export function DemoField() {
  const t = useText();
  const options = [
    {value:"owner",label:t("仅自己", "Only me")},
    {value:"team",label:t("团队", "Team")},
  ];
  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <FieldForm />
      <ControlExample title={t("文本域与说明", "Textarea and descriptions")}>
        <LabeledField label={t("个人简介", "Bio")} hint={t("这段简介会显示在个人主页。", "This appears on your profile.")} hintFirst>
          {(attributes) => <Textarea {...attributes} rows={2} />}
        </LabeledField>
        <LabeledField label={t("留言", "Message")} error={t("留言至少需要 10 个字符。", "The message needs at least 10 characters.")}>
          {(attributes) => <Textarea {...attributes} defaultValue={t("你好", "Hi")} />}
        </LabeledField>
      </ControlExample>
      <ControlExample title={t("选择框", "Select fields")}>
        <LabeledField label={t("可见范围", "Visibility")} hint={t("决定谁可以查看工作区。", "Choose who can view the workspace.")}>
          {(attributes) => (
            <Select<string> items={options}>
              <SelectTrigger {...attributes}><SelectValue placeholder={t("选择范围", "Choose visibility")} /></SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {options.map(({value,label}) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </LabeledField>
        <LabeledField label={t("界面语言", "Interface language")} hint={t("用于工作区菜单。", "Used for workspace menus.")} hintFirst>
          {(attributes) => (
            <NativeSelect {...attributes}>
              <NativeSelectOption value="zh">简体中文</NativeSelectOption>
              <NativeSelectOption value="en">English</NativeSelectOption>
            </NativeSelect>
          )}
        </LabeledField>
      </ControlExample>
      <ChoiceFields />
      <ControlExample title={t("开关与滑块", "Switch and slider fields")}>
        <LabeledField label={t("跨设备同步", "Sync across devices")} hint={t("在各设备上使用同一套偏好。", "Use the same preferences on each device.")} layout="horizontal">
          {(attributes) => <Switch {...attributes} />}
        </LabeledField>
        <FieldSeparator>{t("声音设置", "Sound settings")}</FieldSeparator>
        <SliderField />
      </ControlExample>
      <ControlExample title={t("验证码", "OTP fields")}>
        <LabeledField label={t("工作区 PIN", "Workspace PIN")} hint={t("输入四位数字。", "Enter four digits.")}>
          {(attributes) => (
            <InputOTP {...attributes} maxLength={4} pattern={REGEXP_ONLY_DIGITS}>
              <InputOTPGroup>{[0,1,2,3].map((index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup>
            </InputOTP>
          )}
        </LabeledField>
      </ControlExample>
      <div className="min-w-0 md:col-span-2">
        <ControlExample title={t("横向与响应式布局", "Horizontal and responsive layouts")}>
          <FieldGroup className="gap-4">
            <LabeledField label={t("账号状态", "Account status")} hint={t("由工作区管理员管理。", "Managed by your workspace admin.")} layout="horizontal" disabled>
              {(attributes) => <Switch {...attributes} defaultChecked />}
            </LabeledField>
            <LabeledField
              label={t("显示名称", "Display name")}
              hint={t("显示在共享文件和活动记录中。", "Appears on shared files and in the activity log.")}
              layout="responsive"
              marker={<Badge variant="secondary">{t("推荐", "Recommended")}</Badge>}
            >
              {(attributes) => <Input {...attributes} placeholder={t("输入显示名称", "Enter a display name")} />}
            </LabeledField>
          </FieldGroup>
        </ControlExample>
      </div>
    </div>
  );
}
