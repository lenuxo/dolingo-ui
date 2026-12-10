import { useId, useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet, SheetBody, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const directions = [
  ["top", "顶部", "Top"],
  ["right", "右侧", "Right"],
  ["bottom", "底部", "Bottom"],
  ["left", "左侧", "Left"],
] as const;

function WorkspaceSheet() {
  const t = useText();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [workspace, setWorkspace] = useState({ name: "Studio", slug: "studio" });

  return (
    <div className="grid justify-items-start gap-3">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="outline" size="sm" />}>{t("编辑工作区", "Edit workspace")}</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{t("工作区设置", "Workspace settings")}</SheetTitle>
            <SheetDescription>{t("更新团队看到的名称和工作区链接。", "Update the name and link your team sees.")}</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <form id={id} className="grid gap-4" onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              setWorkspace({ name: String(data.get("name")).trim(), slug: String(data.get("slug")).trim() });
              setSaved(true);
              setOpen(false);
            }}>
              <Field className="gap-2">
                <FieldLabel htmlFor={id + "-name"}>{t("显示名称", "Display name")}</FieldLabel>
                <Input id={id + "-name"} name="name" defaultValue={workspace.name} required maxLength={60} pattern=".*[^\s].*" />
              </Field>
              <Field className="gap-2">
                <FieldLabel htmlFor={id + "-slug"}>{t("链接标识", "URL slug")}</FieldLabel>
                <Input id={id + "-slug"} name="slug" defaultValue={workspace.slug} required maxLength={24} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" aria-describedby={id + "-hint"} />
                <FieldDescription id={id + "-hint"}>{t("使用小写字母、数字和连字符。", "Use lowercase letters, numbers, and hyphens.")}</FieldDescription>
              </Field>
            </form>
          </SheetBody>
          <SheetFooter>
            <Button type="submit" form={id}>{t("保存更改", "Save changes")}</Button>
            <SheetClose render={<Button variant="outline" />}>{t("取消", "Cancel")}</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {saved && t(`已保存 ${workspace.name} · /${workspace.slug}`, `Saved ${workspace.name} · /${workspace.slug}`)}
      </p>
    </div>
  );
}

function ActivitySheet({ side, label }: { side: ComponentProps<typeof SheetContent>["side"]; label: string }) {
  const t = useText();
  const events = [
    t("已更新项目简报", "Project brief updated"),
    t("已归档评审笔记", "Review notes archived"),
    t("已上传素材清单", "Asset checklist uploaded"),
    t("已同步会议记录", "Meeting notes synced"),
    t("已发布版本说明", "Release notes published"),
    t("已更新团队权限", "Team permissions updated"),
    t("已导出进度报告", "Progress report exported"),
    t("已添加验收清单", "Acceptance checklist added"),
    t("已归档旧版草稿", "Previous draft archived"),
    t("已同步设计文件", "Design file synced"),
    t("已发布组件目录", "Component catalog published"),
    t("已保存初始配置", "Initial settings saved"),
  ];

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>{label}</SheetTrigger>
      <SheetContent side={side} className={side === "top" || side === "bottom" ? "max-h-[min(28rem,76dvh)]" : undefined}>
        <SheetHeader className="border-b border-border">
          <SheetTitle>{t("活动记录", "Activity log")}</SheetTitle>
          <SheetDescription>{t("查看工作区最近的变更。", "Review recent changes in the workspace.")}</SheetDescription>
        </SheetHeader>
        <SheetBody role="region" tabIndex={0} aria-label={t("最近变更", "Recent changes")} className="focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring">
          <ol className="divide-y">
            {events.map((event) => <li key={event} className="py-3 text-sm">{event}</li>)}
          </ol>
        </SheetBody>
        <SheetFooter className="border-t border-border">
          <SheetClose render={<Button variant="outline" size="sm" className="w-fit" />}>{t("完成", "Done")}</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function DemoSheet() {
  const t = useText();

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:grid-cols-2">
      <ControlExample title={t("带表单", "With Form")}><WorkspaceSheet /></ControlExample>
      <ControlExample title={t("隐藏右上角关闭按钮", "No Close Button")}>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>{t("查看发布摘要", "View release summary")}</SheetTrigger>
          <SheetContent showCloseButton={false}>
            <SheetHeader>
              <SheetTitle>{t("发布摘要", "Release summary")}</SheetTitle>
              <SheetDescription>{t("本次更新已同步到团队工作区。", "This update has synced to the team workspace.")}</SheetDescription>
            </SheetHeader>
            <SheetBody className="space-y-2">
              <p>{t("团队成员现在可以查看新版设计稿和变更记录。", "Team members can now view the updated design files and changelog.")}</p>
            </SheetBody>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>{t("完成", "Done")}</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </ControlExample>
      <div className="sm:col-span-2">
        <ControlExample title={t("滑入方向", "Sides")}>
          <div className="flex flex-wrap gap-x-2 gap-y-3">
            {directions.map(([side, zh, en]) => <ActivitySheet key={side} side={side} label={t(zh, en)} />)}
          </div>
        </ControlExample>
      </div>
    </div>
  );
}
