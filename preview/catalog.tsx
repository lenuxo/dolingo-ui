import { LinkButton } from "./link-button";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, LayoutGrid, Search, X } from "lucide-react";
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
import { CommandSnippet } from "./command-snippet";
import { catalogHref, categoryHref, componentHref, guideHref } from "./routes";
import { installCommand, repository } from "./site-data";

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
  return <Empty className="min-h-45 border border-dashed bg-muted/35"><EmptyHeader><EmptyMedia variant="icon"><Search aria-hidden="true" /></EmptyMedia><EmptyTitle>{t("没有匹配的组件", "No matching components")}</EmptyTitle><EmptyDescription>{t("试试组件名称、分类或英文 ID。", "Try a component name, category, or registry ID.")}</EmptyDescription></EmptyHeader></Empty>;
}

function CategoryDirectory({ selected, onSelect }: { selected?: string; onSelect?: () => void }) {
  const t = useText();
  return (
    <nav aria-label={t("组件分类", "Component categories")} className="site-sidenav">
      <p className="site-sidenav-heading"><LayoutGrid aria-hidden="true" />{t("目录", "Directory")}</p>
      <ul>
        {categories.map((group) => <li key={group.id}><a href={categoryHref(group.id)} onClick={onSelect} aria-current={selected === group.id ? "location" : undefined}>{t(...group.label)}<span>{group.entries.length}</span></a></li>)}
      </ul>
      <LinkButton variant="ghost" size="xs" href={guideHref()} className="mt-4 w-full justify-start gap-2 rounded-xl px-2 normal-case tracking-normal"><BookOpen aria-hidden="true" />{t("接入指南", "Installation guide")}</LinkButton>
    </nav>
  );
}

function ComponentLinks({ current, filter, onSelect }: { current: string; filter: string; onSelect?: () => void }) {
  const t = useText();
  const matches = searchComponents(filter);
  return (
    <nav aria-label={t("所有组件", "All components")} className="site-sidenav component-sidenav">
      {matches.length === 0 && <p role="status" className="px-2 py-3 text-sm text-muted-foreground">{t("没有匹配的组件。", "No matching components.")}</p>}
      {categories.map((group) => {
        const entries = matches.filter((component) => component.category.id === group.id);
        if (!entries.length) return null;
        return (
          <div key={group.id}>
            <p className="site-sidenav-heading">{t(...group.label)}</p>
            <ul>
              {entries.map((entry) => <li key={entry.id}><a href={componentHref(entry.id)} aria-current={entry.id === current ? "page" : undefined} onClick={onSelect}>{t(entry.chinese, entry.title)}</a></li>)}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

function ComponentDirectory({ current }: { current: CatalogComponent }) {
  const t = useText();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const sidebar = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = sidebar.current?.querySelector<HTMLElement>(".component-sidenav");
    const active = list?.querySelector<HTMLElement>('a[aria-current="page"]');
    if (!list || !active || !list.clientHeight) return;
    const viewport = list.getBoundingClientRect();
    const link = active.getBoundingClientRect();
    if (link.top < viewport.top || link.bottom > viewport.bottom) {
      list.scrollTop += link.top - viewport.top - 48;
    }
  }, [current.id]);

  return (
    <>
      <aside ref={sidebar} className="catalog-aside component-directory desktop-only">
        <ComponentSearch query={query} onChange={setQuery} />
        <ComponentLinks current={current.id} filter={query} />
      </aside>
      <Collapsible open={open} onOpenChange={setOpen} className="mobile-only mobile-component-nav">
        <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="justify-start normal-case tracking-normal" />}>{t("浏览其他组件", "Browse other components")}</CollapsibleTrigger>
        <CollapsibleContent>
          <div className="grid gap-3 p-3">
            <ComponentSearch query={query} onChange={setQuery} />
            <ComponentLinks current={current.id} filter={query} onSelect={() => setOpen(false)} />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
}

export function Catalog({ section }: { section?: string }) {
  const t = useText();
  const locale = useDolingoLocale();
  const [query, setQuery] = useState("");
  const visible = searchComponents(query);
  const filtered = Boolean(query.trim());

  return (
    <div className="site-bound docs-page">
      <header className="docs-intro">
        <h1>{t("组件清单", "Components")}</h1>
        <p>{t("按分类查找组件，打开页面即可试用交互、查看变体并复制安装命令。", "Find a component by category, then open it to try the interactions, review variants, and copy the install command.")}</p>
        <div className="catalog-tools">
          <ComponentSearch query={query} onChange={setQuery} />
          <span role="status" className="text-sm font-semibold text-muted-foreground">
            {filtered ? t(`${visible.length} 个结果`, `${visible.length} ${visible.length === 1 ? "result" : "results"}`) : t(`${components.length} 个组件`, `${components.length} components`)}
          </span>
        </div>
      </header>
      <div className="docs-grid">
        <aside className="catalog-aside catalog-category-aside desktop-only">
          <CategoryDirectory selected={section?.replace("category-", "")} onSelect={() => setQuery("")} />
        </aside>
        <div className="catalog-index">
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
        </div>
      </div>
    </div>
  );
}

const centeredDemos = new Set(["alert-dialog", "aspect-ratio", "avatar", "breadcrumb", "carousel", "chart", "combobox", "context-menu", "dropdown-menu", "kbd", "menubar", "resizable", "sidebar"]);

export function ComponentPage({ item }: { item: CatalogComponent }) {
  const t = useText();
  const locale = useDolingoLocale();
  const Preview = previews[item.id];
  const index = components.indexOf(item);
  const previous = components[index - 1];
  const next = components[index + 1];

  return (
    <div className="site-bound docs-page docs-grid component-page">
      <ComponentDirectory current={item} />
      <article className="min-w-0">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href={catalogHref}>{t("组件", "Components")}</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href={categoryHref(item.category.id)}>{t(...item.category.label)}</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{item.title}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <header className="docs-intro component-intro">
          <div><h1>{item.title}</h1>{locale === "zh-CN" && <p>{item.chinese}</p>}</div>
          <a className="site-text-link flex items-center gap-1.5 text-sm font-bold" href={`${repository}/blob/main/src/components/ui/${item.id}.tsx`}>{t("查看源码", "View source")} <ArrowUpRight className="size-4" aria-hidden="true" /></a>
        </header>
        <section aria-labelledby="component-install" className="component-install">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="component-install">{t("安装", "Installation")}</h2>
            <a className="site-text-link text-sm" href={guideHref("registry")}>{t("配置 @dolingo registry", "Configure the @dolingo registry")}</a>
          </div>
          <CommandSnippet command={installCommand(item.id)} label={t(` ${item.id} 安装命令`, `${item.id} install command`)} />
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
    </div>
  );
}
