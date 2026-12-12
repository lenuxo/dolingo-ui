import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import registry from "../registry.json" with { type: "json" };
import { buildReference } from "../scripts/preview-ai.mjs";
import { isPreview } from "./site-data";
import { previewTheme } from "../scripts/preview-theme.mjs";

const local = (path: string) => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
  root: local("./"),
  base: "./",
  resolve: { alias: { "@": local("../src") } },
  define: { __DOLINGO_REFERENCE__: JSON.stringify(buildReference(registry, isPreview)) },
  plugins: [previewTheme(registry), react(), tailwind()],
  build: { outDir: local("../dist-preview"), emptyOutDir: true },
});
