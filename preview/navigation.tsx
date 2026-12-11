import { useText } from "@/hooks/use-dolingo-locale";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { DemoCommand } from "./command";
import { toast } from "sonner";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { DemoNavigationMenu } from "./navigation-menu";
import { DemoPagination } from "./pagination";
import { useState } from "react";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { DemoTabs } from "./tabs";

function DemoBreadcrumb() {
  const t = useText();
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/components">
            {t("目录", "Contents")}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{t("导航", "Navigation")}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function DemoContextMenu() {
  const t = useText();
  return (
    <ContextMenu>
      <ContextMenuTrigger className="zone">
        {t("右键或长按此处", "Right-click or press and hold")}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => toast(t("已复制副本", "Copy created"))}>
          {t("创建副本", "Make a copy")}{" "}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function DemoDropdownMenu() {
  const t = useText();
  const [showDetails, setShowDetails] = useState(true);
  const [layout, setLayout] = useState("list");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {t("文件操作", "File actions")} <ChevronDown data-icon="inline-end" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("文件", "File")}</DropdownMenuLabel>
          {[t("重命名", "Rename"), t("创建副本", "Make a copy")].map((label) => (
            <DropdownMenuItem key={label} onClick={() => toast(label)}>
              {label}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem disabled>{t("下载原文件", "Download original")}</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("视图", "View")}</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={showDetails} onCheckedChange={setShowDetails}>
            {t("显示文件详情", "Show file details")}
          </DropdownMenuCheckboxItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>{t("布局", "Layout")}</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={layout} onValueChange={setLayout}>
                <DropdownMenuRadioItem value="list">{t("列表", "List")}</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="grid">{t("网格", "Grid")}</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => toast(t("已移至回收站", "Moved to trash"))}>
          {t("移至回收站", "Move to trash")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DemoMenubar() {
  const t = useText();
  return (
    <Menubar>
      {[t("文件", "File"), t("编辑", "Edit")].map((v, i) => (
        <MenubarMenu key={v}>
          <MenubarTrigger>{v}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem
              onClick={() =>
                toast(
                  i
                    ? t("已撤销", "Change undone")
                    : t("已新建", "File created"),
                )
              }
            >
              {i ? t("撤销", "Undo") : t("新建", "New file")}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  );
}

function DemoSidebar() {
  const t = useText();
  const [n, setN] = useState(t("收件箱", "Inbox"));
  return (
    <SidebarProvider className="min-h-0">
      <Sidebar collapsible="none" className="w-full rounded-lg border p-2">
        <SidebarMenu>
          {[t("收件箱", "Inbox"), t("收藏", "Favorites")].map((v) => (
            <SidebarMenuItem key={v}>
              <SidebarMenuButton isActive={n === v} onClick={() => setN(v)}>
                {v}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </Sidebar>
    </SidebarProvider>
  );
}

export default {
  "breadcrumb": DemoBreadcrumb,
  "command": DemoCommand,
  "context-menu": DemoContextMenu,
  "dropdown-menu": DemoDropdownMenu,
  "menubar": DemoMenubar,
  "navigation-menu": DemoNavigationMenu,
  "pagination": DemoPagination,
  "sidebar": DemoSidebar,
  "tabs": DemoTabs,
};
