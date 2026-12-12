import { SiteMascot } from "./site-mascot";
import { LinkButton } from "./link-button";
import type { ReactNode } from "react";
import { ArrowRight, BookOpen, ChevronDown, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { CommandSnippet } from "./command-snippet";
import { guideHref } from "./routes";
import { guideSections } from "./ai-docs";
import { reference } from "./docs-data";
import { CopyForAI } from "./copy-for-ai";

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
  const sections = guideSections(reference, useDolingoLocale());

  return (
    <div className="site-bound docs-page guide-page">
      <header className="docs-intro">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1>{t("接入指南", "Installation guide")}</h1>
          <CopyForAI scope="guide" />
        </div>
        <p>{t("把 Dolingo UI 接入你的 React 项目，从第一个按钮开始。", "Add Dolingo UI to your React project, starting with a button.")}</p>
      </header>
      <div className="docs-grid guide-grid">
        <aside className="catalog-aside guide-aside">
          <nav className="site-sidenav" aria-label={t("指南目录", "Guide contents")}>
            <p className="site-sidenav-heading"><BookOpen aria-hidden="true" />{t("本页内容", "On this page")}</p>
            <ul>{sections.map(({ id, title: label }) => <li key={id}><a href={guideHref(id)} aria-current={section === id ? "location" : undefined}>{label}</a></li>)}</ul>
          </nav>
        </aside>
        <article className="guide-content">
          {sections.map(section => (
            <GuideSection key={section.id} id={section.id} title={section.title}>
              {section.blocks.map((block, index) => {
                switch (block.type) {
                  case "text": return <p key={index}>{block.text}</p>;
                  case "code": return <CodeBlock key={index} title={block.title} language={block.language} code={block.code} copy wrap />;
                  case "command": {
                    const snippet = <CommandSnippet key={index} command={block.command} label={block.label} />;
                    return block.disclosure ? <GuideDisclosure key={index} title={block.disclosure}>{snippet}</GuideDisclosure> : snippet;
                  }
                  case "managers": return (
                    <Tabs key={index} defaultValue="pnpm">
                      <TabsList aria-label={t("包管理器", "Package manager")}>
                        {block.commands.map(({ name }) => <TabsTrigger value={name} key={name} className="normal-case tracking-normal">{name}</TabsTrigger>)}
                      </TabsList>
                      {block.commands.map(({ name, command }) => (
                        <TabsContent key={name} value={name} className="pt-2">
                          <CommandSnippet command={command} label={t(` ${name} 安装命令`, `${name} install command`)} />
                        </TabsContent>
                      ))}
                    </Tabs>
                  );
                  case "link": return section.id === "usage" ? (
                    <div key={index} className="flex items-center gap-3 justify-self-start">
                      <LinkButton variant="ghost" href={block.href} className="gap-2 px-0 text-[color:var(--dolingo-link-blue)] normal-case tracking-normal">{block.label} <ArrowRight aria-hidden="true" /></LinkButton>
                      <SiteMascot scene="guide" />
                    </div>
                  ) : <p key={index}><a className="site-text-link" href={block.href}>{block.label}</a></p>;
                  case "warning": return (
                    <Alert key={index}>
                      <Info aria-hidden="true" />
                      <AlertTitle>{block.title}</AlertTitle>
                      <AlertDescription>{block.text}</AlertDescription>
                    </Alert>
                  );
                }
              })}
            </GuideSection>
          ))}
        </article>
      </div>
    </div>
  );
}
