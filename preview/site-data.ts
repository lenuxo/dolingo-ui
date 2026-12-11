import project from "../package.json";

export const repository = "https://github.com/lenuxo/dolingo-ui";
export const author = "https://github.com/lenuxo";
export const catalogLabel = ["组件与主题", "Components & Theme"] as const;
export const version = `v${project.version}`;
export const registry = `https://raw.githubusercontent.com/lenuxo/dolingo-ui/${version}/public/r/{name}.json`;
export const directRegistryItem = (id: string) => registry.replace("{name}", id);
export const registryConfig = JSON.stringify({ registries: { "@dolingo": registry } }, null, 2);

export const packageManagers = {
  pnpm: "pnpm dlx shadcn@latest",
  npm: "npx shadcn@latest",
  bun: "bunx --bun shadcn@latest",
};

export const installCommand = (id: string) => `${packageManagers.pnpm} add @dolingo/${id}`;
