import { SiteMascot } from "./site-mascot";
import { LinkButton } from "./link-button";
import { lazy, Suspense, useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, LayoutGrid, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { categories, components, type CatalogComponent } from "./catalog-data";
import { reference } from "./docs-data";
import { componentNotes } from "./ai-docs";
import { CodeBlock } from "@/components/ui/code-block";
import { CopyForAI } from "./copy-for-ai";
import { CommandSnippet } from "./command-snippet";
import { catalogHref, categoryHref, componentHref, guideHref, tokensHref } from "./routes";
import { catalogLabel, installCommand, repository, version } from "./site-data";
import { TokenReference } from "./tokens";

const previews = Object.fromEntries(components.map((component) => [component.id, lazy(async () => {
  const { default: demos } = await component.category.load();
  const Demo = demos[component.id];
  return { default: function LivePreview() { return <Demo />; } };
})]));

function searchComponents(query: string) {
  const terms = query.trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
  return components.filter((entry) => {
    const text = `${entry.id} ${entry.title} ${entry.chinese} ${entry.category.label.join(" ")}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}

function ComponentSearch({ query, onChange }: { query: string; onChange: (query: string) => void }) {
  const t = useText();
  const label = t("搜索组件", "Search components");
  return (
    <InputGroup className="catalog-search">
      <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
      <InputGroupInput type="search" aria-label={label} placeholder={label} value={query} onChange={(event) => onChange(event.target.value)} />
      {query && <InputGroupAddon align="inline-end"><InputGroupButton size="icon-xs" aria-label={t("清空搜索", "Clear search")} onClick={() => onChange("")}><X aria-hidden="true" /></InputGroupButton></InputGroupAddon>}
    </InputGroup>
  );
}

function NoResults() {
  const t = useText();
  return (
    <Empty className="min-h-45 border border-dashed bg-muted/35">
      <EmptyHeader>
        <EmptyMedia><SiteMascot scene="search" /></EmptyMedia>
        <EmptyTitle>{t("没有匹配的组件", "No matching components")}</EmptyTitle>
        <EmptyDescription>{t("试试组件名称、分类或英文 ID。", "Try a component name, category, or registry ID.")}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

function ComponentDirectory({ current, activeCategory, showTokens, visible, query, setQuery }: {
  current?: CatalogComponent;
  activeCategory?: string;
  showTokens: boolean;
  visible: CatalogComponent[];
  query: string;
  setQuery: (query: string) => void;
}) {
  const t = useText();
  const id = useId();
  const list = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(() => new Set([activeCategory ?? categories[0].id]));
  const filtered = Boolean(query.trim());

  useEffect(() => {
    if (activeCategory) {
      setExpanded((open) => open.has(activeCategory) ? open : new Set([...open, activeCategory]));
    }
  }, [activeCategory, current?.id]);

  useEffect(() => {
    const menu = list.current;
    const link = menu?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!menu?.clientHeight || !link) return;

    const viewport = menu.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    if (target.top < viewport.top) menu.scrollTop += target.top - viewport.top;
    else if (target.bottom > viewport.bottom) menu.scrollTop += target.bottom - viewport.bottom;
  }, [current?.id, expanded, mobileOpen, showTokens]);

  function toggleCategory(category: string, open: boolean) {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (open) next.add(category);
      else next.delete(category);
      return next;
    });
  }

  function closeMobile() {
    setMobileOpen(false);
  }

  return (
    <aside className="catalog-aside component-directory">
      <Button type="button" size="sm" variant="outline" className="directory-toggle" aria-controls={id}
        aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
        <LayoutGrid aria-hidden="true" />{t("目录导航", "Browse sections")}<ChevronDown aria-hidden="true" />
      </Button>
      <div id={id} className="directory-content" data-open={mobileOpen}>
        <ComponentSearch query={query} onChange={setQuery} />
        <nav className="site-sidenav directory-overview" aria-label={t("总览入口", "Overview link")}>
          <ul>
            <li><a href={catalogHref} aria-current={!current && !showTokens ? "page" : undefined} onClick={closeMobile}><LayoutGrid aria-hidden="true" />{t("总览", "Overview")}</a></li>
          </ul>
        </nav>
        <nav ref={list} aria-label={t(...catalogLabel)} className="site-sidenav component-sidenav">
          <a href={tokensHref} className="directory-group-title" aria-current={showTokens ? "page" : undefined} onClick={closeMobile}>
            {t("设计 Token", "Design tokens")}<ChevronRight aria-hidden="true" />
          </a>
          {!visible.length && <p role="status" className="px-2 py-3 text-sm text-muted-foreground">{t("没有匹配的组件。", "No matching components.")}</p>}
          {categories.map((group) => {
            const entries = visible.filter((component) => component.category === group);
            if (!entries.length) return null;

            const links = (
              <ul className="directory-group-links">
                {entries.map((entry) => (
                  <li key={entry.id}>
                    <a href={componentHref(entry.id)} aria-current={entry.id === current?.id ? "page" : undefined}
                      title={entry.title} onClick={closeMobile}>{t(entry.chinese, entry.title)}</a>
                  </li>
                ))}
              </ul>
            );
            if (filtered) return (
              <div key={group.id}>
                <h2 className="directory-group-title">{t(...group.label)}</h2>
                {links}
              </div>
            );
            return (
              <Collapsible key={group.id} open={expanded.has(group.id)} onOpenChange={(open) => toggleCategory(group.id, open)}>
                <CollapsibleTrigger className="directory-group-title">
                  {t(...group.label)}<ChevronDown aria-hidden="true" />
                </CollapsibleTrigger>
                <CollapsibleContent className="transition-none">{links}</CollapsibleContent>
              </Collapsible>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

function Catalog({ visible, filtered }: { visible: CatalogComponent[]; filtered: boolean }) {
  const t = useText();
  const locale = useDolingoLocale();

  return (
    <article className="catalog-index">
      <header className="docs-intro">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 tabIndex={-1}>{t(...catalogLabel)}</h1>
          <CopyForAI scope="catalog" />
        </div>
        <p>{t("查看全局设计 Token，或按分类查找组件、试用交互并复制安装命令。", "Explore the global design tokens, or browse components to try their interactions and copy install commands.")}</p>
        {filtered && <p role="status" className="catalog-result-count">{t(`${visible.length} 个结果`, `${visible.length} ${visible.length === 1 ? "result" : "results"}`)}</p>}
      </header>
      {!filtered && (
        <a className="catalog-item" href={tokensHref}>
          <span><strong>{t("设计 Token", "Design tokens")}</strong><small>{t("配色、圆角、间距和字体", "Colors, radius, spacing, and typography")}</small></span>
          <ChevronRight aria-hidden="true" />
        </a>
      )}
      {!visible.length && <NoResults />}
      {categories.map((group) => {
        const entries = visible.filter((entry) => entry.category === group);
        if (!entries.length) return null;
        return (
          <section key={group.id} id={`category-${group.id}`} aria-labelledby={`${group.id}-title`} className="catalog-group">
            <div className="catalog-group-title">
              <div><h2 id={`${group.id}-title`}>{t(...group.label)}</h2><p>{t(...group.description)}</p></div>
              <Badge variant="secondary" className="tabular-nums">{entries.length}</Badge>
            </div>
            <div className="catalog-links">
              {entries.map((item) => (
                <a key={item.id} className="catalog-item" href={componentHref(item.id)}>
                  <span><strong>{item.title}</strong>{locale === "zh-CN" && <small>{item.chinese}</small>}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        );
      })}
    </article>
  );
}

export default function CatalogWorkspace({ item, showTokens, section }: { item?: CatalogComponent; showTokens: boolean; section?: string }) {
  const [query, setQuery] = useState("");
  const activeCategory = item?.category.id ?? categories.find((group) => section === `category-${group.id}`)?.id;
  const visible = searchComponents(query);

  useEffect(() => {
    if (section?.startsWith("category-")) setQuery("");
  }, [section]);

  return (
    <div className="site-bound docs-page docs-grid component-workspace">
      <ComponentDirectory current={item} activeCategory={activeCategory} showTokens={showTokens} visible={visible} query={query} setQuery={setQuery} />
      <div className="workspace-content">
        {item ? <ComponentPage key={item.id} item={item} /> : showTokens ? <TokenReference /> : <Catalog visible={visible} filtered={Boolean(query.trim())} />}
      </div>
    </div>
  );
}

const centeredDemos = new Set(["alert-dialog", "aspect-ratio", "avatar", "breadcrumb", "carousel", "chart", "combobox", "context-menu", "dropdown-menu", "kbd", "menubar", "resizable", "sidebar"]);

function ComponentPage({ item }: { item: CatalogComponent }) {
  const t = useText();
  const locale = useDolingoLocale();
  const Preview = previews[item.id];
  const doc = reference[item.id];
  const notes = componentNotes(item.id, locale);
  const index = components.indexOf(item);
  const previous = components[index - 1];
  const next = components[index + 1];

  return (
    <article>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href={catalogHref}>{t(...catalogLabel)}</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href={categoryHref(item.category.id)}>{t(...item.category.label)}</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{item.title}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="docs-intro component-intro">
        <div><h1 tabIndex={-1}>{item.title}</h1>{locale === "zh-CN" && <p>{item.chinese}</p>}</div>
        <div className="flex flex-wrap items-center gap-4">
          <a className="site-text-link flex items-center gap-1.5 text-sm font-bold" href={`${repository}/blob/main/${doc.path}`}>{t("查看源码", "View source")} <ArrowUpRight className="size-4" aria-hidden="true" /></a>
          <CopyForAI key={item.id} scope="component" item={item} />
        </div>
      </header>
      <section aria-labelledby="component-install" className="component-install">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="component-install">{t("安装", "Installation")}</h2>
          <a className="site-text-link text-sm" href={guideHref("registry")}>{t("配置 @dolingo registry", "Configure the @dolingo registry")}</a>
        </div>
        {doc.previewSource ? (
          <p className="text-sm text-muted-foreground">{t(`${version} 暂未包含此组件。复制给 AI 的文档已包含完整源码。`, `This component is unavailable in ${version}. The AI document includes its full source.`)}</p>
        ) : <CommandSnippet command={installCommand(item.id)} label={t(` ${item.id} 安装命令`, `${item.id} install command`)} />}
        <Collapsible className="guide-disclosure p-1.5">
          <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="w-full justify-between normal-case tracking-normal" />}>
            {t("查看用法和依赖", "Usage and dependencies")} <ChevronDown aria-hidden="true" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="grid min-w-0 gap-3 p-2 text-sm">
              {notes && <p>{notes}</p>}
              <CodeBlock title={item.id + "-example.tsx"} code={doc.example} language="tsx" copy wrap />
              <p className="break-words">{t("导出", "Exports")} · {doc.exports.join(", ")}</p>
              {!!doc.dependencies.length && <p className="break-words">{t("直接依赖", "Direct dependencies")} · {doc.dependencies.join(", ")}</p>}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </section>
      <Card className="component-panel" size="sm">
        <CardHeader className="component-panel-header"><CardTitle className="text-lg font-extrabold">{t("交互预览", "Interactive preview")}</CardTitle></CardHeader>
        <CardContent className={centeredDemos.has(item.id) ? "component-stage centered-demo" : "component-stage"}>
          <Suspense key={item.id} fallback={<div role="status" aria-label={t("正在加载预览", "Loading preview")} className="grid gap-4 py-5"><Skeleton className="h-5 w-2/5" /><Skeleton className="h-16 w-full" /></div>}>
            <Preview key={locale} />
          </Suspense>
        </CardContent>
      </Card>
      <nav className="component-neighbors" aria-label={t("相邻组件", "Adjacent components")}>
        {previous && <LinkButton variant="ghost" href={componentHref(previous.id)} className="justify-start normal-case tracking-normal"><ArrowLeft data-icon="inline-start" aria-hidden="true" />{previous.title}</LinkButton>}
        {next && <LinkButton variant="ghost" href={componentHref(next.id)} className="ms-auto justify-end normal-case tracking-normal">{next.title}<ArrowRight data-icon="inline-end" aria-hidden="true" /></LinkButton>}
      </nav>
    </article>
  );
}
