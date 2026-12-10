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
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#catalog">目录</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>导航</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function DemoCommand() {
  return (
    <Command className="border">
      <CommandInput placeholder="搜索操作" />
      <CommandList>
        <CommandEmpty>无匹配操作</CommandEmpty>
        {["创建文档", "导出文件"].map((v) => (
          <CommandItem key={v} onSelect={() => toast(v)}>
            {v}
          </CommandItem>
        ))}
      </CommandList>
    </Command>
  );
}

function DemoContextMenu() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="zone">右键或长按此处</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => toast("已复制副本")}>
          创建副本
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function DemoDropdownMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        文件操作 <ChevronDown />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {["重命名", "创建副本"].map((v) => (
          <DropdownMenuItem key={v} onClick={() => toast(v)}>
            {v}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DemoMenubar() {
  return (
    <Menubar>
      {["文件", "编辑"].map((v, i) => (
        <MenubarMenu key={v}>
          <MenubarTrigger>{v}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast(i ? "已撤销" : "已新建")}>
              {i ? "撤销" : "新建"}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  );
}

function DemoNavigationMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>资源</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="https://github.com/lenuxo/dolingo-ui">
              GitHub 仓库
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
  const [n, setN] = useState("收件箱");
  return (
    <SidebarProvider className="min-h-0">
      <Sidebar collapsible="none" className="w-full rounded-lg border p-2">
        <SidebarMenu>
          {["收件箱", "收藏"].map((v) => (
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
  return (
    <Tabs defaultValue="details">
      <TabsList>
        <TabsTrigger value="details">详情</TabsTrigger>
        <TabsTrigger value="history">历史</TabsTrigger>
      </TabsList>
      <TabsContent value="details">设计文件 · 2.4 MB</TabsContent>
      <TabsContent value="history">昨天更新了文件</TabsContent>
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
