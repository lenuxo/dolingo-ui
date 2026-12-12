import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const output = new URL("src/components/ui/doo-art/", root);
mkdirSync(output, { recursive: true });

// Keep the editable SVGs as the source of truth. Plain TS modules work in
// consumers without a Vite SVG loader, and each pose can be split separately.
const poses = {
  default: "preview/assets/lesson-chameleon.svg",
  teaching: "teach", reading: "read", listening: "listen", writing: "write",
  thinking: "think", idea: "idea", celebrating: "celebrating", retry: "retry",
  correct: "correct", incorrect: "incorrect", empty: "empty", error: "error", loading: "loading",
  exploring: "explore", streak: "streak", sleeping: "rest", graduating: "graduate",
};

for (const [pose, source] of Object.entries(poses)) {
  const path = pose === "default" ? source : "brand/scenes/" + source + ".svg";
  const svg = readFileSync(new URL(path, root), "utf8").trim();
  if (!svg.startsWith("<svg ") || /<(script|foreignObject|image|style)\b|\son\w+=|href=["'][^#]|url\((?!#)/i.test(svg)) {
    throw new Error("Unexpected markup in " + path);
  }
  const content = "// Generated from " + path + " by scripts/build-doo.mjs\nexport default " + JSON.stringify(svg) + ";\n";
  writeFileSync(new URL(pose + ".ts", output), content);
}
