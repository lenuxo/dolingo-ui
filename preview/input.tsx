import { useId, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useText } from "@/hooks/use-dolingo-locale";

export function InputExample({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="grid min-w-0 grid-cols-1 content-start gap-3 pb-1">
      <h4 className="text-sm font-extrabold">{title}</h4>
      {children}
    </section>
  );
}

function InputField({ label, hint, error, ...props }: ComponentProps<typeof Input> & {
  label: string;
  hint?: string;
  error?: string;
}) {
  const id = useId();
  const message = error ?? hint;
  return (
    <Field data-invalid={Boolean(error) || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} aria-describedby={message ? id + "-message" : undefined} aria-invalid={Boolean(error) || undefined} {...props} />
      {error ? (
        <FieldError id={id + "-message"}>{error}</FieldError>
      ) : hint && (
        <FieldDescription id={id + "-message"}>{hint}</FieldDescription>
      )}
    </Field>
  );
}

function ContactForm() {
  const t = useText();
  const [saved, setSaved] = useState("");
  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSaved(String(data.get("name")));
      }}
      onReset={() => setSaved("")}
    >
      <InputField name="name" label={t("姓名", "Name")} autoComplete="name" required />
      <InputField
        name="email"
        type="email"
        label={t("邮箱", "Email")}
        hint={t("用于接收项目消息。", "Used for project updates.")}
        autoComplete="email"
        required
      />
      <InputField name="phone" type="tel" label={t("电话", "Phone")} autoComplete="tel" />
      <InputField name="address" label={t("地址", "Address")} autoComplete="street-address" />
      <div className="flex flex-wrap gap-2">
        <Button type="reset" variant="outline" size="sm">{t("重置", "Reset")}</Button>
        <Button type="submit" size="sm">{t("保存", "Save")}</Button>
      </div>
      <p role="status" className="text-sm font-bold empty:hidden">{saved && t(`已保存 ${saved} 的资料。`, `Saved details for ${saved}.`)}</p>
    </form>
  );
}

export function DemoInput() {
  const t = useText();
  const [search, setSearch] = useState("");
  const currencies = ["USD", "CNY", "EUR"].map((value) => ({ value, label: value }));
  const inputTypes = [
    ["password", t("密码", "Password"), ""],
    ["tel", t("电话", "Phone"), "+1 (555) 010-0100"],
    ["url", t("网址", "URL"), "https://example.com"],
    ["search", t("搜索", "Search"), t("输入关键词", "Enter keywords")],
    ["number", t("数量", "Quantity"), "12"],
    ["date", t("日期", "Date"), ""],
    ["time", t("时间", "Time"), ""],
    ["file", t("文件", "File"), ""],
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-3">
      <InputExample title={t("基础与状态", "Basic and states")}>
        <Input
          type="email"
          aria-label={t("邮箱地址", "Email address")}
          placeholder="name@example.com"
        />
        <InputField label={t("带标签", "With label")} placeholder={t("输入名称", "Enter a name")} />
        <InputField
          label={t("带说明", "With description")}
          placeholder={t("输入用户名", "Enter a username")}
          hint={t("用户名会显示在个人主页上。", "Your username appears on your profile.")}
        />
        <InputField label={t("禁用", "Disabled")} defaultValue="name@example.com" disabled />
        <InputField label={t("无效邮箱", "Invalid email")} type="email" defaultValue="name@" error={t("请输入完整的邮箱地址。", "Enter a complete email address.")} />
      </InputExample>
      <InputExample title={t("输入类型", "Input types")}>
        {inputTypes.map(([type, label, placeholder]) => (
          <InputField key={type} type={type} label={label} placeholder={placeholder} />
        ))}
      </InputExample>
      <div className="grid min-w-0 content-start gap-5">
        <InputExample title={t("搭配选择器", "With Select")}>
          <ButtonGroup className="w-full">
            <Input type="number" min={0} step="0.01" aria-label={t("金额", "Amount")} placeholder="0.00" />
            <Select defaultValue="USD" items={currencies}>
              <SelectTrigger aria-label={t("币种", "Currency")}><SelectValue /></SelectTrigger>
              <SelectContent>
                {currencies.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ButtonGroup>
        </InputExample>
        <InputExample title={t("搭配原生选择器", "With Native Select")}>
          <div className="flex items-center gap-2">
            <NativeSelect aria-label={t("电话区号", "Dialing code")} defaultValue="+86">
              <NativeSelectOption value="+86">+86</NativeSelectOption>
              <NativeSelectOption value="+1">+1</NativeSelectOption>
              <NativeSelectOption value="+44">+44</NativeSelectOption>
            </NativeSelect>
            <Input type="tel" aria-label={t("电话号码", "Phone number")} placeholder="555 010 0100" />
          </div>
        </InputExample>
        <InputExample title={t("搭配按钮", "With Button")}>
          <form onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSearch(String(data.get("query")).trim());
          }} className="grid gap-2">
            <div className="flex items-center gap-2">
              <Input type="search" name="query" aria-label={t("搜索项目", "Search projects")} required />
              <Button type="submit">{t("搜索", "Search")}</Button>
            </div>
            <p role="status" className="text-sm empty:hidden">{search && t(`搜索词：${search}`, `Search query: ${search}`)}</p>
          </form>
        </InputExample>
        <InputExample title={t("表单", "Form")}>
          <ContactForm />
        </InputExample>
      </div>
    </div>
  );
}
