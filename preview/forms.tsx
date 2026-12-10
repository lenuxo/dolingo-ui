import { useText } from "@/hooks/use-dolingo-locale";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxValue,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  useComboboxAnchor,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

function DemoCalendar() {
  const [date, setDate] = useState<Date | undefined>(() => new Date());
  return <Calendar mode="single" selected={date} onSelect={setDate} />;
}

function DemoCheckbox() {
  const t = useText();
  return (
    <label>
      <Checkbox defaultChecked /> {t("接收更新通知", "Receive updates")}{" "}
    </label>
  );
}

function DemoCombobox() {
  const t = useText();
  const anchor = useComboboxAnchor();
  const cities = [
    t("北京", "Beijing"),
    t("杭州", "Hangzhou"),
    t("成都", "Chengdu"),
  ];
  return (
    <Combobox multiple items={cities} defaultValue={[cities[0]]}>
      <ComboboxChips ref={anchor} className="w-full">
        <ComboboxValue>
          {(values: string[]) =>
            values.map((city) => <ComboboxChip key={city}>{city}</ComboboxChip>)
          }
        </ComboboxValue>
        <ComboboxChipsInput
          aria-label={t("选择城市", "Choose cities")}
          placeholder={t("搜索城市", "Search cities")}
        />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>{t("无匹配城市", "No matching cities")}</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function DemoField() {
  const t = useText();
  return (
    <Field>
      <FieldLabel htmlFor="project-name">
        {t("项目名称", "Project name")}
      </FieldLabel>
      <Input id="project-name" placeholder={t("工作室", "Studio")} />
      <FieldDescription>
        {t("显示在工作区顶部。", "Shown at the top of your workspace.")}
      </FieldDescription>
    </Field>
  );
}

function DemoInput() {
  const t = useText();
  return (
    <Input
      aria-label={t("显示名称", "Display name")}
      placeholder={t("输入显示名称", "Enter a display name")}
    />
  );
}

function DemoInputGroup() {
  const t = useText();
  return (
    <InputGroup>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput
        aria-label={t("搜索文件", "Search files")}
        placeholder={t("搜索文件", "Search files")}
      />
    </InputGroup>
  );
}

function DemoInputOtp() {
  const t = useText();
  return (
    <InputOTP aria-label={t("四位验证码", "Four-digit code")} maxLength={4}>
      <InputOTPGroup>
        {[0, 1, 2, 3].map((i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}

function DemoLabel() {
  const t = useText();
  return (
    <div className="stack">
      <Label htmlFor="demo-email">{t("邮箱地址", "Email address")}</Label>
      <Input id="demo-email" type="email" placeholder="name@example.com" />
    </div>
  );
}

function DemoNativeSelect() {
  const t = useText();
  return (
    <NativeSelect aria-label={t("语言", "Language")}>
      <option>{t("简体中文", "Simplified Chinese")}</option>
      <option>English</option>
    </NativeSelect>
  );
}

function DemoRadioGroup() {
  const t = useText();
  return (
    <RadioGroup
      defaultValue="weekly"
      aria-label={t("摘要频率", "Digest frequency")}
    >
      {["weekly", "daily"].map((v, i) => (
        <label key={v}>
          <RadioGroupItem value={v} />
          {[t("每周摘要", "Weekly digest"), t("每日摘要", "Daily digest")][i]}
        </label>
      ))}
    </RadioGroup>
  );
}

function DemoSelect() {
  const t = useText();
  return (
    <Select defaultValue={t("草稿", "Draft")}>
      <SelectTrigger aria-label={t("发布状态", "Publication status")}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {[t("草稿", "Draft"), t("已发布", "Published")].map((v) => (
          <SelectItem key={v} value={v}>
            {v}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function DemoSlider() {
  const t = useText();
  const [n, setN] = useState(65);
  return (
    <div className="stack">
      <span>
        {t("音量 ·", "Volume \u00b7")} {n}%
      </span>
      <Slider
        aria-label={t("音量", "Volume")}
        value={[n]}
        onValueChange={(v) => setN(Array.isArray(v) ? v[0] : v)}
      />
    </div>
  );
}

function DemoSwitch() {
  const t = useText();
  return (
    <label>
      <Switch defaultChecked /> {t("自动保存", "Autosave")}{" "}
    </label>
  );
}

function DemoTextarea() {
  const t = useText();
  return (
    <Textarea
      aria-label={t("笔记", "Notes")}
      placeholder={t("写下你的想法…", "Write down your thoughts\u2026")}
      rows={3}
    />
  );
}

export default [
  { id: "calendar", label: "日历", Demo: DemoCalendar },
  { id: "checkbox", label: "复选框", Demo: DemoCheckbox },
  { id: "combobox", label: "组合框", Demo: DemoCombobox },
  { id: "field", label: "表单字段", Demo: DemoField },
  { id: "input", label: "输入框", Demo: DemoInput },
  { id: "input-group", label: "组合输入框", Demo: DemoInputGroup },
  { id: "input-otp", label: "验证码", Demo: DemoInputOtp },
  { id: "label", label: "标签", Demo: DemoLabel },
  { id: "native-select", label: "原生选择框", Demo: DemoNativeSelect },
  { id: "radio-group", label: "单选组", Demo: DemoRadioGroup },
  { id: "select", label: "选择框", Demo: DemoSelect },
  { id: "slider", label: "滑块", Demo: DemoSlider },
  { id: "switch", label: "开关", Demo: DemoSwitch },
  { id: "textarea", label: "多行输入", Demo: DemoTextarea },
];
