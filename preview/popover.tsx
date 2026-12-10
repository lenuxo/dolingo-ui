import { useId, useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const placements = [
  ["inline-start", "起始侧", "Inline start"], ["left", "左侧", "Left"], ["top", "上方", "Top"],
  ["bottom", "下方", "Bottom"], ["right", "右侧", "Right"], ["inline-end", "结束侧", "Inline end"],
] as const;
const alignments = [["start", "起始对齐", "Start"], ["center", "居中", "Center"], ["end", "末端对齐", "End"]] as const;

type PlacementProps = Pick<ComponentProps<typeof PopoverContent>, "align" | "side">;

function DetailsPopover({ label, ...placement }: PlacementProps & { label: string }) {
  const t = useText();
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>
        {label}
      </PopoverTrigger>
      <PopoverContent {...placement}>
        <PopoverHeader>
          <PopoverTitle>{t("工作区权限", "Workspace access")}</PopoverTitle>
          <PopoverDescription>{t("团队成员可以查看和评论文件。", "Team members can view and comment on files.")}</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}

function DimensionsPopover() {
  const t = useText();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState({ width: 240, height: 160 });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" size="sm" />}>{t("调整尺寸", "Edit dimensions")}</PopoverTrigger>
        <PopoverContent align="start" className="w-64">
          <PopoverHeader>
            <PopoverTitle>{t("图层尺寸", "Layer dimensions")}</PopoverTitle>
            <PopoverDescription>{t("输入宽度和高度，单位为像素。", "Enter the width and height in pixels.")}</PopoverDescription>
          </PopoverHeader>
          <form className="grid gap-3" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSize({ width: Number(data.get("width")), height: Number(data.get("height")) });
            setOpen(false);
          }}>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid min-w-0 gap-1.5">
                <Label htmlFor={id + "-width"}>{t("宽度", "Width")}</Label>
                <Input id={id + "-width"} name="width" type="number" min={1} max={999} required defaultValue={size.width} />
              </div>
              <div className="grid min-w-0 gap-1.5">
                <Label htmlFor={id + "-height"}>{t("高度", "Height")}</Label>
                <Input id={id + "-height"} name="height" type="number" min={1} max={999} required defaultValue={size.height} />
              </div>
            </div>
            <Button type="submit" size="xs" className="w-fit">{t("应用", "Apply")}</Button>
          </form>
        </PopoverContent>
      </Popover>
      <output className="text-sm font-bold tabular-nums text-muted-foreground">{size.width} × {size.height} px</output>
    </div>
  );
}

export function DemoPopover() {
  const t = useText();

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}>
        <DetailsPopover label={t("查看权限", "View access")} align="start" />
      </ControlExample>
      <ControlExample title={t("带表单", "With Form")}><DimensionsPopover /></ControlExample>
      <div className="sm:col-span-2">
        <ControlExample title={t("弹出方向", "Sides")}>
          <div className="flex flex-wrap gap-x-2 gap-y-3">
            {placements.map(([side, zh, en]) => <DetailsPopover key={side} side={side} label={t(zh, en)} />)}
          </div>
        </ControlExample>
      </div>
      <ControlExample title={t("对齐方式", "Alignments")}>
        <div className="flex flex-wrap gap-x-2 gap-y-3">
          {alignments.map(([align, zh, en]) => <DetailsPopover key={align} align={align} label={t(zh, en)} />)}
        </div>
      </ControlExample>
      <ControlExample title={t("在对话框内", "In Dialog")}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>{t("打开对话框", "Open dialog")}</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("共享项目", "Share project")}</DialogTitle>
              <DialogDescription>{t("查看当前工作区的访问范围。", "Review who can access the current workspace.")}</DialogDescription>
            </DialogHeader>
            <Popover>
              <PopoverTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>{t("访问详情", "Access details")}</PopoverTrigger>
              <PopoverContent align="start">
                <PopoverHeader>
                  <PopoverTitle>{t("仅团队成员", "Team members only")}</PopoverTitle>
                  <PopoverDescription>{t("工作区外的用户无法打开这个项目。", "People outside this workspace cannot open the project.")}</PopoverDescription>
                </PopoverHeader>
                <PopoverClose render={<Button variant="outline" size="xs" className="w-fit" />}>{t("关闭详情", "Close details")}</PopoverClose>
              </PopoverContent>
            </Popover>
            <DialogFooter><DialogClose render={<Button variant="outline" size="sm" />}>{t("完成", "Done")}</DialogClose></DialogFooter>
          </DialogContent>
        </Dialog>
      </ControlExample>
    </div>
  );
}
