import { useText } from "@/hooks/use-dolingo-locale";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { toast } from "sonner";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { useState } from "react";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function DemoBreadcrumb() {
  const t = useText();
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#catalog">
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

function DemoCommand() {
  const t = useText();
  return (
    <Command className="border">
      <CommandInput placeholder={t("搜索操作", "Search actions")} />
      <CommandList>
        <CommandEmpty>{t("无匹配操作", "No matching actions")}</CommandEmpty>
        {[t("创建文档", "Create document"), t("导出文件", "Export file")].map(
          (v) => (
            <CommandItem key={v} onSelect={() => toast(v)}>
              {v}
            </CommandItem>
          ),
        )}
      </CommandList>
    </Command>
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
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {t("文件操作", "File actions")} <ChevronDown />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {[t("重命名", "Rename"), t("创建副本", "Make a copy")].map((v) => (
          <DropdownMenuItem key={v} onClick={() => toast(v)}>
            {v}
          </DropdownMenuItem>
        ))}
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

function DemoNavigationMenu() {
  const t = useText();
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>
            {t("资源", "Resources")}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="https://github.com/lenuxo/dolingo-ui">
              {t("GitHub 仓库", "GitHub repository")}{" "}
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function DemoPagination() {
  const [n, setN] = useState(1);
  return (
    <Pagination>
      <PaginationContent>
        {[1, 2, 3].map((i) => (
          <PaginationItem key={i}>
            <PaginationLink
              href="#catalog"
              isActive={i === n}
              onClick={(e) => {
                e.preventDefault();
                setN(i);
              }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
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

function DemoTabs() {
  const t = useText();
  return (
    <Tabs defaultValue="details">
      <TabsList>
        <TabsTrigger value="details">{t("详情", "Details")}</TabsTrigger>
        <TabsTrigger value="history">{t("历史", "History")}</TabsTrigger>
      </TabsList>
      <TabsContent value="details">
        {t("设计文件 · 2.4 MB", "Design file \u00b7 2.4 MB")}
      </TabsContent>
      <TabsContent value="history">
        {t("昨天更新了文件", "File updated yesterday")}
      </TabsContent>
    </Tabs>
  );
}

export default [
  { id: "breadcrumb", label: "面包屑", Demo: DemoBreadcrumb },
  { id: "command", label: "命令面板", Demo: DemoCommand },
  { id: "context-menu", label: "上下文菜单", Demo: DemoContextMenu },
  { id: "dropdown-menu", label: "下拉菜单", Demo: DemoDropdownMenu },
  { id: "menubar", label: "菜单栏", Demo: DemoMenubar },
  { id: "navigation-menu", label: "导航菜单", Demo: DemoNavigationMenu },
  { id: "pagination", label: "分页", Demo: DemoPagination },
  { id: "sidebar", label: "侧边栏", Demo: DemoSidebar },
  { id: "tabs", label: "选项卡", Demo: DemoTabs },
];
