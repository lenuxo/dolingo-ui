import { useId, useRef, useState } from "react";
import { FileQuestion, FolderOpen, PencilLine, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

function ProjectsEmpty({ withIcon = false }: { withIcon?: boolean }) {
  const t = useText();
  const [project, setProject] = useState("");
  return project ? (
    <div className="grid w-full min-w-0 gap-3 rounded-[10px] border border-border p-6">
      <p role="status" className="text-sm font-semibold">{project}</p>
      <Button variant="outline" size="sm" className="justify-self-start" onClick={() => setProject("")}>
        {t("重置示例", "Reset example")}
      </Button>
    </div>
  ) : (
    <Empty>
      <EmptyHeader>
        {withIcon && <EmptyMedia variant="icon"><FolderOpen aria-hidden="true" /></EmptyMedia>}
        <EmptyTitle role="heading" aria-level={5}>{t("暂无项目", "No projects yet")}</EmptyTitle>
        <EmptyDescription>
          {t("创建一个空白项目，或导入示例项目开始。", "Start with a blank project or import the sample project.")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-3">
          <Button size="sm" onClick={() => setProject(t("已创建空白项目。", "Blank project created."))}>
            {t("创建项目", "Create project")}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setProject(t("已导入示例项目。", "Sample project imported."))}>
            {t("导入项目", "Import project")}
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}

function SearchEmpty({ surface }: { surface: "muted" | "border" | "soft" }) {
  const t = useText();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [term, setTerm] = useState("");
  const pages = [t("工作区指南", "Workspace guide"), t("导入说明", "Import guide"), t("账号设置", "Account settings")];
  const results = term ? pages.filter((page) => page.toLowerCase().includes(term.toLowerCase())) : [];
  const variants = { muted:"bg-muted", border:"border", soft:"bg-muted/50" };

  return (
    <Empty
      className={variants[surface] + " focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "/" && !(event.target instanceof HTMLInputElement)) {
          event.preventDefault();
          input.current?.focus();
        }
      }}
    >
      <EmptyHeader>
        {surface === "border" && <EmptyMedia variant="icon"><FileQuestion aria-hidden="true" /></EmptyMedia>}
        <EmptyTitle role="heading" aria-level={5}>
          {results.length > 0
            ? t("搜索结果", "Search results")
            : surface === "muted" || term
              ? t("没有匹配结果", "No matching results")
              : t("找不到该页面", "Page not found")}
        </EmptyTitle>
        <EmptyDescription>
          {results.length > 0
            ? t(`找到 ${results.length} 个匹配页面。`, `Found ${results.length} matching pages.`)
            : t("试试搜索工作区、导入或账号。", "Try workspace, import, or account.")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <form className="grid w-full min-w-0 gap-3" onSubmit={(event) => {
          event.preventDefault();
          setTerm(query.trim());
        }}>
          <InputGroup>
            <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
            <InputGroupInput
              ref={input}
              type="search"
              aria-label={t("搜索页面", "Search pages")}
              aria-keyshortcuts="/"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("搜索页面…", "Search pages…")}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label={t("聚焦搜索框", "Focus search")} onClick={() => input.current?.focus()}>
                <Kbd>/</Kbd>
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <Button size="sm" variant="outline" type="submit" className="justify-self-center">{t("搜索", "Search")}</Button>
        </form>
        {results.length > 0 && (
          <ul aria-label={t("匹配页面", "Matching pages")} className="grid w-full gap-1 text-start font-semibold">
            {results.map((page) => <li key={page} className="rounded-lg bg-card px-3 py-2">{page}</li>)}
          </ul>
        )}
      </EmptyContent>
    </Empty>
  );
}

function NotesEmpty() {
  const t = useText();
  const id = useId();
  const [draft, setDraft] = useState(false);
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon"><PencilLine aria-hidden="true" /></EmptyMedia>
        <EmptyTitle role="heading" aria-level={5}>{draft ? t("未命名笔记", "Untitled note") : t("暂无笔记", "No notes yet")}</EmptyTitle>
        <EmptyDescription>
          {draft
            ? t("草稿已创建，可以开始编辑。", "Your draft is ready to edit.")
            : t("记录想法，下次回来时继续。", "Capture an idea and return to it later.")}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        {draft ? (
          <>
            <div className="grid w-full min-w-0 gap-2 text-start">
              <Label htmlFor={id}>{t("笔记内容", "Note content")}</Label>
              <Textarea id={id} />
            </div>
            <Button size="sm" variant="outline" onClick={() => setDraft(false)}>{t("重置示例", "Reset example")}</Button>
          </>
        ) : (
          <Button size="sm" onClick={() => setDraft(true)}><Plus aria-hidden="true" data-icon="inline-start" />{t("新建笔记", "New note")}</Button>
        )}
      </EmptyContent>
    </Empty>
  );
}

export function DemoEmpty() {
  const t = useText();
  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ControlExample title={t("基础", "Basic")}><ProjectsEmpty /></ControlExample>
      <ControlExample title={t("柔和底色", "Muted background")}><SearchEmpty surface="muted" /></ControlExample>
      <ControlExample title={t("虚线边框", "Dashed border")}><SearchEmpty surface="border" /></ControlExample>
      <ControlExample title={t("带图标", "With icon")}><NotesEmpty /></ControlExample>
      <ControlExample title={t("浅柔和底色", "Subtle background")}><SearchEmpty surface="soft" /></ControlExample>
      <ControlExample title={t("放在卡片中", "In a card")}>
        <Card size="sm"><CardContent className="px-0"><ProjectsEmpty withIcon /></CardContent></Card>
      </ControlExample>
    </div>
  );
}
