import project from "../package.json" with { type: "json" };

export const repository = "https://github.com/lenuxo/dolingo-ui";
export const author = "https://github.com/lenuxo";
export const catalogLabel = ["组件与主题", "Components & Theme"] as const;
export const siteDescription = [
  "用共享主题和按需安装的 shadcn/ui 组件，构建风格一致的 React 界面。",
  "Build cohesive React interfaces with a shared theme and installable shadcn/ui components.",
] as const;
export const version = `v${project.version}`;
export const registry = `https://raw.githubusercontent.com/lenuxo/dolingo-ui/${version}/public/r/{name}.json`;
export const directRegistryItem = (id: string) => registry.replace("{name}", id);
export const registryConfig = JSON.stringify({ registries: { "@dolingo": registry } }, null, 2);

export const packageManagers = {
  pnpm: "pnpm dlx shadcn@latest",
  npm: "npx shadcn@latest",
  bun: "bunx --bun shadcn@latest",
};

export const installCommand = (id: string, manager: keyof typeof packageManagers = "pnpm") => `${packageManagers[manager]} add @dolingo/${id}`;

export const site = "https://lenuxo.github.io/dolingo-ui/#/";
export const isPreview = (id: string) => id === "brand-logo" && version === "v0.8.0";
export const directInstall = (id: string) => `${packageManagers.pnpm} add ${directRegistryItem(id)}`;
