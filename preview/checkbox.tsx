import { useId, useState } from "react";
import type { ComponentProps } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";

function CheckboxRow({
  label,
  description,
  ...props
}: ComponentProps<typeof Checkbox> & { label: string; description?: string }) {
  const id = useId();
  return (
    <Field orientation="horizontal">
      <Checkbox
        id={id}
        aria-describedby={description ? id + "-description" : undefined}
        {...props}
      />
      <FieldContent>
        <Label
          htmlFor={id}
          className={props.disabled ? "opacity-50" : undefined}
        >
          {label}
        </Label>
        {description && (
          <FieldDescription id={id + "-description"}>
            {description}
          </FieldDescription>
        )}
      </FieldContent>
    </Field>
  );
}

function BasicCheckbox() {
  const t = useText();
  return (
    <div className="grid gap-4">
      <CheckboxRow label={t("每周摘要", "Weekly digest")} />
      <CheckboxRow defaultChecked label={t("产品更新", "Product updates")} />
      <p className="text-sm text-muted-foreground">
        {t(
          "按 Tab 聚焦，按空格切换。",
          "Press Tab to focus and Space to toggle.",
        )}
      </p>
    </div>
  );
}

function DescriptionCheckbox() {
  const t = useText();
  return (
    <CheckboxRow
      defaultChecked
      label={t("接收协作提醒", "Collaboration alerts")}
      description={t(
        "有人评论或与你分享文件时发送提醒。",
        "Get an alert when someone comments or shares a file with you.",
      )}
    />
  );
}

function InvalidCheckbox() {
  const t = useText();
  const [checked, setChecked] = useState(false);
  return (
    <CheckboxRow
      checked={checked}
      onCheckedChange={setChecked}
      aria-invalid={!checked}
      required
      label={t("确认通知设置", "Confirm notification settings")}
      description={
        checked
          ? t("设置已确认。", "Settings confirmed.")
          : t(
              "请先勾选确认。",
              "Select this checkbox to confirm your settings.",
            )
      }
    />
  );
}

function DisabledCheckbox() {
  const t = useText();
  return (
    <div className="grid gap-4">
      <CheckboxRow disabled label={t("短信提醒", "SMS alerts")} />
      <CheckboxRow
        disabled
        defaultChecked
        label={t("安全提醒", "Security alerts")}
      />
    </div>
  );
}

function TitledOption({ disabled = false }: { disabled?: boolean }) {
  const t = useText();
  const id = useId();
  return (
    <FieldLabel htmlFor={id} className="normal-case tracking-normal">
      <Field orientation="horizontal" data-disabled={disabled || undefined}>
        <Checkbox
          id={id}
          defaultChecked={!disabled}
          disabled={disabled}
          aria-labelledby={id + "-title"}
          aria-describedby={id + "-description"}
        />
        <FieldContent>
          <FieldTitle id={id + "-title"}>
            {disabled
              ? t("移动推送", "Mobile push")
              : t("桌面通知", "Desktop notifications")}
          </FieldTitle>
          <FieldDescription id={id + "-description"}>
            {disabled
              ? t(
                  "当前设备尚未配对。",
                  "This device is still waiting to be paired.",
                )
              : t(
                  "有新消息时，在桌面显示通知。",
                  "Show a desktop notification for new messages.",
                )}
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldLabel>
  );
}

function TitleCheckbox() {
  return (
    <div className="grid gap-4">
      <TitledOption />
      <TitledOption disabled />
    </div>
  );
}

function TableCheckbox() {
  const t = useText();
  const entries = [
    { id: "lin", label: t("林", "Lin"), role: t("管理员", "Admin") },
    { id: "park", label: t("朴", "Park"), role: t("编辑", "Editor") },
    { id: "mora", label: t("莫拉", "Mora"), role: t("查看者", "Viewer") },
  ];
  const [selected, setSelected] = useState<string[]>(["lin"]);
  const allSelected = selected.length === entries.length;
  return (
    <div className="rounded-lg border">
      <Table aria-label={t("成员选择", "Member selection")}>
        <TableHeader>
          <TableRow>
            <TableHead className="w-14">
              <Checkbox
                checked={allSelected}
                indeterminate={selected.length > 0 && !allSelected}
                aria-label={t("选择所有成员", "Select all members")}
                onCheckedChange={(checked) =>
                  setSelected(checked ? entries.map(({ id }) => id) : [])
                }
              />
            </TableHead>
            <TableHead>{t("成员", "Member")}</TableHead>
            <TableHead>{t("角色", "Role")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map(({ id, label, role }) => (
            <TableRow
              key={id}
              data-state={selected.includes(id) ? "selected" : undefined}
            >
              <TableCell>
                <Checkbox
                  checked={selected.includes(id)}
                  aria-label={t(`选择${label}`, `Select ${label}`)}
                  onCheckedChange={(checked) =>
                    setSelected((current) =>
                      checked
                        ? [...current, id]
                        : current.filter((member) => member !== id),
                    )
                  }
                />
              </TableCell>
              <TableCell>{label}</TableCell>
              <TableCell>{role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function GroupCheckbox() {
  const t = useText();
  return (
    <FieldSet className="gap-4">
      <FieldLegend>{t("选择要同步的内容", "Choose what to sync")}</FieldLegend>
      <CheckboxRow defaultChecked label={t("文档", "Documents")} />
      <CheckboxRow label={t("照片", "Photos")} />
      <CheckboxRow label={t("共享文件夹", "Shared folders")} />
    </FieldSet>
  );
}

export function DemoCheckbox() {
  const t = useText();
  const examples = [
    { id: "basic", label: t("基础", "Basic"), Demo: BasicCheckbox },
    {
      id: "description",
      label: t("带说明", "With Description"),
      Demo: DescriptionCheckbox,
    },
    { id: "invalid", label: t("无效", "Invalid"), Demo: InvalidCheckbox },
    { id: "disabled", label: t("禁用", "Disabled"), Demo: DisabledCheckbox },
    { id: "title", label: t("带标题", "With Title"), Demo: TitleCheckbox },
    { id: "table", label: t("表格", "In Table"), Demo: TableCheckbox },
    { id: "group", label: t("复选组", "Group"), Demo: GroupCheckbox },
  ];
  return (
    <Tabs defaultValue="basic" className="w-full">
      <TabsList
        className="max-w-full flex-wrap group-data-horizontal/tabs:h-auto"
        aria-label={t("复选框示例", "Checkbox examples")}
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
