import { SiteMascot } from "./site-mascot";
import { LinkButton } from "./link-button";
import type { ReactNode } from "react";
import { ArrowRight, BookOpen, ChevronDown, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { CommandSnippet } from "./command-snippet";
import { catalogHref, componentHref, guideHref } from "./routes";
import { directRegistryItem, installCommand, packageManagers, registry, registryConfig, repository, version } from "./site-data";

const buttonExample = `import { Button } from "@/components/ui/button"

export function SaveButton() {
  return <Button variant="secondary">Save changes</Button>
}`;
const localeExample = `import { DolingoLocaleProvider } from "@/hooks/use-dolingo-locale"

<DolingoLocaleProvider value="zh-CN">
  <App />
</DolingoLocaleProvider>`;

function GuideSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="guide-section">
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function GuideDisclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Collapsible className="guide-disclosure p-1.5">
      <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="group/disclosure h-auto min-h-9 w-full justify-between rounded-lg px-2.5 py-1 text-start normal-case tracking-normal" />}>
        {title}<ChevronDown className="size-4 group-aria-expanded/disclosure:rotate-180" aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsibleContent><div className="p-2">{children}</div></CollapsibleContent>
    </Collapsible>
  );
}

export default function Guide({ section }: { section?: string }) {
  const t = useText();
  const sections = [
    ["prerequisites", t("准备项目", "Prepare your project")],
    ["registry", t("配置 registry", "Configure the registry")],
    ["install", t("安装组件", "Install a component")],
    ["usage", t("在代码中使用", "Use the component")],
    ["theme", t("主题与语言", "Theme and language")],
    ["updates", t("升级与排查", "Update and troubleshoot")],
  ];

  return (
    <div className="site-bound docs-page guide-page">
      <header className="docs-intro">
        <h1>{t("接入指南", "Installation guide")}</h1>
        <p>{t("把 Dolingo UI 接入你的 React 项目，从第一个按钮开始。", "Add Dolingo UI to your React project, starting with a button.")}</p>
      </header>
      <div className="docs-grid guide-grid">
        <aside className="catalog-aside guide-aside">
          <nav className="site-sidenav" aria-label={t("指南目录", "Guide contents")}>
            <p className="site-sidenav-heading"><BookOpen aria-hidden="true" />{t("本页内容", "On this page")}</p>
            <ul>{sections.map(([id, label]) => <li key={id}><a href={guideHref(id)} aria-current={section === id ? "location" : undefined}>{label}</a></li>)}</ul>
          </nav>
        </aside>
        <article className="guide-content">
          <GuideSection id="prerequisites" title={sections[0][1]}>
            <p>{t("需要一个 React 项目，使用 Tailwind CSS v4 与 shadcn 的 CSS 变量主题。Dolingo UI 组件基于 Base UI。", "Use a React project with Tailwind CSS v4 and shadcn’s CSS variable theme. Dolingo UI components use Base UI primitives.")}</p>
            <p>{t("如果项目里已有", "If the project already has")} <code>components.json</code>{t("，直接配置 registry。否则在项目根目录执行初始化。", ", go to registry configuration. Otherwise, initialize shadcn from the project root.")}</p>
            <CommandSnippet command={`${packageManagers.pnpm} init --base base`} label={t("初始化命令", "initialization command")} />
            <p>{t("新建 Vite 项目时，也可以按 shadcn 的 Vite 指南配置 Tailwind、CSS 入口和路径别名。", "For a new Vite project, follow the shadcn Vite guide for Tailwind, the CSS entry point, and path aliases.")} <a className="site-text-link" href="https://ui.shadcn.com/docs/installation/vite">{t("shadcn Vite 指南", "shadcn Vite guide")}</a></p>
          </GuideSection>
          <GuideSection id="registry" title={sections[1][1]}>
            <p>{t(`把下面的条目合并进 components.json 的 registries 字段。此地址固定到 ${version}，避免安装时意外升级。`, `Merge this entry into the registries field in components.json. The URL pins ${version}, so a fresh install uses the same release.`)}</p>
            <CodeBlock title="components.json" code={registryConfig} language="json" copy wrap />
            <GuideDisclosure title={t("用 CLI 写入配置", "Configure with the CLI")}>
              <CommandSnippet command={`${packageManagers.pnpm} registry add '@dolingo=${registry}'`} label={t("registry 配置命令", "registry setup command")} />
            </GuideDisclosure>
          </GuideSection>
          <GuideSection id="install" title={sections[2][1]}>
            <p>{t("安装第一个按钮。CLI 会把组件和所需依赖写到项目，并应用 Dolingo UI 的主题。", "Add your first button. The CLI writes the component and its dependencies into the project and applies the Dolingo UI theme.")}</p>
            <Tabs defaultValue="pnpm">
              <TabsList aria-label={t("包管理器", "Package manager")}>
                {Object.keys(packageManagers).map((name) => <TabsTrigger value={name} key={name} className="normal-case tracking-normal">{name}</TabsTrigger>)}
              </TabsList>
              {Object.entries(packageManagers).map(([name, command]) => (
                <TabsContent key={name} value={name} className="pt-2"><CommandSnippet command={`${command} add @dolingo/button`} label={t(` ${name} 安装命令`, `${name} install command`)} /></TabsContent>
              ))}
            </Tabs>
            <GuideDisclosure title={t("用 URL 直接安装", "Install directly from a URL")}>
              <CommandSnippet command={`${packageManagers.pnpm} add ${directRegistryItem("button")}`} label={t("直接安装命令", "direct install command")} />
            </GuideDisclosure>
            <p>{t("同一条命令可以安装多个组件。组件页会提供对应的安装命令。", "You can add multiple components in one command. Each component page includes its own install command.")} <a className="site-text-link" href={catalogHref}>{t("浏览组件清单", "Browse the catalog")}</a></p>
          </GuideSection>
          <GuideSection id="usage" title={sections[3][1]}>
            <p>{t("组件源码安装到项目里。以下示例使用常见的 @/ 别名。实际路径以 components.json 的 aliases.ui 为准。", "The component source lives in your project. This example uses the common @/ alias. Follow aliases.ui in components.json if yours is different.")}</p>
            <CodeBlock title="save-button.tsx" code={buttonExample} language="tsx" copy wrap />
            <div className="flex items-center gap-3 justify-self-start">
              <LinkButton variant="ghost" href={componentHref("button")} className="gap-2 px-0 text-[color:var(--dolingo-link-blue)] normal-case tracking-normal">{t("试用 Button", "Try Button")} <ArrowRight aria-hidden="true" /></LinkButton>
              <SiteMascot scene="guide" />
            </div>
          </GuideSection>
          <GuideSection id="theme" title={sections[4][1]}>
            <p>{t("主题 token 写入 components.json 的 tailwind.css 所指向的全局样式文件。根元素添加 dark 类即可切换深色。已有组件如果使用相同的语义变量，也会一起应用配色。", "The theme tokens go into the global stylesheet configured at tailwind.css in components.json. Add the dark class to the root element to switch themes. Existing components using the same semantic tokens pick up the palette too.")}</p>
            <p>{t("只安装主题时使用下面的命令。要修改颜色，请在应用自己的 CSS 变量中调整。", "To add only the theme, run the command below. Customize colors through your app’s CSS variables.")}</p>
            <CommandSnippet command={installCommand("theme")} label={t("主题安装命令", "theme install command")} />
            <p>{t("主题会在项目内托管 Noto Sans SC Black。将 HTML 的 lang 设为 zh-CN，中文标题、特粗文字及使用 dolingo-display 的元素会用上这套字。", "The theme self-hosts Noto Sans SC Black. Set the HTML lang to zh-CN for Chinese headings, extra-bold text, and elements with the dolingo-display class.")}</p>
            <p>{t("通过 DolingoLocaleProvider 选择 en 或 zh-CN，设置组件内置文案语言。业务文字仍由应用传入。", "Use DolingoLocaleProvider with en or zh-CN to set built-in component labels. Your app supplies its own text.")}</p>
            <CommandSnippet command={installCommand("use-dolingo-locale")} label={t("语言工具安装命令", "locale install command")} />
            <CodeBlock title="app.tsx" code={localeExample} language="tsx" copy wrap />
            <p>{t("使用 Tooltip 时在应用中挂载 TooltipProvider。使用 Toast 时挂载一次 Toaster。", "Mount TooltipProvider when using tooltips and one Toaster when using toast notifications.")}</p>
          </GuideSection>
          <GuideSection id="updates" title={sections[5][1]}>
            <p>{t("升级前先提交本地修改，再替换 registry URL 中的版本号。用 --diff 查看组件、依赖和样式变化，确认后再安装。", "Commit local changes before upgrading, then replace the version in the registry URL. Review changes to files, dependencies, and styles with --diff before installing.")}</p>
            <CommandSnippet command={`${installCommand("button")} --diff`} label={t("查看差异命令", "diff command")} />
            <CommandSnippet command={`${installCommand("button")} --overwrite`} label={t("覆盖升级命令", "overwrite command")} />
            <Alert>
              <Info aria-hidden="true" />
              <AlertTitle>{t("保留你的改动", "Keep your edits")}</AlertTitle>
              <AlertDescription>{t("--overwrite 会覆盖现有组件文件。项目中有样式或逻辑修改时，可根据差异手动合并。", "The --overwrite flag replaces existing component files. If you customized styles or behavior, merge those edits from the diff.")}</AlertDescription>
            </Alert>
            <p>{t("找不到 @dolingo？检查 registries 中的名称和 {name} 占位符。从项目根目录运行命令，或用 --cwd 指定项目。", "If @dolingo cannot be resolved, check the namespace and {name} placeholder. Run commands from the project root or use --cwd to select the project.")}</p>
            <p><a className="site-text-link" href={`${repository}/releases`}>{t("查看版本记录", "Browse releases")}</a></p>
          </GuideSection>
        </article>
      </div>
    </div>
  );
}
