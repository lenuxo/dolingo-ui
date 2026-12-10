import { Fragment, useId, useState } from "react";
import type { ComponentProps } from "react";
import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { useText } from "@/hooks/use-dolingo-locale";
import { InputExample } from "./input";

type OTPFieldProps = Omit<ComponentProps<typeof InputOTP>, "maxLength" | "children" | "render"> & {
  label: string;
  groups: number[];
  hint?: string;
  error?: string;
  tall?: boolean;
};

function OTPField({ label, groups, hint, error, tall, ...props }: OTPFieldProps) {
  const id = useId();
  let start = 0;
  return (
    <Field data-invalid={Boolean(error) || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {hint && <FieldDescription id={id + "-hint"}>{hint}</FieldDescription>}
      <InputOTP
        id={id}
        maxLength={groups.reduce((sum, size) => sum + size, 0)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={[hint && id + "-hint", error && id + "-error"].filter(Boolean).join(" ") || undefined}
        {...props}
      >
        {groups.map((size) => {
          const indexes = Array.from({ length: size }, (_, i) => start + i);
          const offset = start;
          start += size;
          return (
            <Fragment key={offset}>
              {offset > 0 && <InputOTPSeparator />}
              <InputOTPGroup>
                {indexes.map((index) => <InputOTPSlot key={index} index={index} className={tall ? "h-16" : undefined} />)}
              </InputOTPGroup>
            </Fragment>
          );
        })}
      </InputOTP>
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </Field>
  );
}

function VerifyForm() {
  const t = useText();
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [verified, setVerified] = useState(false);
  return (
    <form className="grid min-w-0 grid-cols-1 gap-3" onSubmit={(event) => {
      event.preventDefault();
      const valid = code === "381624";
      setVerified(valid);
      setError(!valid);
    }}>
      <OTPField
        tall
        groups={[3, 3]}
        label={t("验证码", "Verification code")}
        hint={t("用演示验证码 381624 试试。", "Try the demo code 381624.")}
        error={error ? t("验证码不正确，请重新输入。", "That code is incorrect. Try again.") : undefined}
        value={code}
        onChange={(value) => {
          setCode(value);
          setError(false);
          setVerified(false);
        }}
        name="code"
        autoComplete="one-time-code"
        pattern={REGEXP_ONLY_DIGITS}
        pasteTransformer={(value) => value.replace(/[\s-]+/g, "")}
        required
      />
      <Button type="submit" className="justify-self-start" size="sm" disabled={code.length !== 6}>
        {t("验证", "Verify")}
      </Button>
      <p role="status" className="text-sm font-bold empty:hidden">{verified && t("验证通过", "Code verified")}</p>
    </form>
  );
}

export function DemoInputOtp() {
  const t = useText();
  return (
    <div className="grid w-full grid-cols-1 gap-x-7 gap-y-6 lg:grid-cols-3">
      <InputExample title={t("验证表单", "Verification form")}>
        <VerifyForm />
      </InputExample>
      <InputExample title={t("格式与分组", "Patterns and grouping")}>
        <OTPField groups={[3, 3]} label={t("基础", "Simple")} />
        <OTPField groups={[6]} label={t("仅数字", "Digits only")} pattern={REGEXP_ONLY_DIGITS} />
        <OTPField groups={[2, 2, 2]} label={t("带分隔符", "With separators")} defaultValue="123456" pattern={REGEXP_ONLY_DIGITS} pasteTransformer={(value) => value.replace(/[\s-]+/g, "")} />
        <OTPField groups={[3, 3]} label={t("字母和数字", "Alphanumeric")} pattern={REGEXP_ONLY_DIGITS_AND_CHARS} inputMode="text" />
      </InputExample>
      <InputExample title={t("长度与状态", "Length and states")}>
        <OTPField groups={[4]} label={t("四位 PIN", "Four-digit PIN")} pattern={REGEXP_ONLY_DIGITS} />
        <OTPField groups={[3, 3]} label={t("已禁用", "Disabled code")} defaultValue="123456" disabled />
        <OTPField groups={[2, 2, 2]} label={t("错误状态", "Invalid code")} defaultValue="000000" error={t("验证码已失效。", "This code has expired.")} />
      </InputExample>
    </div>
  );
}
