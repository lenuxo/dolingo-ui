import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { transform } from "lightningcss";

const template = new URL("../preview/assets/dolingo-tail.template.svg", import.meta.url);
const brandDirectory = new URL("../preview/public/brand/", import.meta.url);
const colorAlias = /^var\(\s*--([\w-]+)\s*\)$/;

function svgColor(tokens, name) {
  const visited = new Set();
  let value = tokens[name]?.trim();
  let alias = value?.match(colorAlias);

  while (alias && !visited.has(alias[1])) {
    visited.add(alias[1]);
    value = tokens[alias[1]]?.trim();
    alias = value?.match(colorAlias);
  }

  if (!value || alias) throw new Error(`Unresolved brand color --${name}`);

  // Use an sRGB fallback for the PNG renderer when the source color is OKLCH.
  const { code } = transform({
    filename: "brand-color.css",
    code: Buffer.from(`a{color:${value}}`),
    minify: true,
    targets: { chrome: 80 << 16 },
  });
  const color = /\{color:([^;}]+)/.exec(code.toString())?.[1];
  if (!color || color.includes("var(")) throw new Error(`Invalid brand color --${name}: ${value}`);
  return color;
}

function writeAsset(name, value) {
  const file = new URL(name, brandDirectory);
  const bytes = Buffer.from(value);
  if (!existsSync(file) || !readFileSync(file).equals(bytes)) writeFileSync(file, bytes);
}

function buildBrandAssets({ light, dark }) {
  const tile = svgColor(light, "eager-green");
  const tail = svgColor(dark, "dolingo-action-green-foreground");
  const svg = readFileSync(template, "utf8").replace("{{tile}}", tile).replace("{{tail}}", tail);
  mkdirSync(brandDirectory, { recursive: true });
  writeAsset("dolingo-tail.svg", "<!-- Generated from registry.json. -->\n" + svg);
  writeAsset("dolingo-tail-32.png", new Resvg(svg, { fitTo: { mode: "width", value: 32 } }).render().asPng());
  writeAsset("dolingo-tail-touch.png", new Resvg(svg, { fitTo: { mode: "width", value: 180 }, background: tile }).render().asPng());
}

export function previewTheme(registry) {
  const theme = registry.items.find((item) => item.name === "theme")?.cssVars;
  if (!theme?.light || !theme.dark) throw new Error("The preview requires the light and dark Dolingo theme in registry.json.");

  const css = [
    [":root", theme.light],
    [".dark", theme.dark],
  ].map(([selector, values]) => {
    const declarations = Object.entries(values).map(([name, value]) => `--${name}:${value}`).join(";");
    return `${selector}{${declarations}}`;
  }).join("\n");

  return {
    name: "dolingo-theme",
    config() {
      return { define: { __DOLINGO_THEME_TOKENS__: JSON.stringify(theme) } };
    },
    configResolved() {
      buildBrandAssets(theme);
    },
    transformIndexHtml() {
      return [{ tag: "style", children: css, injectTo: "head" }];
    },
  };
}
