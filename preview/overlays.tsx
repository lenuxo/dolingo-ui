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
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        归档文件
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>归档文件</AlertDialogTitle>
          <AlertDialogDescription>
            设计稿 · 最近更新于昨天
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction onClick={() => toast("文件已归档")}>
            确认
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function DemoDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        查看详情
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>查看详情</DialogTitle>
          <DialogDescription>设计稿 · 最近更新于昨天</DialogDescription>
        </DialogHeader>
        <DialogClose render={<Button variant="outline" />}>关闭</DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function DemoDrawer() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        打开抽屉
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>打开抽屉</DrawerTitle>
          <DrawerDescription>设计稿 · 最近更新于昨天</DrawerDescription>
        </DrawerHeader>
        <DrawerClose render={<Button variant="outline" />}>关闭</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

function DemoSheet() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        打开面板
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>打开面板</SheetTitle>
          <SheetDescription>设计稿 · 最近更新于昨天</SheetDescription>
        </SheetHeader>
        <SheetClose render={<Button variant="outline" />}>关闭</SheetClose>
      </SheetContent>
    </Sheet>
  );
}

function DemoHoverCard() {
  return (
    <HoverCard>
      <HoverCardTrigger
        href="https://github.com/lenuxo/dolingo-ui"
        className="underline"
      >
        @dolingo
      </HoverCardTrigger>
      <HoverCardContent>Dolingo UI · MIT 组件库</HoverCardContent>
    </HoverCard>
  );
}

function DemoPopover() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        显示设置
      </PopoverTrigger>
      <PopoverContent>
        <label>
          <Switch /> 紧凑模式
        </label>
      </PopoverContent>
    </Popover>
  );
}

function DemoTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" aria-label="收藏" />}>
        <Star />
      </TooltipTrigger>
      <TooltipContent>收藏项目</TooltipContent>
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
