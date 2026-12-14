import type { DolingoLocale } from "@/hooks/use-dolingo-locale";
import { categories, components, type CatalogComponent } from "./catalog-data.ts";
import { directInstall, installCommand, packageManagers, registryConfig, registry, repository, site, version } from "./site-data.ts";

export type ComponentDoc = {
  example: string;
  exports: string[];
  path: string;
  dependencies: string[];
  previewSource?: string;
};
export type Reference = Record<string, ComponentDoc>;
export type AIRequest = { scope: "home" | "guide" | "catalog" } | { scope: "component"; item: CatalogComponent };

type Block =
  | { type: "text"; text: string }
  | { type: "command"; command: string; label: string; disclosure?: string }
  | { type: "managers"; commands: { name: string; command: string }[] }
  | { type: "code"; title: string; language: "tsx" | "json"; code: string }
  | { type: "link"; label: string; href: string }
  | { type: "warning"; title: string; text: string };
type Section = { id: string; title: string; blocks: Block[] };
const text = (text: string): Block => ({ type: "text", text });
const command = (command: string, label: string, disclosure?: string): Block => ({ type: "command", command, label, disclosure });
const link = (label: string, href: string): Block => ({ type: "link", label, href });
const translate = (locale: DolingoLocale) => (zh: string, en: string) => locale === "zh-CN" ? zh : en;
const managers = Object.keys(packageManagers) as (keyof typeof packageManagers)[];
const localeExample = `import { DolingoLocaleProvider } from "@/hooks/use-dolingo-locale"

<DolingoLocaleProvider value="zh-CN">
  <App />
</DolingoLocaleProvider>`;

function usageNote(locale: DolingoLocale) {
  const t = translate(locale);
  return t("组件源码会安装到项目里。根据 components.json 的 aliases.ui 调整示例导入路径，按需添加客户端边界并替换示例文案。", "The source lives in your project. Adapt imports to aliases.ui in components.json. Add a client boundary where needed and localize example text.");
}

// Both the interactive guide and Markdown consume these blocks, including collapsed instructions.
export function guideSections(data: Reference, locale: DolingoLocale, id = "button"): Section[] {
  const t = translate(locale);
  return [
    { id: "prerequisites", title: t("准备项目", "Prepare your project"), blocks: [
      text(t("需要 React、Tailwind CSS v4 和 shadcn 的 CSS 变量主题。Dolingo UI 基于 Base UI。检查 package.json、锁文件、全局 CSS 和路径别名，沿用项目的包管理器。", "Use React, Tailwind CSS v4 and shadcn’s CSS variable theme. Dolingo UI uses Base UI. Check package.json, the lockfile, global CSS and aliases. Keep the project’s package manager.")),
      text(t("仅在项目没有 components.json 时，从应用根目录初始化。npm 项目把 pnpm dlx 换成 npx，Bun 项目换成 bunx。", "Initialize from the app root only if components.json is missing. Replace pnpm dlx with npx for npm or bunx for Bun.")),
      command(packageManagers.pnpm + " init --base base", t("初始化命令", "initialization command")),
      link(t("shadcn Vite 指南", "shadcn Vite guide"), "https://ui.shadcn.com/docs/installation/vite"),
    ] },
    { id: "registry", title: t("配置 registry", "Configure the registry"), blocks: [
      text(t(`把以下条目合并进 components.json 的 registries 字段，保留其他配置与 {name} 占位符。地址固定到 ${version}，已有其他版本时请先检查差异。`, `Merge this entry into registries in components.json. Preserve other settings and the literal {name} placeholder. The URL pins ${version}. Review any existing version before changing it.`)),
      { type: "code", language: "json", code: registryConfig, title: "components.json" },
      command(`${packageManagers.pnpm} registry add '@dolingo=${registry}'`, t("registry 配置命令", "registry setup command"), t("或用 CLI 写入配置", "Alternatively, configure with the CLI")),
    ] },
    { id: "install", title: t("安装组件", "Install a component"), blocks: [
      text(t("按包管理器选择一条命令。CLI 会写入组件及依赖。已有同名文件时先用 --diff 查看差异，保留本地修改。可以在同一条命令中添加多个组件。", "Choose one command for your package manager. The CLI adds the source and dependencies. Review existing files with --diff and keep local edits. One command can add multiple components.")),
      { type: "managers", commands: managers.map(name => ({ name, command: installCommand(id, name) })) },
      command(directInstall(id), t("直接安装命令", "direct install command"), t("或用 URL 直接安装", "Alternatively, install directly from a URL")),
      link(t("浏览组件清单", "Browse the catalog"), "#/components"),
    ] },
    { id: "usage", title: t("在代码中使用", "Use the component"), blocks: [
      text(usageNote(locale)),
      { type: "code", title: id + "-example.tsx", language: "tsx", code: data[id].example },
      link(t("试用组件", "Try the component"), "#/components/" + id),
    ] },
    { id: "theme", title: t("主题与语言", "Theme and language"), blocks: [
      text(t("主题 Token 写入 components.json 的 tailwind.css 所指向的全局样式文件。根元素添加 dark 类切换深色。检查复用相同语义变量的现有组件，并保留自定义配色。", "Theme tokens go into the global stylesheet at tailwind.css in components.json. Add the dark class to the root for dark mode. Check existing components sharing those tokens and preserve custom colors.")),
      text(t("仅需主题时可单独安装。", "For the theme alone, install it separately.")),
      command(installCommand("theme"), t("主题安装命令", "theme install command")),
      text(t('主题在项目内托管 Noto Sans SC Black。设置 lang="zh-CN" 后，中文标题、特粗文字和 dolingo-display 元素会使用这套字。', 'The theme self-hosts Noto Sans SC Black. Set lang="zh-CN" for Chinese headings, extra-bold text and dolingo-display elements.')),
      text(t("按需安装语言工具。DolingoLocaleProvider 支持 en 和 zh-CN，控制内置文案。业务文案由应用提供。", "Optionally install the locale helper. DolingoLocaleProvider supports en and zh-CN for built-in labels. Your app supplies its own text.")),
      command(installCommand("use-dolingo-locale"), t("语言工具安装命令", "locale install command")),
      { type: "code", title: "app.tsx", language: "tsx", code: localeExample },
      text(providerNotes("tooltip", locale)), text(providerNotes("sonner", locale)),
    ] },
    { id: "updates", title: t("升级与排查", "Update and troubleshoot"), blocks: [
      text(t("升级前保存当前改动，更新 registry URL 中的版本号，再检查差异。", "Save local edits before upgrading, update the version in the registry URL, then inspect the diff.")),
      command(installCommand(id) + " --diff", t("查看差异命令", "diff command")),
      { type: "warning", title: t("保留你的改动", "Keep your edits"), text: t("--overwrite 会替换已有文件，仅在明确确认后使用。定制过的组件请手动合并。", "--overwrite replaces existing files. Only use it with explicit approval. Merge customizations manually.") },
      command(installCommand(id) + " --overwrite", t("覆盖升级命令", "overwrite command"), t("仅在确认覆盖后使用", "Only after approving replacement")),
      text(t("找不到 @dolingo 时检查 registries 中的名称和 {name} 占位符。请在应用根目录执行命令，或用 --cwd 指定应用。", "If @dolingo cannot be resolved, check registries and the {name} placeholder. Run from the app root or use --cwd to select an app.")),
      link(t("查看版本记录", "Browse releases"), repository + "/releases"),
    ] },
  ];
}

function providerNotes(id: "tooltip" | "sonner", locale: DolingoLocale) {
  const t = translate(locale);
  return id === "tooltip"
    ? t("使用 Tooltip 时挂载 TooltipProvider，优先复用现有 Provider。", "Wrap tooltips in TooltipProvider. Reuse an existing provider when available.")
    : t("通知组件的 ID 是 sonner。在根布局挂载一次 Toaster，通过 sonner 的 toast 触发通知。", "Toast uses the sonner registry ID. Mount Toaster once at the app root and trigger toast from sonner.");
}

export function componentNotes(id: string, locale: DolingoLocale) {
  const t = translate(locale);
  if (id === "tooltip" || id === "sonner") return providerNotes(id, locale);
  if (id === "doo-lesson") return t("用 state 控制 idle、thinking、idea、waiting、correct、incorrect、encourage 或 completed。反馈会保留到下一次状态变化。size 默认 128，animated 和 shading 默认开启。遵循系统减少动态效果设置。独立传达结果时请提供 aria-label。", "Control state with idle, thinking, idea, waiting, correct, incorrect, encourage or completed. Feedback persists until the state changes. Size defaults to 128. Motion (animated) and shading default to true. Respects reduced motion. Supply aria-label when conveying feedback without text.")
  if (id === "doo") return t("保留 doo-art/ 目录。animated 开启待机动画，interactive 开启指针交互，两者均遵循减少动态效果设置。", "Keep the sibling doo-art/ directory. animated enables idle motion and interactive enables pointer reactions. Both respect reduced motion.");
  if (id === "brand-logo") return t("可选 web、app、mono，单色版仅用于浅底。", "Choose web, app or mono. Use mono only on light backgrounds.");
  return "";
}

const fence = (language: string, code: string) => ["```" + language, code, "```"].join("\n");
function markdown(block: Block): string {
  switch (block.type) {
    case "text": return block.text;
    case "command": return (block.disclosure ? block.disclosure + "\n\n" : "") + fence("sh", block.command);
    case "code": return fence(block.language, block.code);
    case "managers": return block.commands.map(c => c.name + "\n\n" + fence("sh", c.command)).join("\n\n");
    case "link": return `[${block.label}](${block.href.replace(/^#\//, site)})`;
    case "warning": return `**${block.title}**\n\n${block.text}`;
  }
}

export function componentTitle(item: CatalogComponent, locale: DolingoLocale) {
  return locale === "zh-CN" ? `${item.title}（${item.chinese}）` : item.title;
}

export function componentTable(data: Reference, locale: DolingoLocale) {
  const zh = locale === "zh-CN";
  const rows = categories.map(category => {
    const ids = category.entries.map(([id]) => "`" + id + "`" + (data[id].previewSource ? (zh ? "（预览）" : " (preview)") : ""));
    return `| ${category.label[zh ? 0 : 1]} | ${ids.join(zh ? "、" : ", ")} |`;
  });
  return [zh ? "| 分类 | 组件 |" : "| Category | Components |", "| --- | --- |", ...rows].join("\n");
}

function componentMarkdown(item: CatalogComponent, locale: DolingoLocale, data: Reference, includeInstall = true) {
  const t = translate(locale);
  const { id } = item;
  const doc = data[id];
  const blocks = [
    `### ${componentTitle(item, locale)} · \`${id}\``,
    componentNotes(id, locale),
    `**${t("导出", "Exports")}** ${doc.exports.map(name => "`" + name + "`").join(", ")}`,
  ];
  if (doc.previewSource) {
    blocks.push(t(`${version} 尚未发布此组件。将下面的源码保存为 UI 目录中的 ${id}.tsx，保留本地修改。`, `This component is unavailable in ${version}. Save the following source as ${id}.tsx in the UI directory, preserving local edits.`), fence("tsx", doc.previewSource));
  } else {
    if (includeInstall) blocks.push(fence("sh", installCommand(id)));
    if (doc.dependencies.length) blocks.push("**" + t("CLI 自动处理的直接依赖", "Direct dependencies managed by the CLI") + "** " + doc.dependencies.join(", "));
    blocks.push(`[${t("源码", "Source")}](${repository}/blob/${version}/${doc.path}) · [${t("预览", "Preview")}](${site}components/${id})`);
  }
  blocks.push(fence("tsx", doc.example));
  return blocks.filter(Boolean).join("\n\n");
}

export function aiDocument(request: AIRequest, locale: DolingoLocale, data: Reference) {
  const t = translate(locale);
  const item = request.scope === "component" ? request.item : undefined;
  const catalog = request.scope === "catalog";
  const name = item ? componentTitle(item, locale) : "Button";
  const title = catalog ? t("组件使用手册", "Component reference") : request.scope === "guide" ? t("接入指南", "Installation guide") : name;
  const parts = [
    `# Dolingo UI ${version} · ${title}`,
    catalog
      ? t("按用户任务从下表选取所需组件。每个条目包含安装方式、公开导出和可运行示例。只安装用到的组件，示例是独立文件。", "Choose components for the requested task from the index. Each entry includes setup, public exports and a working example. Install only what you need. Examples are standalone files.")
      : t(`请在当前项目接入 Dolingo UI 的 ${name}，完成代码修改与验证。优先使用已有界面，没有指定位置时提供最小可运行示例。`, `Integrate Dolingo UI's ${name} in this project. Implement and verify the change. Use an existing relevant screen or provide a minimal working example.`),
    t("遵循项目约定，保留已有定制。发现环境不兼容时先说明问题，不擅自迁移项目。", "Follow project conventions and preserve local changes. Flag incompatibilities before migrating the app."),
  ];
  if (catalog) parts.push(componentTable(data, locale));
  if (catalog) parts.push(t("以下用 Button 演示接入流程。实际使用时请换成所需组件的 ID。", "The setup walkthrough uses Button. Substitute the required component ID for your task."));
  const sections = guideSections(data, locale, item?.id);
  if (!item || !data[item.id].previewSource) {
    for (const section of sections) {
      if ((item || request.scope === "home") && section.id === "updates") continue;
      if (item && section.id === "usage") continue;
      const blocks = section.id === "theme" && (item || request.scope === "home") ? section.blocks.slice(0, 1)
        : section.blocks;
      parts.push("## " + section.title, ...blocks.map(markdown));
    }
  }
  if (item) {
    parts.push(t("## 组件用法", "## Component usage"));
    parts.push(usageNote(locale));
    parts.push(componentMarkdown(item, locale, data, false));
  }
  if (catalog) {
    for (const category of categories) {
      parts.push("## " + t(...category.label), t(...category.description));
      for (const entry of components.filter(c => c.category === category)) parts.push(componentMarkdown(entry, locale, data));
    }
  }
  parts.push(t("## 验证", "## Verification"),
    t("按项目约定运行类型检查、相关测试和构建，验证渲染与键盘操作。总结修改的文件、验证结果和未解决的问题。", "Run the project's type check, relevant tests and build. Verify rendering and keyboard behavior. Summarize changed files, results and remaining issues."),
    `[${t("接入指南", "Installation guide")}](${site}guide) · [GitHub](${repository})`);
  return parts.join("\n\n") + "\n";
}
