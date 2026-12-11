import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import registry from "../registry.json" with { type: "json" };
import { previewTheme } from "../scripts/preview-theme.mjs";

const local = (path: string) => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
  root: local("./"),
  base: "./",
  resolve: { alias: { "@": local("../src") } },
  plugins: [previewTheme(registry), react(), tailwind()],
  build: { outDir: local("../dist-preview"), emptyOutDir: true },
});
