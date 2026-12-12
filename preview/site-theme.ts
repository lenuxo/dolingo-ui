import { createContext } from "react";

export const colorModes = ["light", "dark"] as const;
export type ColorMode = typeof colorModes[number];
type ThemePalettes = Record<ColorMode, Record<string, string>>;

declare const __DOLINGO_THEME_TOKENS__: ThemePalettes;
const theme = __DOLINGO_THEME_TOKENS__;
export const defaultPalettes = { light: theme.light, dark: { ...theme.light, ...theme.dark } };
export const themeStorageKey = "dolingo-theme-preset";
export const ThemeOverridesContext = createContext<ThemePalettes>({ light: {}, dark: {} });

// Keep preset IDs stable so an existing preference follows its redesigned palette.
export const themePresets = [
  { id: "dolingo", label: ["Dolingo 默认", "Dolingo Default"] },
  {
    id: "sea-glass",
    label: ["青瓷", "Celadon"],
    colors: {
      light: {
        brand: "#23775e", accent: "#216657", tint: "#dcefe6",
        background: "#f5f9f7", surface: "#ffffff", text: "#20352d", mutedText: "#52675d",
      },
      dark: {
        brand: "#7bd4ad", accent: "#a4e2cc", tint: "#25443a",
        background: "#141f1b", surface: "#1c2c25", text: "#e5f4ec", mutedText: "#a9c2b4",
      },
    },
  },
  {
    id: "violet-dusk",
    label: ["鸢尾", "Iris"],
    colors: {
      light: {
        brand: "#514ac9", accent: "#48449e", tint: "#e8e9ff",
        background: "#f6f7fc", surface: "#ffffff", text: "#292943", mutedText: "#5b5c77",
      },
      dark: {
        brand: "#ada7ff", accent: "#c3c2ff", tint: "#333461",
        background: "#181a2a", surface: "#22243b", text: "#f0efff", mutedText: "#b9b9d8",
      },
    },
  },
  {
    id: "sunset",
    label: ["赤陶", "Terracotta"],
    colors: {
      light: {
        brand: "#9d4d2b", accent: "#354e70", tint: "#e2eaf4",
        background: "#faf7f4", surface: "#ffffff", text: "#382e2a", mutedText: "#6d5a51",
      },
      dark: {
        brand: "#f1ac87", accent: "#b9d0ef", tint: "#2d4059",
        background: "#211a18", surface: "#2e2421", text: "#f8ede6", mutedText: "#cbb5a8",
      },
    },
  },
] as const;

export type ThemePreset = typeof themePresets[number];

export function readThemePreset(saved: string | null) {
  return themePresets.find(({ id }) => saved === id) ?? themePresets[0];
}

export function presetColors(preset: ThemePreset, mode: ColorMode) {
  const palette = defaultPalettes[mode];
  return "colors" in preset ? preset.colors[mode] : {
    brand: palette["eager-green"],
    accent: palette["spark-blue"],
    tint: palette.secondary,
  };
}

function channels(hex: string) {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

export function mix(from: string, to: string, ratio: number) {
  const destination = channels(to);
  const mixed = channels(from).map((channel, index) =>
    Math.round(channel + (destination[index] - channel) * ratio).toString(16).padStart(2, "0")
  );
  return `#${mixed.join("")}`;
}

function luminance(hex: string) {
  const [red, green, blue] = channels(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

function contrast(a: string, b: string) {
  const first = luminance(a) + 0.05;
  const second = luminance(b) + 0.05;
  return Math.max(first, second) / Math.min(first, second);
}

function readableInk(seed: string, surface: string, dark: boolean) {
  const endpoint = dark ? "#ffffff" : "#000000";
  // Leave room for the component library's hover and pressed color mixes.
  for (let step = 0; step < 20; step++) {
    const color = mix(seed, endpoint, step / 20);
    if (contrast(color, surface) >= 4.8) return color;
  }
  return endpoint;
}

function fillInk(seed: string) {
  return luminance(seed) >= Math.sqrt(0.05 * 1.05) - 0.05 ? "#000000" : "#ffffff";
}

function raisedEdge(seed: string) {
  return mix(seed, "#000000", 0.23);
}

export function getThemeOverrides(preset: ThemePreset, mode: ColorMode): Record<string, string> {
  if (!("colors" in preset)) return {};

  const { brand, accent, tint, background, surface, text, mutedText } = preset.colors[mode];
  const dark = mode === "dark";
  const muted = mix(surface, text, dark ? 0.08 : 0.055);
  const primary = readableInk(brand, muted, dark);
  const brandTint = mix(surface, brand, dark ? 0.23 : 0.12);
  const accentInk = readableInk(accent, tint, dark);

  return {
    "site-brand-ink": "var(--primary)",
    "background": background,
    "card": surface,
    "popover": "var(--card)",
    "charcoal": text,
    "pencil-gray": mutedText,
    "muted": muted,
    "border": mix(surface, text, dark ? 0.23 : 0.15),
    "input": mix(surface, text, 0.52),
    "eager-green": brand,
    "primary": primary,
    "primary-foreground": fillInk(primary),
    "dolingo-action-green": "var(--eager-green)",
    "dolingo-action-green-foreground": fillInk(brand),
    "dolingo-button-edge": raisedEdge(brand),
    "storybook-green": brandTint,
    "fresh-leaf": readableInk(brand, brandTint, dark),
    "accent-foreground": "var(--fresh-leaf)",
    "sidebar-primary": "var(--primary)",
    "sidebar-primary-foreground": "var(--primary-foreground)",
    "chart-1": "var(--eager-green)",
    "spark-blue": accent,
    "secondary": tint,
    "secondary-foreground": "var(--dolingo-link-blue)",
    "dolingo-action-blue": "var(--secondary)",
    "dolingo-action-blue-foreground": "var(--dolingo-link-blue)",
    "dolingo-blue-edge": mix(tint, accentInk, 0.34),
    "dolingo-link-blue": accentInk,
    "dolingo-selection-border": mix(tint, accentInk, 0.65),
    "dolingo-progress-track": "var(--border)",
    "ring": readableInk(accentInk, muted, dark),
    "chart-2": "var(--spark-blue)",
  };
}
