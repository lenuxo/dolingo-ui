import { readFileSync, writeFileSync } from "node:fs";
import { aiDocument, componentTable } from "../preview/ai-docs.ts";
import { components } from "../preview/catalog-data.ts";
import { directInstall, installCommand, isPreview, registryConfig, registry } from "../preview/site-data.ts";
import manifest from "../registry.json" with { type: "json" };
import { buildReference } from "./preview-ai.mjs";

const root = new URL("../", import.meta.url);
const check = process.argv.includes("--check");
const data = buildReference(manifest, isPreview);
const ids = new Set(components.map(item => item.id));
if (ids.size !== components.length) throw new Error("Duplicate component in catalog");
for (const id of new Set([...ids, ...Object.keys(data)])) {
  if (!ids.has(id) || !data[id]) throw new Error("Catalog and registry disagree on " + id);
}
for (const item of manifest.items) {
  for (const dep of item.registryDependencies ?? []) {
    if (dep.includes("/lenuxo/dolingo-ui/") && !dep.startsWith(registry.split("{name}")[0])) {
      throw new Error("Registry dependency does not match the release version: " + dep);
    }
  }
}

function output(file, text) {
  const path = new URL(file, root);
  if (!check) return writeFileSync(path, text);
  if (readFileSync(path, "utf8") !== text) {
    console.error(file + " is outdated. Run npm run docs:generate and commit the result.");
    process.exitCode = 1;
  }
}

const code = (language, value) => ["```" + language, value, "```"].join("\n");
for (const locale of ["en", "zh-CN"]) {
  const suffix = locale === "en" ? ".md" : ".zh-CN.md";
  const full = aiDocument({ scope: "catalog" }, locale, data);
  for (const item of components) {
    const single = aiDocument({ scope: "component", item }, locale, data);
    const entry = data[item.id];
    for (const text of [single, full]) {
      if (!text.includes(entry.example) || !text.includes(entry.previewSource ?? installCommand(item.id))) {
        throw new Error("Missing setup or example for " + item.id);
      }
    }
  }
  output("AI" + suffix, full);

  const file = "README" + suffix;
  let readme = readFileSync(new URL(file, root), "utf8");
  const sections = {
    install: code("bash", directInstall("button")),
    config: code("json", registryConfig),
    multiple: code("bash", installCommand("button") + " @dolingo/card"),
    doo: code("bash", installCommand("doo")),
    catalog: componentTable(data, locale),
  };
  for (const [name, content] of Object.entries(sections)) {
    const start = `<!-- generated:${name} -->`;
    const end = `<!-- /generated:${name} -->`;
    const a = readme.indexOf(start), b = readme.indexOf(end);
    if (a < 0 || b < a || a !== readme.lastIndexOf(start) || b !== readme.lastIndexOf(end)) {
      throw new Error("Missing or duplicate " + name + " markers in " + file);
    }
    readme = readme.slice(0, a + start.length) + "\n" + content + "\n" + readme.slice(b);
  }
  output(file, readme);
}
if (!process.exitCode) console.log(`${check ? "Checked" : "Generated"} both references and READMEs for ${ids.size} components.`);
