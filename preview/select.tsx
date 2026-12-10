import { useId, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { ChartBar, ChartLine, ChartPie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

type Option = { value: string; label: string; icon?: ReactNode; description?: string; disabled?: boolean };
type ExampleProps = {
  label: string;
  id?: string;
  describedBy?: string;
  size?: "sm" | "default";
  side?: ComponentProps<typeof SelectContent>["side"];
  aligned?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  rich?: boolean;
  multiple?: boolean;
  options?: Option[];
  onSelection?: (value: string) => void;
};
const positions = [
  ["top", "上方", "Top"], ["right", "右侧", "Right"], ["bottom", "下方", "Bottom"],
  ["left", "左侧", "Left"], ["inline-start", "起始侧", "Inline start"], ["inline-end", "结束侧", "Inline end"],
] as const;

function OptionView({ option, compact = false }: { option: Option; compact?: boolean }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      {option.icon}
      <span className="min-w-0">
        <span className={compact ? "block truncate" : "block whitespace-normal wrap-anywhere"}>{option.label}</span>
        {option.description && <span className="block whitespace-normal text-xs font-normal text-muted-foreground">{option.description}</span>}
      </span>
    </span>
  );
}

function ExampleSelect({ label, id, describedBy, options, size, side = "bottom", aligned = false, disabled, invalid, rich, multiple, onSelection }: ExampleProps) {
  const t = useText();
  const entries = options ?? [
    { value: "draft", label: t("草稿", "Draft") },
    { value: "review", label: t("审核中", "In review") },
    { value: "published", label: t("已发布", "Published") },
    { value: "archived", label: t("已归档", "Archived"), disabled: true },
  ];
  const defaultValue = multiple ? [] : rich || aligned ? entries[0]?.value : undefined;
  return (
    <Select<string, boolean> items={entries} defaultValue={defaultValue} disabled={disabled} multiple={multiple} onValueChange={(value) => { if (typeof value === "string") onSelection?.(value); }}>
      <SelectTrigger
        id={id}
        size={size}
        aria-label={id ? undefined : label}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        className={rich ? "data-[size=default]:h-auto data-[size=default]:min-h-12" : undefined}
      >
        <SelectValue placeholder={label}>
          {(value) => {
            const entry = entries.find((option) => option.value === value);
            if (entry && (rich || entry.icon)) return <OptionView option={entry} compact />;
            if (Array.isArray(value) && value.length > 0) {
              return entries.filter((option) => value.includes(option.value)).map((option) => option.label).join(", ");
            }
            return entry?.label ?? label;
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent side={side} alignItemWithTrigger={aligned} className={rich ? "min-w-0" : undefined}>
        {entries.map((option) => (
          <SelectItem key={option.value} value={option.value} disabled={option.disabled} label={option.label}>
            <OptionView option={option} />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SelectField({ invalid = false }: { invalid?: boolean }) {
  const t = useText();
  const id = useId();
  const [chosen, setChosen] = useState("");
  const showError = invalid && !chosen;
  return (
    <Field data-invalid={showError || undefined}>
      <FieldLabel htmlFor={id}>{t("发布状态", "Publication status")}</FieldLabel>
      <ExampleSelect id={id} describedBy={id + "-hint"} label={t("选择状态", "Choose a status")} invalid={showError} onSelection={setChosen} />
      {showError
        ? <FieldError id={id + "-hint"}>{t("请选择一个状态。", "Choose a status to continue.")}</FieldError>
        : <FieldDescription id={id + "-hint"}>{t("状态会显示在项目列表中。", "The status appears in the project list.")}</FieldDescription>}
    </Field>
  );
}

function SelectWithButton({ size = "default" }: { size?: "sm" | "default" }) {
  const t = useText();
  const [chosen, setChosen] = useState("");
  const [applied, setApplied] = useState("");
  const options = [
    { value: "private", label: t("私有", "Private") },
    { value: "shared", label: t("共享", "Shared") },
  ];
  return (
    <div className="grid justify-items-start gap-2">
      <ButtonGroup>
        <Select<string> items={options} onValueChange={(value) => setChosen(value ?? "")}>
          <SelectTrigger size={size} aria-label={size === "sm" ? t("小号权限选择", "Small access select") : t("权限选择", "Access select")}><SelectValue placeholder={t("权限", "Access")} /></SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {options.map(({value,label}) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Button variant="outline" size={size} disabled={!chosen} onClick={() => setApplied(chosen)}>{t("应用", "Apply")}</Button>
      </ButtonGroup>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">{options.find((item) => item.value === applied)?.label}</p>
    </div>
  );
}

export function DemoSelect() {
  const t = useText();
  const label = t("选择状态", "Choose a status");
  const charts = [
    {value:"bars",label:t("柱状图", "Bar chart"),icon:<ChartBar aria-hidden="true" />},
    {value:"line",label:t("折线图", "Line chart"),icon:<ChartLine aria-hidden="true" />},
    {value:"pie",label:t("饼图", "Pie chart"),icon:<ChartPie aria-hidden="true" />},
  ];
  const groups = [
    { label: t("资料", "Documents"), items: [{ value: "report", label: t("报告", "Report") }, { value: "notes", label: t("笔记", "Notes") }] },
    { label: t("媒体", "Media"), items: [{ value: "photo", label: t("照片", "Photo") }, { value: "audio", label: t("音频", "Audio") }] },
  ];
  const large = Array.from({ length: 40 }, (_, i) => ({
    value: `item-${i + 1}`,
    label: i === 39 ? t("条目 40：包含较长名称的归档项目", "Item 40: an archived project with a longer name") : t(`条目 ${i + 1}`, `Item ${i + 1}`),
  }));

  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ControlExample title={t("基础", "Basic")}><ExampleSelect label={label} /></ControlExample>
      <ControlExample title={t("尺寸", "Sizes")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
          <ExampleSelect label={t("默认尺寸", "Default size")} />
          <ExampleSelect label={t("小号选择框", "Small select")} size="sm" />
        </div>
      </ControlExample>
      <ControlExample title={t("弹出方向", "Sides")}>
        <div className="flex flex-wrap gap-x-3 gap-y-4">
          {positions.map(([side, zh, en]) => <ExampleSelect key={side} label={t(zh,en)} side={side} size="sm" />)}
        </div>
      </ControlExample>
      <ControlExample title={t("带图标", "With icons")}>
        <ExampleSelect label={t("图表类型", "Chart type")} options={charts} />
      </ControlExample>
      <ControlExample title={t("分组与标签", "Groups and labels")}>
        <Select items={groups.flatMap((group) => group.items)}>
          <SelectTrigger aria-label={t("文件类型", "File type")}><SelectValue placeholder={t("选择类型", "Choose a type")} /></SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {groups.map(({label:groupLabel,items}, index) => (
              <SelectGroup key={groupLabel}>
                {index > 0 && <SelectSeparator />}
                <SelectLabel>{groupLabel}</SelectLabel>
                {items.map(({value,label:itemLabel}) => <SelectItem key={value} value={value}>{itemLabel}</SelectItem>)}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </ControlExample>
      <ControlExample title={t("长列表", "Large List")}>
        <ExampleSelect label={t("选择条目", "Choose an item")} options={large} />
      </ControlExample>
      <ControlExample title={t("多选", "Multiple Selection")}>
        <ExampleSelect label={t("选择多个图表", "Choose chart types")} options={charts} multiple />
      </ControlExample>
      <ControlExample title={t("带说明的选项", "Descriptive options")}>
        <ExampleSelect label={t("显示密度", "Display density")} rich options={[
          {value:"comfortable",label:t("舒适", "Comfortable"),description:t("保留更多行间距。", "Leave more space between rows.")},
          {value:"compact",label:t("紧凑", "Compact"),description:t("在屏幕上显示更多条目。", "Show more items on screen.")},
        ]} />
      </ControlExample>
      <ControlExample title={t("搭配按钮", "With Button")}>
        <SelectWithButton />
        <SelectWithButton size="sm" />
      </ControlExample>
      <ControlExample title={t("对齐当前选项", "Item Aligned")}>
        <ExampleSelect label={t("对齐当前选项", "Align current item")} aligned />
      </ControlExample>
      <ControlExample title={t("搭配字段", "With Field")}><SelectField /></ControlExample>
      <ControlExample title={t("无效状态", "Invalid")}><SelectField invalid /></ControlExample>
      <ControlExample title={t("禁用", "Disabled")}>
        <ExampleSelect label={t("已禁用的选择框", "Disabled select")} disabled />
      </ControlExample>
      <ControlExample title={t("搭配输入和原生选择框", "With Input and Native Select")}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-4">
          <Input type="search" aria-label={t("搜索项目", "Search projects")} placeholder={t("搜索项目", "Search projects")} />
          <ExampleSelect label={t("筛选", "Filter")} />
          <NativeSelect aria-label={t("排序方式", "Sort order")}>
            <NativeSelectOption>{t("按名称", "By name")}</NativeSelectOption>
            <NativeSelectOption>{t("按日期", "By date")}</NativeSelectOption>
          </NativeSelect>
        </div>
      </ControlExample>
      <ControlExample title={t("在对话框内", "In Dialog")}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" className="justify-self-start" />}>{t("打开弹窗", "Open dialog")}</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("调整状态", "Update status")}</DialogTitle>
              <DialogDescription>{t("在弹窗内打开选择框并选择状态。", "Open the select inside the dialog and choose a status.")}</DialogDescription>
            </DialogHeader>
            <ExampleSelect label={t("弹窗内的状态", "Status in dialog")} />
            <DialogFooter><DialogClose render={<Button variant="outline" />}>{t("关闭", "Close")}</DialogClose></DialogFooter>
          </DialogContent>
        </Dialog>
      </ControlExample>
    </div>
  );
}
