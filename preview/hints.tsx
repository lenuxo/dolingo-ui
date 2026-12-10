import { useState, type ReactNode } from "react";
import { Info, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const placements = [
  ["inline-start", "行首", "Inline start"],
  ["left", "左侧", "Left"],
  ["top", "上方", "Top"],
  ["bottom", "下方", "Bottom"],
  ["right", "右侧", "Right"],
  ["inline-end", "行尾", "Inline end"],
] as const;

type Placement = (typeof placements)[number][0];

function SidePreview({ side, label }: { side: Placement; label: string }) {
  const t = useText();
  const [open, setOpen] = useState(false);

  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger
        delay={220}
        render={<Button variant="outline" size="sm" />}
        onClick={() => setOpen(true)}
      >
        {label}
      </HoverCardTrigger>
      <HoverCardContent side={side}>
        <div className="grid gap-1.5">
          <p className="font-bold">{t("项目预览", "Project preview")}</p>
          <p className="text-muted-foreground">{t("周刊设计稿 · 3 位协作者", "Weekly design file · 3 collaborators")}</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export function DemoHoverCard() {
  const t = useText();

  return (
    <div className="grid w-full min-w-0 gap-6">
      <ControlExample title={t("六个方向", "Sides")}>
        <div className="flex flex-wrap gap-2">
          {placements.map(([side, zh, en]) => <SidePreview key={side} side={side} label={t(zh, en)} />)}
        </div>
      </ControlExample>
      <ControlExample title={t("在对话框内", "In Dialog")}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>
            {t("打开对话框", "Open dialog")}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("项目详情", "Project details")}</DialogTitle>
              <DialogDescription>{t("聚焦或悬停在按钮上可查看摘要。", "Focus or hover over the button to see a summary.")}</DialogDescription>
            </DialogHeader>
            <div><SidePreview side="bottom" label={t("预览项目", "Preview project")} /></div>
          </DialogContent>
        </Dialog>
      </ControlExample>
    </div>
  );
}

function HintButton({ label, children, side }: { label: string; children: ReactNode; side?: Placement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>{label}</TooltipTrigger>
      <TooltipContent side={side}>{children}</TooltipContent>
    </Tooltip>
  );
}

function ShortcutHint() {
  const t = useText();
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex min-h-10 items-center gap-3">
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline" size="icon-sm" />}
          aria-label={t("保存草稿", "Save draft")}
          aria-keyshortcuts="S"
          onClick={() => setSaved(true)}
          onKeyDown={(event) => {
            if (event.key.toLowerCase() === "s" && !event.altKey && !event.ctrlKey && !event.metaKey) {
              event.preventDefault();
              setSaved(true);
            }
          }}
        >
          <Save aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>{t("保存草稿", "Save draft")} <Kbd>S</Kbd></TooltipContent>
      </Tooltip>
      <span role="status" className="text-xs text-muted-foreground">
        {saved && t("草稿已保存", "Draft saved")}
      </span>
    </div>
  );
}

export function DemoTooltip() {
  const t = useText();

  return (
    <div className="grid w-full min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <ControlExample title={t("基础", "Basic")}>
        <HintButton label={t("显示提示", "Show tooltip")}>{t("加入收藏", "Add to favorites")}</HintButton>
      </ControlExample>
      <div className="sm:col-span-2 lg:col-span-2">
        <ControlExample title={t("六个方向", "Sides")}>
          <div className="flex flex-wrap gap-2">
            {placements.map(([side, zh, en]) => (
              <HintButton key={side} label={t(zh, en)} side={side}>{t("项目详情", "Project details")}</HintButton>
            ))}
          </div>
        </ControlExample>
      </div>
      <ControlExample title={t("带图标", "With Icon")}>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>
            <Info aria-hidden="true" data-icon="inline-start" />{t("信息", "Info")}
          </TooltipTrigger>
          <TooltipContent>{t("仅团队成员可以编辑", "Team members can edit")}</TooltipContent>
        </Tooltip>
      </ControlExample>
      <ControlExample title={t("长文本", "Long Content")}>
        <HintButton label={t("同步说明", "Sync details")}>
          {t("联网后会自动同步。同步完成前，你仍然可以编辑本地草稿，其他成员看到的是上次保存的版本。", "Changes sync when you are back online. You can keep editing your local draft while other members see the last synced version.")}
        </HintButton>
      </ControlExample>
      <ControlExample title={t("禁用按钮", "Disabled")}>
        <Tooltip>
          <TooltipTrigger
            render={<span role="group" tabIndex={0} className="inline-flex w-fit rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />}
            aria-label={t("发布按钮不可用", "Publish button unavailable")}
            aria-description={t("添加标题后即可发布", "Add a title before publishing")}
          >
            <Button variant="outline" size="sm" disabled>{t("发布", "Publish")}</Button>
          </TooltipTrigger>
          <TooltipContent>{t("添加标题后即可发布", "Add a title before publishing")}</TooltipContent>
        </Tooltip>
      </ControlExample>
      <ControlExample title={t("键盘快捷键", "With Keyboard Shortcut")}><ShortcutHint /></ControlExample>
      <ControlExample title={t("链接", "On Link")}>
        <Tooltip>
          <TooltipTrigger render={<a href="#/components" />} className="w-fit text-sm font-bold text-primary underline underline-offset-4">
            {t("浏览组件目录", "Browse the catalog")}
          </TooltipTrigger>
          <TooltipContent>{t("跳转到组件分类", "Jump to the component categories")}</TooltipContent>
        </Tooltip>
      </ControlExample>
      <ControlExample title={t("富文本内容", "Formatted Content")}>
        <HintButton label={t("同步状态", "Sync status")}>
          <span className="grid gap-0.5">
            <strong className="font-bold">{t("已同步", "Up to date")}</strong>
            <span className="opacity-85">{t("最近更新于 2 小时前", "Updated 2 hours ago")}</span>
          </span>
        </HintButton>
      </ControlExample>
    </div>
  );
}
