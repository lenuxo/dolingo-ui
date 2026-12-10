import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import { useText } from "@/hooks/use-dolingo-locale";
import { useState } from "react";
import { ControlExample } from "./control-example";

export function DemoNativeSelect() {
  const t = useText();
  const [validatedFruit, setValidatedFruit] = useState("");
  const fruits = [t("苹果", "Apple"), t("香蕉", "Banana"), t("蓝莓", "Blueberry")];
  const vegetables = [t("胡萝卜", "Carrot"), t("西兰花", "Broccoli")];
  const countries = [t("美国", "United States"), t("英国", "United Kingdom"), t("加拿大", "Canada"), t("澳大利亚", "Australia")];
  const fruitLabel = t("选择水果", "Select a fruit");
  const fruitOptions = fruits.map((label, i) => <NativeSelectOption key={i} value={`fruit-${i}`}>{label}</NativeSelectOption>);

  return (
    <div className="grid min-w-0 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      <ControlExample title={t("基础", "Basic")}>
        <NativeSelect aria-label={fruitLabel} defaultValue="">
          <NativeSelectOption value="">{fruitLabel}</NativeSelectOption>
          {fruitOptions}
          <NativeSelectOption value="grapes" disabled>{t("葡萄（不可选）", "Grapes (unavailable)")}</NativeSelectOption>
          <NativeSelectOption value="pineapple">{t("菠萝", "Pineapple")}</NativeSelectOption>
        </NativeSelect>
      </ControlExample>
      <ControlExample title={t("选项分组", "With Groups")}>
        <NativeSelect aria-label={t("选择食物", "Select a food")} defaultValue="">
          <NativeSelectOption value="">{t("选择食物", "Select a food")}</NativeSelectOption>
          <NativeSelectOptGroup label={t("水果", "Fruits")}>{fruitOptions}</NativeSelectOptGroup>
          <NativeSelectOptGroup label={t("蔬菜", "Vegetables")}>
            {vegetables.map((label, i) => <NativeSelectOption key={i} value={`vegetable-${i}`}>{label}</NativeSelectOption>)}
          </NativeSelectOptGroup>
        </NativeSelect>
      </ControlExample>
      <ControlExample title={t("尺寸", "Sizes")}>
        <div className="flex flex-wrap items-start gap-3">
          {(["sm", "default"] as const).map((size) => (
            <NativeSelect key={size} size={size} defaultValue="" aria-label={size === "sm" ? t("小尺寸", "Small") : t("默认尺寸", "Default size")}>
              <NativeSelectOption value="">{size === "sm" ? t("小尺寸", "Small") : t("默认尺寸", "Default size")}</NativeSelectOption>
              {fruitOptions}
            </NativeSelect>
          ))}
        </div>
      </ControlExample>
      <ControlExample title={t("搭配字段", "With Field")}>
        <Field className="max-w-56">
          <FieldLabel htmlFor="native-select-country">{t("国家或地区", "Country or region")}</FieldLabel>
          <NativeSelect id="native-select-country" defaultValue="" aria-describedby="native-select-country-help" className="w-full">
            <NativeSelectOption value="">{t("请选择", "Choose an option")}</NativeSelectOption>
            {countries.map((label, i) => <NativeSelectOption key={i} value={`country-${i}`}>{label}</NativeSelectOption>)}
          </NativeSelect>
          <FieldDescription id="native-select-country-help">{t("选择你的居住地。", "Select your place of residence.")}</FieldDescription>
        </Field>
      </ControlExample>
      <ControlExample title={t("禁用", "Disabled")}>
        <NativeSelect disabled defaultValue="fruit-0" aria-label={t("不可更改的水果", "Unavailable fruit field")}>
          {fruitOptions}
        </NativeSelect>
      </ControlExample>
      <ControlExample title={t("校验错误", "Invalid")}>
        <NativeSelect aria-label={t("必选水果", "Required fruit")} required value={validatedFruit} onChange={(event) => setValidatedFruit(event.target.value)} aria-invalid={!validatedFruit} aria-describedby={!validatedFruit ? "native-select-fruit-error" : undefined}>
          <NativeSelectOption value="">{fruitLabel}</NativeSelectOption>
          {fruitOptions}
        </NativeSelect>
        {!validatedFruit && <FieldError id="native-select-fruit-error">{t("请选择一种水果。", "Choose a fruit to continue.")}</FieldError>}
      </ControlExample>
    </div>
  );
}
