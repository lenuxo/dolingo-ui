import { useId, useState, type ComponentProps } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

type LabeledTextareaProps = ComponentProps<typeof Textarea> & {
  label: string;
  description?: string;
  error?: string;
};

function LabeledTextarea({ label, description, error, disabled, ...props }: LabeledTextareaProps) {
  const id = useId();
  const detailsId = description || error ? id + "-details" : undefined;

  return (
    <Field className="gap-2" data-disabled={disabled || undefined} data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        {...props}
        id={id}
        aria-describedby={detailsId}
        aria-invalid={error ? true : undefined}
        disabled={disabled}
      />
      {error ? <FieldError id={detailsId}>{error}</FieldError> :
        description && <FieldDescription id={detailsId}>{description}</FieldDescription>}
    </Field>
  );
}

export function DemoTextarea() {
  const t = useText();
  const [summary, setSummary] = useState("");
  const validationError = summary.trim().length < 8
    ? t("至少输入 8 个字符。", "Enter at least 8 characters.")
    : undefined;

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}>
        <Textarea aria-label={t("随手记", "Quick note")} placeholder={t("写下你的想法…", "Write down your thoughts…")} />
      </ControlExample>
      <ControlExample title={t("无效状态", "Invalid")}>
        <LabeledTextarea
          label={t("摘要", "Summary")}
          value={summary}
          error={validationError}
          onChange={(event) => setSummary(event.target.value)}
        />
      </ControlExample>
      <ControlExample title={t("带标签", "With Label")}>
        <LabeledTextarea
          label={t("留言", "Message")}
          placeholder={t("输入留言…", "Type a message…")}
        />
      </ControlExample>
      <ControlExample title={t("带说明", "With Description")}>
        <LabeledTextarea
          label={t("反馈", "Feedback")}
          placeholder={t("哪些地方可以改进？", "What could work better?")}
          description={t("可以写下遇到的问题和重现步骤。", "Include what happened and how to reproduce it.")}
        />
      </ControlExample>
      <ControlExample title={t("禁用", "Disabled")}>
        <LabeledTextarea
          label={t("归档笔记", "Archived note")}
          defaultValue={t("这条笔记已归档。", "This note was archived.")}
          disabled
        />
      </ControlExample>
    </div>
  );
}
