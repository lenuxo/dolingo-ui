import { useState, type ReactNode } from "react";
import { Popover } from "@base-ui/react/popover";
import { Doo } from "@/components/ui/doo";
import { Check, ChevronDown, Info, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger, tooltipArrow, tooltipSurface } from "@/components/ui/tooltip";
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

function CoursePreview() {
  const t = useText();
  const [current, setCurrent] = useState("en");
  const courses = [
    { id: "en", flag: "🇺🇸", name: t("英语", "English") },
    { id: "es", flag: "🇪🇸", name: t("西班牙语", "Spanish") },
  ];
  const selected = courses.find(course => course.id === current)!;

  return (
    <Popover.Root>
      <Popover.Trigger openOnHover delay={100} render={<Button variant="ghost" size="sm" className="w-fit" />}>
        <span aria-hidden="true" className="text-2xl">{selected.flag}</span>
        {selected.name}<ChevronDown aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" sideOffset={8} collisionPadding={8} arrowPadding={16} className="isolate z-50">
          <Popover.Popup className={`${tooltipSurface} w-60 max-w-[calc(100vw-1rem)]`}>
            <Popover.Arrow className={tooltipArrow} />
            <Popover.Title className="px-5 py-3 font-extrabold text-muted-foreground">
              {t("我的课程", "My courses")}
            </Popover.Title>
            <div className="overflow-hidden rounded-b-[14px]">
              {courses.map(course => (
                <Popover.Close
                  key={course.id}
                  aria-pressed={course.id === current}
                  onClick={() => setCurrent(course.id)}
                  className="flex w-full items-center gap-3 border-t-2 border-border px-5 py-3 text-base font-bold hover:bg-muted focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:bg-secondary aria-pressed:text-[color:var(--dolingo-link-blue)]"
                >
                  <span aria-hidden="true" className="text-2xl">{course.flag}</span>
                  {course.name}
                  {course.id === current && <Check aria-hidden="true" className="ms-auto size-4" />}
                </Popover.Close>
              ))}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function DemoTooltip() {
  const t = useText();

  return (
    <div className="grid w-full min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div className="sm:col-span-2">
        <ControlExample title={t("图文提示", "Illustrated tooltip")}>
          <Tooltip>
            <TooltipTrigger render={<a href="#/components/doo" />} className="inline-flex w-fit items-center gap-2 rounded-xl px-3 py-1 font-extrabold hover:bg-muted">
              <Doo size={36} animated={false} aria-hidden="true" /> Doo
            </TooltipTrigger>
            <TooltipContent side="bottom" className="w-80 gap-4 p-5">
              <Doo size={76} className="shrink-0" aria-hidden="true" />
              <span className="grid gap-1.5">
                <strong className="text-xl font-extrabold">Doo</strong>
                <span className="font-normal text-muted-foreground">{t("Dolingo UI 的变色龙吉祥物", "The Dolingo UI chameleon")}</span>
                <span className="text-[color:var(--dolingo-link-blue)]">{t("点击 Doo 查看全部姿势", "Click Doo to explore poses")}</span>
              </span>
            </TooltipContent>
          </Tooltip>
        </ControlExample>
      </div>
      <ControlExample title={t("交互列表 · Popover", "Interactive list · Popover")}>
        <CoursePreview />
      </ControlExample>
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
