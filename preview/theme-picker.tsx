import { useId } from "react";
import { Moon, Palette, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useText } from "@/hooks/use-dolingo-locale";
import { presetColors, readThemePreset, themePresets, type ThemePreset } from "./site-theme";

export type ThemePickerProps = {
  dark: boolean;
  preset: ThemePreset;
  onModeChange: (dark: boolean) => void;
  onPresetChange: (preset: ThemePreset) => void;
};

export function ThemePicker({ dark, preset, onModeChange, onPresetChange }: ThemePickerProps) {
  const t = useText();
  const id = useId();
  const title = t("主题配色", "Color theme");
  const mode = dark ? "dark" : "light";

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon-xs" className="site-tool site-palette" aria-label={title} title={title} />}>
        <Palette aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent align="end" className="theme-picker">
        <PopoverHeader className="relative pe-10">
          <PopoverTitle id={id}>{title}</PopoverTitle>
          <PopoverDescription>{t("选一套配色，即时应用到全站。", "Choose a palette to apply across the site.")}</PopoverDescription>
          <PopoverClose render={<Button className="site-tool absolute end-0 top-0" size="icon-xs" variant="ghost" aria-label={t("关闭主题配色", "Close color themes")} />}>
            <X aria-hidden="true" />
          </PopoverClose>
        </PopoverHeader>
        <div className="theme-mode" role="group" aria-label={t("外观", "Appearance")}>
          <Button variant="ghost" size="xs" className="site-tool" aria-pressed={!dark} onClick={() => onModeChange(false)}>
            <Sun aria-hidden="true" />{t("浅色", "Light")}
          </Button>
          <Button variant="ghost" size="xs" className="site-tool" aria-pressed={dark} onClick={() => onModeChange(true)}>
            <Moon aria-hidden="true" />{t("深色", "Dark")}
          </Button>
        </div>
        <RadioGroup className="gap-1.5" aria-labelledby={id} value={preset.id}
          onValueChange={(value) => onPresetChange(readThemePreset(String(value)))}>
          {themePresets.map((option) => {
            const { brand, tint, accent } = presetColors(option, mode);
            const label = t(option.label[0], option.label[1]);
            const optionId = `${id}-${option.id}`;
            return (
              <label key={option.id} htmlFor={optionId} className="theme-preset" data-selected={preset.id === option.id || undefined}>
                <RadioGroupItem id={optionId} value={option.id} aria-label={label} />
                <span className="flex-1 font-bold">{label}</span>
                <span className="theme-preset-colors" aria-hidden="true">
                  <span style={{ backgroundColor: brand }} />
                  <span style={{ backgroundColor: tint }} />
                  <span style={{ backgroundColor: accent }} />
                </span>
              </label>
            );
          })}
        </RadioGroup>
      </PopoverContent>
    </Popover>
  );
}
