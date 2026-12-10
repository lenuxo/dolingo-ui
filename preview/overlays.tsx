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
import { DemoDialog } from "./dialog";
import { DemoDrawer } from "./drawer";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { DemoHoverCard, DemoTooltip } from "./hints";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";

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

export default [
  { id: "alert-dialog", label: "确认对话框", Demo: DemoAlertDialog },
  { id: "dialog", label: "对话框", Demo: DemoDialog },
  { id: "drawer", label: "抽屉", Demo: DemoDrawer },
  { id: "sheet", label: "侧滑面板", Demo: DemoSheet },
  { id: "hover-card", label: "悬浮卡片", Demo: DemoHoverCard },
  { id: "popover", label: "气泡面板", Demo: DemoPopover },
  { id: "tooltip", label: "工具提示", Demo: DemoTooltip },
];
