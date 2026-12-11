import { useContext } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useText } from "@/hooks/use-dolingo-locale";

import { colorModes, defaultPalettes, ThemeOverridesContext, type ColorMode } from "./site-theme";
const dimensions = ["radius", "dolingo-button-radius"] as const;

const colorGroups = [
  { label: ["品牌与基础色", "Brand and primitives"], names: ["eager-green", "spark-blue", "storybook-green", "fresh-leaf", "night-ink", "charcoal", "pencil-gray", "faded-gray"] },
  { label: ["表面与文字", "Surfaces and text"], names: ["background", "foreground", "card", "card-foreground", "popover", "popover-foreground", "muted", "muted-foreground", "border"] },
  { label: ["操作与状态", "Actions and states"], names: ["primary", "primary-foreground", "secondary", "secondary-foreground", "accent", "accent-foreground", "dolingo-action-green", "dolingo-action-green-foreground", "dolingo-button-edge", "dolingo-action-blue", "dolingo-action-blue-foreground", "dolingo-blue-edge", "dolingo-link-blue", "input", "ring", "dolingo-selection-border", "dolingo-progress-track", "destructive", "dolingo-danger-fill", "dolingo-danger-ink", "dolingo-warning-foreground"] },
  { label: ["侧边栏", "Sidebar"], names: ["sidebar", "sidebar-foreground", "sidebar-primary", "sidebar-primary-foreground", "sidebar-accent", "sidebar-accent-foreground", "sidebar-border", "sidebar-ring"] },
  { label: ["图表与代码", "Charts and code"], names: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "dolingo-code-keyword", "dolingo-code-number"] },
] as const;

const listedTokens = new Set<string>([...dimensions, ...colorGroups.flatMap((group) => group.names)]);
const extraNames = Object.keys(defaultPalettes.dark).filter((name) => !listedTokens.has(name));
const tokenGroups = [...colorGroups, { label: ["其他变量", "Other variables"] as const, names: extraNames }];

function ColorTable({ mode, palette }: { mode: ColorMode; palette: Record<string, string> }) {
  const t = useText();

  return (
    <Table className="token-table" aria-label={mode === "light" ? t("浅色变量", "Light theme tokens") : t("深色变量", "Dark theme tokens")}>
      <TableHeader>
        <TableRow><TableHead scope="col">Token</TableHead><TableHead scope="col">{t("值", "Value")}</TableHead></TableRow>
      </TableHeader>
      {tokenGroups.map(({ label, names }) => {
        const rows = names.filter((name) => palette[name]);
        if (!rows.length) return null;
        return (
          <TableBody key={label[1]}>
            <TableRow className="token-table-group"><th colSpan={2} scope="rowgroup">{t(label[0], label[1])}</th></TableRow>
            {rows.map((name) => (
              <TableRow key={name} data-token={name}>
                <th scope="row"><code>--{name}</code></th>
                <TableCell>
                  <div className="token-color-value">
                    <span className="token-swatch-frame" aria-hidden="true">
                      <span className="token-swatch" data-mode={mode} style={{ backgroundColor: `var(--${name})` }} />
                    </span>
                    <code>{palette[name]}</code>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        );
      })}
    </Table>
  );
}

function ColorReference() {
  const t = useText();
  const overrides = useContext(ThemeOverridesContext);
  const palette = (mode: ColorMode) => ({ ...defaultPalettes[mode], ...overrides[mode] });
  const swatchPalettes = colorModes.map((mode) => {
    const vars = Object.entries(palette(mode)).map(([name, value]) => `--${name}:${value}`).join(";");
    return `.token-swatch[data-mode="${mode}"]{${vars}}`;
  }).join("\n");
  return (
    <section className="token-section">
      <style>{swatchPalettes}</style>
      <p className="text-sm text-muted-foreground">{t("色块和变量值会随主题设置更新。", "Swatches and token values update with your theme.")}</p>
      <Tabs defaultValue="light">
        <TabsList aria-label={t("配色模式", "Palette mode")}>
          <TabsTrigger value="light">{t("浅色", "Light")}</TabsTrigger>
          <TabsTrigger value="dark">{t("深色", "Dark")}</TabsTrigger>
        </TabsList>
        {colorModes.map((mode) => <TabsContent key={mode} value={mode}><ColorTable mode={mode} palette={palette(mode)} /></TabsContent>)}
      </Tabs>
    </section>
  );
}

function SizeReference() {
  const t = useText();
  const increment = getComputedStyle(document.documentElement).getPropertyValue("--spacing").trim();
  const radii = [
    { token: "radius", label: t("基础圆角", "Base radius"), radius: "var(--radius)" },
    { token: "dolingo-button-radius", label: t("按钮圆角", "Button radius"), radius: "var(--dolingo-button-radius)" },
  ] as const;

  return (
    <div className="token-section">
      <section className="token-section" aria-labelledby="token-radius">
        <h2 id="token-radius">{t("圆角", "Radius")}</h2>
        <dl className="token-radius-list">
          {radii.map(({ token, label, radius }) => (
            <div className="token-sample" key={token}>
              <dt>{label}<code>--{token}</code></dt>
              <dd>
                <span className="token-radius-sample" style={{ borderRadius: radius }} aria-hidden="true" />
                <code>{defaultPalettes.light[token]}</code>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="token-section" aria-labelledby="token-spacing">
        <h2 id="token-spacing">{t("间距", "Spacing")}</h2>
        <p className="text-sm text-muted-foreground">{t("基础单位", "Base unit")} <code>--spacing</code> <code>{increment}</code></p>
        <dl className="token-spacing-list">
          {[1, 2, 3, 4, 6, 8, 12, 16].map((step) => (
            <div key={step} className="token-spacing-row">
              <dt><code>×{step}</code></dt>
              <dd><span className="token-spacing-bar" style={{ width: `calc(var(--spacing) * ${step})` }} aria-hidden="true" />{increment.endsWith("rem") && <code>{+(parseFloat(increment) * step).toFixed(3)}rem</code>}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

function TypeReference() {
  const t = useText();
  const css = getComputedStyle(document.documentElement);
  return (
    <dl className="token-type-list">
      <div className="token-sample">
        <dt>{t("中英文字体栈", "Latin and Chinese body stack")}<code>--dolingo-font-sans</code></dt>
        <dd><p className="text-lg">{t("用真实组件构建界面。", "Build with real components.")}</p><code className="token-type-stack">{css.getPropertyValue("--dolingo-font-sans").trim()}</code></dd>
      </div>
      <div className="token-sample">
        <dt>{t("中文标题与重字重", "Chinese display and heavy weights")}<code>--dolingo-font-heavy</code></dt>
        <dd><p className="dolingo-display text-2xl font-black">{t("组件清单", "Component catalog")}</p><code className="token-type-stack">{css.getPropertyValue("--dolingo-font-heavy").trim()}</code></dd>
      </div>
      <div className="token-sample">
        <dt>{t("等宽字体", "Monospace")}<code>--font-mono</code></dt>
        <dd><p><code className="text-sm">pnpm dlx shadcn@latest</code></p><code className="token-type-stack">{css.getPropertyValue("--font-mono").trim()}</code></dd>
      </div>
    </dl>
  );
}

export function TokenReference() {
  const t = useText();
  return (
    <article className="token-reference">
      <header className="docs-intro">
        <h1 tabIndex={-1}>{t("设计 Token", "Design tokens")}</h1>
        <p>{t("查看 Dolingo UI 的全局配色、圆角、间距和字体。", "Explore Dolingo UI’s colors, radius, spacing, and typography.")}</p>
      </header>
      <Tabs defaultValue="color">
        <TabsList variant="line" aria-label={t("变量分类", "Token categories")} className="token-category-tabs">
          <TabsTrigger value="color">{t("颜色", "Colors")}</TabsTrigger>
          <TabsTrigger value="size">{t("尺寸", "Dimensions")}</TabsTrigger>
          <TabsTrigger value="type">{t("字体", "Typography")}</TabsTrigger>
        </TabsList>
        <TabsContent value="color"><ColorReference /></TabsContent>
        <TabsContent value="size"><SizeReference /></TabsContent>
        <TabsContent value="type"><TypeReference /></TabsContent>
      </Tabs>
    </article>
  );
}
