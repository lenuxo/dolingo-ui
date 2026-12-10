import { useText } from "@/hooks/use-dolingo-locale";
import { DemoCalendar } from "./calendar";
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
import { DemoNativeSelect } from "./native-select";
import { DemoRadioGroup } from "./radio-group";
import { DemoQuestionnaire } from "./questionnaire";
import { DemoSelect } from "./select";
import { DemoSwitch } from "./switch";
import { DemoSlider } from "./slider";
import { DemoTextarea } from "./textarea";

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

export default {
  "calendar": DemoCalendar,
  "checkbox": DemoCheckbox,
  "combobox": DemoCombobox,
  "field": DemoField,
  "input": DemoInput,
  "input-group": DemoInputGroup,
  "input-otp": DemoInputOtp,
  "label": DemoLabel,
  "native-select": DemoNativeSelect,
  "questionnaire": DemoQuestionnaire,
  "radio-group": DemoRadioGroup,
  "select": DemoSelect,
  "slider": DemoSlider,
  "switch": DemoSwitch,
  "textarea": DemoTextarea,
};
