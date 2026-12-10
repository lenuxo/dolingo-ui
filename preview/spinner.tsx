import { useEffect, useState } from "react";
import { FolderOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const files = ["ideas.md", "notes.md", "checklist.md"];

function SearchFiles() {
  const t = useText();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ query: "", files: [] as string[] });
  const search = query.trim().toLowerCase();
  const searching = search !== "" && search !== results.query;

  useEffect(() => {
    if (!search) return;
    const timer = window.setTimeout(() => {
      setResults({ query: search, files: files.filter((file) => file.includes(search)) });
    }, 850);
    return () => window.clearTimeout(timer);
  }, [search]);

  return (
    <div className="grid gap-3">
      <InputGroup>
        <InputGroupInput
          aria-label={t("搜索文件", "Search files")}
          placeholder={t("试试搜索 notes", "Try searching for notes")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputGroupAddon align="inline-end">
          {searching && <Spinner aria-label={t("正在搜索", "Searching")} className="text-muted-foreground" />}
        </InputGroupAddon>
      </InputGroup>
      <div aria-busy={searching} aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {search && !searching && (results.files.length > 0 ? results.files.join(" · ") : t("未找到文件。", "No files found."))}
      </div>
    </div>
  );
}

export function DemoSpinner() {
  const t = useText();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [checking, setChecking] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!saving) return;
    const timer = window.setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [saving]);

  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => {
      setChecking(false);
      setChecked(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [checking]);

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}>
        <div className="flex min-h-10 flex-wrap items-center gap-5 text-muted-foreground">
          <Spinner />
          <Spinner className="size-6 text-primary" />
        </div>
      </ControlExample>
      <ControlExample title={t("在按钮中", "In Buttons")}>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" disabled={saving} aria-busy={saving} onClick={() => { setSaved(false); setSaving(true); }}>
            {saving && <Spinner data-icon="inline-start" aria-hidden="true" />}
            {saving ? t("正在保存…", "Saving…") : t("保存更改", "Save changes")}
          </Button>
          <Button variant="outline" size="sm" disabled>
            <Spinner data-icon="inline-start" aria-hidden="true" />{t("正在提交…", "Submitting…")}
          </Button>
        </div>
        <span role="status" className="text-sm text-muted-foreground empty:hidden">{saved && t("更改已保存", "Changes saved")}</span>
      </ControlExample>
      <ControlExample title={t("在徽标中", "In Badges")}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge><Spinner className="size-3" data-icon="inline-start" aria-hidden="true" />{t("同步中", "Syncing")}</Badge>
          <Badge variant="secondary"><Spinner className="size-3" data-icon="inline-start" aria-hidden="true" />{t("排队中", "Queued")}</Badge>
          <Badge variant="destructive"><Spinner className="size-3" data-icon="inline-start" aria-hidden="true" />{t("重试中", "Retrying")}</Badge>
          <Badge variant="outline"><Spinner className="size-3" data-icon="inline-start" aria-hidden="true" />{t("检查中", "Checking")}</Badge>
        </div>
      </ControlExample>
      <ControlExample title={t("在输入组中", "In Input Group")}><SearchFiles /></ControlExample>
      <div className="sm:col-span-2">
        <ControlExample title={t("在空状态中", "In Empty State")}>
          <Empty className="border-2" aria-busy={checking}>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                {checking ? <Spinner className="size-6" aria-hidden="true" /> : <FolderOpen aria-hidden="true" />}
              </EmptyMedia>
              <EmptyTitle>{checking ? t("正在检查文件…", "Checking for files…") : t("暂无文件", "No files yet")}</EmptyTitle>
              <EmptyDescription>{t("此工作区还没有共享文件。", "There are no shared files in this workspace.")}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" size="sm" disabled={checking} onClick={() => { setChecked(false); setChecking(true); }}>
                {t("刷新文件列表", "Refresh files")}
              </Button>
              <span role="status" className="text-sm text-muted-foreground empty:hidden">{checked && t("检查完成，未发现新文件。", "Checked. No new files found.")}</span>
            </EmptyContent>
          </Empty>
        </ControlExample>
      </div>
    </div>
  );
}
