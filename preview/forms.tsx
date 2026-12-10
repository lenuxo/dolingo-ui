import { useText } from "@/hooks/use-dolingo-locale";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { DemoCheckbox } from "./checkbox";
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
import { DemoField } from "./field";
import { DemoInput } from "./input";
import { DemoInputGroup } from "./input-group";
import { DemoInputOtp } from "./input-otp";
import { DemoLabel } from "./label";
import { NativeSelect } from "@/components/ui/native-select";
import { DemoRadioGroup } from "./radio-group";
import { DemoQuestionnaire } from "./questionnaire";
import { DemoSelect } from "./select";
import { DemoSwitch } from "./switch";
import { DemoSlider } from "./slider";
import { DemoTextarea } from "./textarea";

function DemoCalendar() {
  const [date, setDate] = useState<Date | undefined>(() => new Date());
  return <Calendar mode="single" selected={date} onSelect={setDate} />;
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

function DemoNativeSelect() {
  const t = useText();
  return (
    <NativeSelect aria-label={t("语言", "Language")}>
      <option>{t("简体中文", "Simplified Chinese")}</option>
      <option>English</option>
    </NativeSelect>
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
  { id: "questionnaire", label: "问卷", Demo: DemoQuestionnaire },
  { id: "radio-group", label: "单选组", Demo: DemoRadioGroup },
  { id: "select", label: "选择框", Demo: DemoSelect },
  { id: "slider", label: "滑块", Demo: DemoSlider },
  { id: "switch", label: "开关", Demo: DemoSwitch },
  { id: "textarea", label: "多行输入", Demo: DemoTextarea },
];
