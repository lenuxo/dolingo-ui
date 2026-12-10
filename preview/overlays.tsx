import { useText } from "@/hooks/use-dolingo-locale";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Star } from "lucide-react";

function DemoAlertDialog() {
  const t = useText();
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        {t("归档文件", "Archive file")}{" "}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("归档文件", "Archive file")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t(
              "设计稿 · 最近更新于昨天",
              "Design file \u00b7 Updated yesterday",
            )}{" "}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("取消", "Cancel")}</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => toast(t("文件已归档", "File archived"))}
          >
            {t("确认", "Confirm")}{" "}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function DemoDialog() {
  const t = useText();
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {t("查看详情", "View details")}{" "}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("查看详情", "View details")}</DialogTitle>
          <DialogDescription>
            {t(
              "设计稿 · 最近更新于昨天",
              "Design file \u00b7 Updated yesterday",
            )}
          </DialogDescription>
        </DialogHeader>
        <DialogClose render={<Button variant="outline" />}>
          {t("关闭", "Close")}
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function DemoDrawer() {
  const t = useText();
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        {t("打开抽屉", "Open drawer")}{" "}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("打开抽屉", "Open drawer")}</DrawerTitle>
          <DrawerDescription>
            {t(
              "设计稿 · 最近更新于昨天",
              "Design file \u00b7 Updated yesterday",
            )}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerClose render={<Button variant="outline" />}>
          {t("关闭", "Close")}
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

function DemoSheet() {
  const t = useText();
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        {t("打开面板", "Open panel")}{" "}
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{t("打开面板", "Open panel")}</SheetTitle>
          <SheetDescription>
            {t(
              "设计稿 · 最近更新于昨天",
              "Design file \u00b7 Updated yesterday",
            )}
          </SheetDescription>
        </SheetHeader>
        <SheetClose render={<Button variant="outline" />}>
          {t("关闭", "Close")}
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}

function DemoHoverCard() {
  const t = useText();
  return (
    <HoverCard>
      <HoverCardTrigger
        href="https://github.com/lenuxo/dolingo-ui"
        className="underline"
      >
        @dolingo
      </HoverCardTrigger>
      <HoverCardContent>
        {t(
          "Dolingo UI · MIT 组件库",
          "Dolingo UI \u00b7 MIT component library",
        )}
      </HoverCardContent>
    </HoverCard>
  );
}

function DemoPopover() {
  const t = useText();
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        {t("显示设置", "Display settings")}{" "}
      </PopoverTrigger>
      <PopoverContent>
        <label>
          <Switch /> {t("紧凑模式", "Compact mode")}{" "}
        </label>
      </PopoverContent>
    </Popover>
  );
}

function DemoTooltip() {
  const t = useText();
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="outline" aria-label={t("收藏", "Favorites")} />
        }
      >
        <Star />
      </TooltipTrigger>
      <TooltipContent>{t("收藏项目", "Add to favorites")}</TooltipContent>
    </Tooltip>
  );
}

export default [
  { id: "alert-dialog", label: "确认对话框", Demo: DemoAlertDialog },
  { id: "dialog", label: "对话框", Demo: DemoDialog },
  { id: "drawer", label: "抽屉", Demo: DemoDrawer },
  { id: "sheet", label: "侧滑面板", Demo: DemoSheet },
  { id: "hover-card", label: "悬浮卡片", Demo: DemoHoverCard },
  { id: "popover", label: "气泡面板", Demo: DemoPopover },
  { id: "tooltip", label: "工具提示", Demo: DemoTooltip },
];
