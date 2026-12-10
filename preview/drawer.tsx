import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useText } from "@/hooks/use-dolingo-locale";

const directions = [
  { value: "up", zh: "顶部", en: "Top" },
  { value: "right", zh: "右侧", en: "Right" },
  { value: "down", zh: "底部", en: "Bottom" },
  { value: "left", zh: "左侧", en: "Left" },
] as const;

type Direction = (typeof directions)[number];
type Layout = "basic" | "header" | "footer" | "both" | "edge";
type DirectionExample = "handle" | "position" | "size" | "scroll" | "nested";

function LayoutDrawer({ layout, label }: { layout: Layout; label: string }) {
  const t = useText();
  const inputId = useId();
  const showHeader = layout === "header" || layout === "both";
  const showFooter = layout === "footer" || layout === "both";
  const edge = layout === "edge";

  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" size="sm" />}>{label}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className={showHeader ? undefined : "sr-only"}>
          <DrawerTitle>{label}</DrawerTitle>
          <DrawerDescription>
            {t("为工作区设置一个容易辨认的名称。", "Give the workspace a name that's easy to recognize.")}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody className={edge ? "p-0" : undefined}>
          {edge ? (
            <div className="space-y-4 bg-muted px-4 py-6">
              <p className="font-bold">{t("内容贴合面板内缘", "Content reaches the inside edges")}</p>
              <DrawerClose render={<Button variant="outline" size="sm" />}>{t("关闭", "Close")}</DrawerClose>
            </div>
          ) : (
            <div className="mx-auto grid max-w-md gap-3">
              <Label htmlFor={inputId}>{t("工作区名称", "Workspace name")}</Label>
              <Input id={inputId} defaultValue={t("设计工作区", "Design workspace")} />
              {!showFooter && (
                <DrawerClose render={<Button variant="outline" className="justify-self-start" />}>
                  {t("关闭", "Close")}
                </DrawerClose>
              )}
            </div>
          )}
        </DrawerBody>
        {showFooter && (
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>{t("完成", "Done")}</DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}

const projects = [
  ["项目简介", "Project brief"],
  ["成员权限", "Member access"],
  ["共享文件", "Shared files"],
  ["活动记录", "Activity history"],
  ["归档设置", "Archive settings"],
  ["语言偏好", "Language preferences"],
  ["消息通知", "Notifications"],
  ["版本历史", "Version history"],
  ["发布清单", "Release checklist"],
  ["导出设置", "Export settings"],
] as const;

function DirectionalDrawer({ direction, example }: { direction: Direction; example: DirectionExample }) {
  const t = useText();
  const side = t(direction.zh, direction.en);
  const vertical = direction.value === "up" || direction.value === "down";
  const canScroll = example === "scroll" || example === "size";
  const nested = example === "nested";
  const detail = {
    handle: t("拖动手柄可关闭抽屉。", "Drag the handle to dismiss the drawer."),
    position: t("抽屉从所选的屏幕边缘打开。", "The drawer opens from the selected edge."),
    size: vertical
      ? t("自定义高度为 16rem，窄屏会限制面板高度。", "The panel is 16rem tall, capped on short screens.")
      : t("自定义宽度为 36rem，窄屏会限制面板宽度。", "The panel is 36rem wide, capped on narrow screens."),
    scroll: t("滚动列表时，标题和底部操作保持可见。", "The title and actions stay visible while the list scrolls."),
    nested: t("打开第二层抽屉，关闭后可回到这一层。", "Open a second drawer and close it to return here."),
  }[example];

  return (
    <Drawer swipeDirection={direction.value} showSwipeHandle={example === "handle" || nested}>
      <DrawerTrigger render={<Button variant="outline" size="sm" />}>{side}</DrawerTrigger>
      <DrawerContent className={example === "size" ? (
        vertical ? "h-64" : "w-xl"
      ) : undefined}>
        <DrawerHeader>
          <DrawerTitle>{t(`${side}抽屉`, `${side} drawer`)}</DrawerTitle>
          <DrawerDescription>{detail}</DrawerDescription>
        </DrawerHeader>
        {canScroll ? (
          <DrawerBody
            role="region"
            tabIndex={0}
            aria-label={t("项目列表", "Project list")}
          >
            <ul className="divide-y divide-border">
              {projects.map(([zh, en]) => (
                <li key={en} className="py-3.5 font-bold">{t(zh, en)}</li>
              ))}
            </ul>
          </DrawerBody>
        ) : (
          <DrawerBody className="min-h-12" />
        )}
        <DrawerFooter>
          {nested && (
            <Drawer swipeDirection={direction.value} showSwipeHandle>
              <DrawerTrigger render={<Button />}>
                {t("打开第二层", "Open child drawer")}
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>{t("第二层抽屉", "Child drawer")}</DrawerTitle>
                  <DrawerDescription>
                    {t("按 Esc 或使用底部按钮返回上一层。", "Press Escape or use the footer action to go back.")}
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody className="min-h-12" />
                <DrawerFooter>
                  <DrawerClose render={<Button variant="outline" />}>
                    {t("返回上一层", "Back to parent")}
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          )}
          <DrawerClose render={<Button variant="outline" />}>{t("关闭", "Close")}</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

const compactHeight = "13rem";
const snapPoints = [compactHeight, 1];

function SnappingDrawer() {
  const t = useText();
  const [snapPoint, setSnapPoint] = useState<string | number | null>(compactHeight);

  return (
    <Drawer
      showSwipeHandle
      snapPoints={snapPoints}
      snapPoint={snapPoint}
      onSnapPointChange={setSnapPoint}
      onOpenChange={(open) => { if (open) setSnapPoint(compactHeight); }}
    >
      <DrawerTrigger render={<Button variant="outline" size="sm" />}>
        {t("打开吸附抽屉", "Open snap drawer")}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("吸附档位", "Snap points")}</DrawerTitle>
          <DrawerDescription>
            {t("拖动手柄切换档位，也可以用按钮展开。", "Drag the handle to resize, or use the expand button.")}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <div className="flex flex-wrap justify-center gap-2 pb-2">
            <Button
              size="sm"
              onClick={() => setSnapPoint(snapPoint === 1 ? compactHeight : 1)}
            >
              {snapPoint === 1 ? t("收起", "Collapse") : t("展开", "Expand")}
            </Button>
            <DrawerClose render={<Button variant="outline" size="sm" />}>{t("关闭", "Close")}</DrawerClose>
          </div>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

function NonModalDrawer() {
  const t = useText();
  const [count, setCount] = useState(0);

  return (
    <Drawer swipeDirection="up" modal={false} disablePointerDismissal>
      <div className="grid justify-items-start gap-2">
        <DrawerTrigger render={<Button variant="outline" size="sm" />}>
          {t("打开非模态抽屉", "Open non-modal drawer")}
        </DrawerTrigger>
        <Button size="sm" variant="ghost" onClick={() => setCount((value) => value + 1)}>
          {t(`页面计数 ${count}`, `Page count ${count}`)}
        </Button>
      </div>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("非模态抽屉", "Non-modal drawer")}</DrawerTitle>
          <DrawerDescription>
            {t("抽屉打开时，页面计数按钮仍可使用。", "The page counter still works while the drawer is open.")}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="items-center pt-4">
          <DrawerClose render={<Button variant="outline" size="sm" />}>{t("关闭", "Close")}</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function DemoDrawer() {
  const t = useText();
  const layouts = [
    { id: "basic", label: t("基础", "Basic") },
    { id: "header", label: t("带页眉", "Header") },
    { id: "footer", label: t("带页脚", "Footer") },
    { id: "both", label: t("页眉和页脚", "Header and footer") },
    { id: "edge", label: t("内容贴边", "Edge to edge") },
  ] as const;
  const directional = [
    { id: "handle", label: t("拖动手柄", "Swipe Handle") },
    { id: "position", label: t("打开方向", "Position") },
    { id: "size", label: t("自定义宽高", "Custom Width and Height") },
    { id: "scroll", label: t("可滚动内容", "Scrollable Content") },
    { id: "nested", label: t("嵌套抽屉", "Nested") },
  ] as const;

  return (
    <div className="grid w-full gap-5">
      <section aria-label={t("基础布局", "Layouts")} className="grid gap-2">
        <h4 className="text-sm font-extrabold">{t("基础布局", "Layouts")}</h4>
        <div className="flex flex-wrap gap-x-2 gap-y-3 pb-1">
          {layouts.map(({ id, label }) => <LayoutDrawer key={id} layout={id} label={label} />)}
        </div>
      </section>
      {directional.map(({ id, label }) => (
        <section key={id} aria-label={label} className="grid gap-2">
          <h4 className="text-sm font-extrabold">{label}</h4>
          <div className="flex flex-wrap gap-x-2 gap-y-3 pb-1">
            {directions.map((direction) => (
              <DirectionalDrawer key={direction.value} direction={direction} example={id} />
            ))}
          </div>
        </section>
      ))}
      <section aria-label={t("吸附档位", "Snap Points")} className="grid justify-items-start gap-2 pb-1">
        <h4 className="text-sm font-extrabold">{t("吸附档位", "Snap Points")}</h4>
        <SnappingDrawer />
      </section>
      <section aria-label={t("非模态抽屉", "Non-modal")} className="grid justify-items-start gap-2 pb-1">
        <h4 className="text-sm font-extrabold">{t("非模态抽屉", "Non-modal")}</h4>
        <NonModalDrawer />
      </section>
    </div>
  );
}
