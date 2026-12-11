import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const upstream = require.resolve("@fontsource-variable/noto-sans-sc/index.css");
const css = await readFile(upstream, "utf8");

// Keep only CJK characters and punctuation so the locale's Latin font wins in mixed text.
const cjk = [
  [0x3000, 0x303f],
  [0x3400, 0x9fff],
  [0xf900, 0xfaff],
  [0xff00, 0xffef],
  [0x20000, 0x323af],
];
const faces = [];
for (const [face] of css.matchAll(/@font-face\s*\{[^}]+\}/g)) {
  const file = face.match(/url\(\.\/files\/([^\)]+)\)/)?.[1];
  const ranges = face.match(/unicode-range:\s*([^;]+)/)?.[1];
  if (!file || !ranges) {
    throw new Error("Unexpected Noto Sans SC font-face format");
  }
  const supported = ranges.split(",").flatMap((range) => {
    const [start, end = start] = range.trim().slice(2).split("-").map((hex) => parseInt(hex, 16));
    return cjk.flatMap(([first, last]) => {
      const low = Math.max(start, first);
      const high = Math.min(end, last);
      if (low > high) return [];
      const hex = low.toString(16).toUpperCase();
      return low === high ? `U+${hex}` : `U+${hex}-${high.toString(16).toUpperCase()}`;
    });
  });
  if (!supported.length) continue;
  faces.push(`@font-face {
  font-family: "Dolingo CJK";
  font-style: normal;
  font-weight: 900;
  font-variation-settings: "wght" 900;
  font-display: swap;
  src: url("@fontsource-variable/noto-sans-sc/files/${file}") format("woff2");
  unicode-range: ${supported.join(", ")};
}`);
}

const display = await readFile(new URL("../src/theme/display.css", import.meta.url), "utf8");
const header = "/* Generated from Fontsource Noto Sans SC and the Dolingo display styles. */";
await writeFile(
  new URL("../src/theme/dolingo-typography.css", import.meta.url),
  [header, ...faces, display].join("\n\n"),
);
