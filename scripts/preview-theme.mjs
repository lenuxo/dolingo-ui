import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { transform } from "lightningcss";

const brandSource = new URL("../brand/", import.meta.url);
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

function buildBrandAssets({ light }) {
  const web = readFileSync(new URL("dolingo-web.svg", brandSource), "utf8")
    .replace(/class="mark-skin" fill="[^"]+"/, 'fill="' + svgColor(light, "eager-green") + '"');
  const app = readFileSync(new URL("dolingo-app.svg", brandSource), "utf8");
  const render = (svg, value) => new Resvg(svg, { fitTo: { mode: "width", value } }).render().asPng();
  mkdirSync(brandDirectory, { recursive: true });
  writeAsset("dolingo-web.svg", web);
  writeAsset("dolingo-web-32.png", render(web, 32));
  // iOS applies its own corner mask to the full-bleed artwork.
  writeAsset("dolingo-app-180.png", render(app.replace(/rx="[^"]+"/, 'rx="0"'), 180));
  for (const size of [192, 512]) {
    writeAsset(`dolingo-app-${size}.png`, render(app, size));
  }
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
