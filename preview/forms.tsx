import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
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
  return (
    <label>
      <Checkbox defaultChecked /> 接收更新通知
    </label>
  );
}

function DemoCombobox() {
  return (
    <Combobox items={["北京", "杭州", "成都"]}>
      <ComboboxInput aria-label="选择城市" placeholder="搜索城市" />
      <ComboboxContent>
        <ComboboxEmpty>无匹配城市</ComboboxEmpty>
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
  return (
    <Field>
      <FieldLabel htmlFor="project-name">项目名称</FieldLabel>
      <Input id="project-name" placeholder="工作室" />
      <FieldDescription>显示在工作区顶部。</FieldDescription>
    </Field>
  );
}

function DemoInput() {
  return <Input aria-label="显示名称" placeholder="输入显示名称" />;
}

function DemoInputGroup() {
  return (
    <InputGroup>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput aria-label="搜索文件" placeholder="搜索文件" />
    </InputGroup>
  );
}

function DemoInputOtp() {
  return (
    <InputOTP aria-label="四位验证码" maxLength={4}>
      <InputOTPGroup>
        {[0, 1, 2, 3].map((i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}

function DemoLabel() {
  return (
    <div className="stack">
      <Label htmlFor="demo-email">邮箱地址</Label>
      <Input id="demo-email" type="email" placeholder="name@example.com" />
    </div>
  );
}

function DemoNativeSelect() {
  return (
    <NativeSelect aria-label="语言">
      <option>简体中文</option>
      <option>English</option>
    </NativeSelect>
  );
}

function DemoRadioGroup() {
  return (
    <RadioGroup defaultValue="weekly" aria-label="摘要频率">
      {["weekly", "daily"].map((v, i) => (
        <label key={v}>
          <RadioGroupItem value={v} />
          {["每周摘要", "每日摘要"][i]}
        </label>
      ))}
    </RadioGroup>
  );
}

function DemoSelect() {
  return (
    <Select defaultValue="草稿">
      <SelectTrigger aria-label="发布状态">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {["草稿", "已发布"].map((v) => (
          <SelectItem key={v} value={v}>
            {v}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function DemoSlider() {
  const [n, setN] = useState(65);
  return (
    <div className="stack">
      <span>音量 · {n}%</span>
      <Slider
        aria-label="音量"
        value={[n]}
        onValueChange={(v) => setN(Array.isArray(v) ? v[0] : v)}
      />
    </div>
  );
}

function DemoSwitch() {
  return (
    <label>
      <Switch defaultChecked /> 自动保存
    </label>
  );
}

function DemoTextarea() {
  return <Textarea aria-label="笔记" placeholder="写下你的想法…" rows={3} />;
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
