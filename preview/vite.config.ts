import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
const local = (path: string) => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
  root: local("./"),
  publicDir: false,
  base: "./",
  resolve: { alias: { "@": local("../src") } },
  plugins: [react(), tailwind()],
  build: { outDir: local("../dist-preview"), emptyOutDir: true },
});
