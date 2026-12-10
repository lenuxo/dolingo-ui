import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

export function DemoLabel() {
  const t = useText();
  const id = useId();
  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      <ControlExample title={t("搭配复选框", "With checkbox")}>
        <Field orientation="horizontal">
          <Checkbox id={id + "-terms"} />
          <Label htmlFor={id + "-terms"}>{t("接受服务条款", "Accept the terms and conditions")}</Label>
        </Field>
      </ControlExample>
      <ControlExample title={t("搭配输入框", "With input")}>
        <Field>
          <Label htmlFor={id + "-name"}>{t("用户名", "Username")}</Label>
          <Input id={id + "-name"} placeholder="studio" />
        </Field>
      </ControlExample>
      <ControlExample title={t("禁用", "Disabled")}>
        <Field data-disabled="true">
          <Label htmlFor={id + "-email"}>{t("备用邮箱", "Backup email")}</Label>
          <Input id={id + "-email"} type="email" defaultValue="backup@example.com" disabled />
        </Field>
      </ControlExample>
      <ControlExample title={t("搭配文本域", "With textarea")}>
        <Field>
          <Label htmlFor={id + "-message"}>{t("给工作区成员的留言", "Message for workspace members")}</Label>
          <Textarea id={id + "-message"} aria-describedby={id + "-hint"} placeholder={t("输入留言…", "Enter a message…")} />
          <FieldDescription id={id + "-hint"}>{t("所有工作区成员均可查看。", "Visible to everyone in the workspace.")}</FieldDescription>
        </Field>
      </ControlExample>
    </div>
  );
}
