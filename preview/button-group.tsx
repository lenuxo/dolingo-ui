import { useState } from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ChevronDown,
  Minus,
  MousePointer2,
  Plus,
  Redo2,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";

function BasicGroup() {
  const t = useText();
  const [page, setPage] = useState(1);
  return (
    <div className="grid justify-items-center gap-4">
      <ButtonGroup aria-label={t("翻页", "Page controls")}>
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          {t("上一页", "Previous")}
        </Button>
        <Button
          variant="outline"
          disabled={page >= 5}
          onClick={() => setPage(page + 1)}
        >
          {t("下一页", "Next")}
        </Button>
      </ButtonGroup>
      <output className="text-muted-foreground">
        {t(`第 ${page} / 5 页`, `Page ${page} of 5`)}
      </output>
    </div>
  );
}

function InputGroupExample() {
  const t = useText();
  const [query, setQuery] = useState("");
  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        toast(t(`已搜索「${query}」`, `Searched for “${query}”`));
      }}
    >
      <ButtonGroup className="w-full">
        <Input
          aria-label={t("搜索文件", "Search files")}
          placeholder={t("搜索文件…", "Search files…")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          required
        />
        <Button variant="outline" type="submit">
          {t("搜索", "Search")}
        </Button>
      </ButtonGroup>
    </form>
  );
}

function TextGroup() {
  const t = useText();
  const [zoom, setZoom] = useState(100);
  return (
    <ButtonGroup aria-label={t("缩放", "Zoom controls")}>
      <Button
        variant="outline"
        size="icon"
        aria-label={t("缩小", "Zoom out")}
        disabled={zoom <= 25}
        onClick={() => setZoom(zoom - 25)}
      >
        <Minus aria-hidden="true" />
      </Button>
      <ButtonGroupText render={<output aria-live="polite" />}>
        {zoom}%
      </ButtonGroupText>
      <Button
        variant="outline"
        size="icon"
        aria-label={t("放大", "Zoom in")}
        disabled={zoom >= 200}
        onClick={() => setZoom(zoom + 25)}
      >
        <Plus aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}

function DropdownGroup() {
  const t = useText();
  return (
    <ButtonGroup aria-label={t("文档操作", "Document actions")}>
      <Button
        variant="outline"
        onClick={() => toast.success(t("已保存", "Saved"))}
      >
        {t("保存", "Save")}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline" size="icon" />}
          aria-label={t("更多保存选项", "More save options")}
        >
          <ChevronDown aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => toast(t("已创建副本", "Copy created"))}
          >
            {t("另存为副本", "Save a copy")}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => toast(t("已保存草稿", "Draft saved"))}
          >
            {t("保存草稿", "Save draft")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}

function SelectGroupExample() {
  const t = useText();
  return (
    <ButtonGroup
      className="w-full max-w-sm"
      aria-label={t("金额与币种", "Amount and currency")}
    >
      <Input
        aria-label={t("金额", "Amount")}
        type="number"
        min={0}
        defaultValue={20}
        className="min-w-0"
      />
      <Select defaultValue="USD" name="preview-currency">
        <SelectTrigger aria-label={t("币种", "Currency")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {["USD", "CNY", "EUR"].map((currency) => (
            <SelectItem value={currency} key={currency}>
              {currency}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </ButtonGroup>
  );
}

function IconGroup() {
  const t = useText();
  const items = [
    { Icon: Undo2, label: t("撤销", "Undo") },
    { Icon: Redo2, label: t("重做", "Redo") },
    { Icon: RotateCcw, label: t("重置", "Reset") },
  ];
  return (
    <ButtonGroup aria-label={t("编辑操作", "Edit actions")}>
      {items.map(({ Icon, label }) => (
        <Button
          key={label}
          variant="outline"
          size="icon"
          aria-label={label}
          onClick={() => toast(label)}
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </ButtonGroup>
  );
}

function AlignmentGroup() {
  const t = useText();
  const [alignment, setAlignment] = useState<
    "left" | "center" | "right" | "justify"
  >("left");
  const options = [
    { value: "left", Icon: AlignLeft, label: t("左对齐", "Align left") },
    { value: "center", Icon: AlignCenter, label: t("居中", "Center") },
    { value: "right", Icon: AlignRight, label: t("右对齐", "Align right") },
    { value: "justify", Icon: AlignJustify, label: t("两端对齐", "Justify") },
  ] as const;
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-4">
      <ButtonGroup aria-label={t("文本对齐", "Text alignment")}>
        {options.map(({ value, Icon, label }) => (
          <Button
            key={value}
            size="icon-sm"
            variant="outline"
            aria-label={label}
            aria-pressed={alignment === value}
            className="aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            onClick={() => setAlignment(value)}
          >
            <Icon aria-hidden="true" />
          </Button>
        ))}
      </ButtonGroup>
      <p
        className="w-full rounded-lg border bg-card p-4"
        style={{ textAlign: alignment }}
      >
        {t(
          "使用按钮调整这段文字的对齐方式。",
          "Use the buttons to change how this paragraph aligns.",
        )}
      </p>
    </div>
  );
}

function VerticalGroup() {
  const t = useText();
  const [muted, setMuted] = useState(false);
  return (
    <ButtonGroup
      orientation="vertical"
      aria-label={t("音频控制", "Audio controls")}
    >
      <Button
        size="icon"
        variant="outline"
        aria-label={t("取消静音", "Unmute")}
        aria-pressed={!muted}
        className="aria-pressed:bg-accent aria-pressed:text-accent-foreground"
        onClick={() => setMuted(false)}
      >
        <Volume2 aria-hidden="true" />
      </Button>
      <Button
        size="icon"
        variant="outline"
        aria-label={t("静音", "Mute")}
        aria-pressed={muted}
        className="aria-pressed:bg-accent aria-pressed:text-accent-foreground"
        onClick={() => setMuted(true)}
      >
        <VolumeX aria-hidden="true" />
      </Button>
    </ButtonGroup>
  );
}

function NestedGroup() {
  const t = useText();
  return (
    <ButtonGroup
      orientation="vertical"
      aria-label={t("工具栏", "Editing toolbar")}
    >
      <ButtonGroup
        orientation="vertical"
        aria-label={t("选择工具", "Selection tools")}
      >
        <Button
          size="icon"
          variant="outline"
          aria-label={t("指针", "Pointer")}
          onClick={() => toast(t("已选指针", "Pointer selected"))}
        >
          <MousePointer2 aria-hidden="true" />
        </Button>
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label={t("历史记录", "History controls")}
      >
        <Button
          size="icon"
          variant="outline"
          aria-label={t("撤销", "Undo")}
          onClick={() => toast(t("已撤销", "Undone"))}
        >
          <Undo2 aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          aria-label={t("重做", "Redo")}
          onClick={() => toast(t("已重做", "Redone"))}
        >
          <Redo2 aria-hidden="true" />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}

export function DemoButtonGroup() {
  const t = useText();
  const examples = [
    { id: "basic", label: t("基础", "Basic"), Demo: BasicGroup },
    {
      id: "input",
      label: t("搭配输入框", "With Input"),
      Demo: InputGroupExample,
    },
    { id: "text", label: t("搭配文字", "With Text"), Demo: TextGroup },
    {
      id: "dropdown",
      label: t("搭配下拉菜单", "With Dropdown"),
      Demo: DropdownGroup,
    },
    {
      id: "select",
      label: t("搭配选择框", "With Select"),
      Demo: SelectGroupExample,
    },
    { id: "icons", label: t("仅图标", "With Icons"), Demo: IconGroup },
    {
      id: "alignment",
      label: t("文本对齐", "Text Alignment"),
      Demo: AlignmentGroup,
    },
    { id: "vertical", label: t("竖排", "Vertical"), Demo: VerticalGroup },
    {
      id: "nested",
      label: t("竖排嵌套", "Vertical Nested"),
      Demo: NestedGroup,
    },
  ];
  return (
    <Tabs defaultValue="basic" className="w-full">
      <TabsList
        className="max-w-full flex-wrap group-data-horizontal/tabs:h-auto"
        aria-label={t("按钮组示例", "Button Group examples")}
      >
        {examples.map(({ id, label }) => (
          <TabsTrigger key={id} value={id}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {examples.map(({ id, Demo }) => (
        <TabsContent
          key={id}
          value={id}
          className="grid min-h-30 place-items-center px-1 py-5"
        >
          <Demo />
        </TabsContent>
      ))}
    </Tabs>
  );
}
