import { Fragment, useState } from "react";
import {
  Archive,
  Calendar,
  Download,
  FilePlus,
  FolderOpen,
  History,
  LayoutGrid,
  Printer,
  Settings,
  Star,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";

type Example = "inline" | "basic" | "shortcuts" | "groups" | "many";
type Action = {
  id: string;
  label: string;
  icon: LucideIcon;
  key?: string;
  disabled?: boolean;
};
type ActionGroup = { heading: string; actions: Action[] };

function CommandExample({ example }: { example: Example }) {
  const t = useText();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const documents: ActionGroup = {
    heading: t("文档", "Documents"),
    actions: [
      {
        id: "new-document",
        label: t("新建文档", "New document"),
        icon: FilePlus,
        key: "N",
      },
      {
        id: "open-folder",
        label: t("打开文件夹", "Open folder"),
        icon: FolderOpen,
        key: "O",
      },
      {
        id: "export-pdf",
        label: t("导出 PDF", "Export PDF"),
        icon: Download,
        key: "E",
      },
    ],
  };
  const workspace: ActionGroup = {
    heading: t("工作区", "Workspace"),
    actions: [
      {
        id: "overview",
        label: t("工作区概览", "Workspace overview"),
        icon: LayoutGrid,
      },
      { id: "profile", label: t("个人资料", "Profile"), icon: User },
      { id: "settings", label: t("偏好设置", "Settings"), icon: Settings },
    ],
  };
  const extraGroups: ActionGroup[] = [
    {
      heading: t("视图", "Views"),
      actions: [
        { id: "calendar", label: t("日历", "Calendar"), icon: Calendar },
        {
          id: "history",
          label: t("最近访问", "Recently viewed"),
          icon: History,
        },
        { id: "favorites", label: t("收藏", "Favorites"), icon: Star },
      ],
    },
    {
      heading: t("更多操作", "More actions"),
      actions: [
        {
          id: "print",
          label: t("打印", "Print"),
          icon: Printer,
          disabled: true,
        },
        { id: "archive", label: t("归档", "Archive"), icon: Archive },
      ],
    },
  ];
  const groups =
    example === "many"
      ? [documents, workspace, ...extraGroups]
      : example === "inline" || example === "groups"
        ? [documents, workspace]
        : [documents];
  const showShortcuts =
    example === "inline" || example === "shortcuts" || example === "many";
  const search = t("搜索命令…", "Search commands…");

  function run(action: Action) {
    setSelected(action.label);
    toast.success(t(`已执行${action.label}`, `Ran ${action.label}`));
    if (example !== "inline") setOpen(false);
  }

  const palette = (
    <Command
      label={t("搜索命令", "Search commands")}
      className={example === "inline" ? "rounded-[10px] border" : undefined}
      onKeyDown={(event) => {
        if (
          !showShortcuts ||
          !event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.nativeEvent.isComposing
        )
          return;
        const pressed = event.code.startsWith("Key")
          ? event.code.slice(3)
          : event.key.toUpperCase();
        const action = groups
          .flatMap((group) => group.actions)
          .find((item) => !item.disabled && item.key === pressed);
        if (action) {
          event.preventDefault();
          run(action);
        }
      }}
    >
      <CommandInput placeholder={search} />
      <CommandList>
        <CommandEmpty>
          {t("没有找到匹配的命令。", "No matching commands.")}
        </CommandEmpty>
        {groups.map(({ heading, actions }, index) => (
          <Fragment key={heading}>
            {index > 0 && <CommandSeparator />}
            <CommandGroup heading={heading}>
              {actions.map((action) => {
                const { id, label, icon: Icon, key, disabled } = action;
                return (
                  <CommandItem
                    key={id}
                    value={id}
                    keywords={[label]}
                    disabled={disabled}
                    aria-keyshortcuts={
                      showShortcuts && key ? `Alt+${key}` : undefined
                    }
                    onSelect={() => run(action)}
                  >
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                    {showShortcuts && key && (
                      <CommandShortcut aria-hidden="true">
                        Alt+{key}
                      </CommandShortcut>
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </Fragment>
        ))}
      </CommandList>
    </Command>
  );

  if (example === "inline") return palette;
  return (
    <div className="grid justify-items-center gap-3">
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Button variant="outline">
            {t("打开命令菜单", "Open command menu")}
          </Button>
        }
        showCloseButton
      >
        {palette}
      </CommandDialog>
      {selected && (
        <output className="text-sm text-muted-foreground">
          {t(`上次执行：${selected}`, `Last command: ${selected}`)}
        </output>
      )}
    </div>
  );
}

export function DemoCommand() {
  const t = useText();
  const examples: { id: Example; label: string }[] = [
    { id: "inline", label: t("内联", "Inline") },
    { id: "basic", label: t("基础弹窗", "Basic") },
    { id: "shortcuts", label: t("带快捷键", "With Shortcuts") },
    { id: "groups", label: t("带分组", "With Groups") },
    { id: "many", label: t("多组长列表", "Many Groups & Items") },
  ];

  return (
    <Tabs defaultValue="inline" className="w-full">
      <TabsList
        className="max-w-full flex-wrap group-data-horizontal/tabs:h-auto"
        aria-label={t("命令面板示例", "Command examples")}
      >
        {examples.map(({ id, label }) => (
          <TabsTrigger key={id} value={id}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {examples.map(({ id }) => (
        <TabsContent
          key={id}
          value={id}
          className="mx-auto w-full max-w-lg py-4"
        >
          <CommandExample example={id} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
