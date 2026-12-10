import { useState } from "react";
import type { ReactNode } from "react";
import { Bell, Code2, Eye, KeyRound, MoreHorizontal, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

type TabExample = {
  id: string;
  title: string;
  detail: string;
  icon?: ReactNode;
  disabled?: boolean;
};

function TabSet({ label, items, variant, orientation, iconOnly, placement, controls }: {
  label: string;
  items: TabExample[];
  variant?: "default" | "line";
  orientation?: "horizontal" | "vertical";
  iconOnly?: boolean;
  placement?: "end";
  controls?: "menu" | "search";
}) {
  const t = useText();
  const [active, setActive] = useState(items[0].id);
  const [status, setStatus] = useState("");
  return (
    <Tabs orientation={orientation} value={active} onValueChange={(next) => typeof next === "string" && setActive(next)}>
      <div className={orientation === "vertical" ? "shrink-0" : `flex flex-wrap items-center gap-x-4 gap-y-3 ${placement === "end" ? "justify-end" : ""}`}>
        <TabsList aria-label={label} variant={variant} className="flex-wrap">
          {items.map(({id,title,icon,disabled}) => (
            <TabsTrigger key={id} value={id} disabled={disabled} aria-label={iconOnly ? title : undefined}>
              {icon}
              {!iconOnly && <span>{title}</span>}
            </TabsTrigger>
          ))}
        </TabsList>
        {controls === "menu" && (
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-xs" aria-label={t("切换选项卡", "Switch tab")} />}>
              <MoreHorizontal aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {items.map(({id,title,disabled}) => <DropdownMenuItem key={id} disabled={disabled} onClick={() => setActive(id)}>{title}</DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {controls === "search" && (
          <form className="flex min-w-0 flex-[1_1_13rem] items-center gap-2 pb-1" onSubmit={(event) => {
            event.preventDefault();
            const term = String(new FormData(event.currentTarget).get("query")).trim();
            setStatus(term);
          }}>
            <Input type="search" name="query" required aria-label={t("搜索当前视图", "Search current view")} />
            <Button type="submit" size="sm">{t("搜索", "Search")}</Button>
          </form>
        )}
      </div>
      {items.map(({id,detail}) => (
        <TabsContent value={id} key={id} className="min-w-0 p-2 text-muted-foreground">{detail}</TabsContent>
      ))}
      {controls === "search" && <p role="status" className="text-sm empty:hidden">{status && t(`当前搜索：${status}`, `Current search: ${status}`)}</p>}
    </Tabs>
  );
}

export function DemoTabs() {
  const t = useText();
  const pages = [
    {id:"overview",title:t("概览", "Overview"),detail:t("查看项目最近的更新。", "See recent project updates.")},
    {id:"activity",title:t("活动", "Activity"),detail:t("浏览工作区的操作记录。", "Browse activity in the workspace.")},
    {id:"reports",title:t("报告", "Reports"),detail:t("查看项目报告。", "View project reports.")},
  ];
  const settings = [
    {id:"account",title:t("账号", "Account"),detail:t("修改个人资料和显示名称。", "Edit your profile and display name."),icon:<UserRound aria-hidden="true" />},
    {id:"security",title:t("安全", "Security"),detail:t("管理密码和登录设备。", "Manage your password and signed-in devices."),icon:<KeyRound aria-hidden="true" />},
    {id:"alerts",title:t("通知", "Alerts"),detail:t("选择要接收的提醒。", "Choose which alerts to receive."),icon:<Bell aria-hidden="true" />},
  ];
  const icons = [
    {id:"preview",title:t("预览", "Preview"),detail:t("查看预览内容。", "View the rendered preview."),icon:<Eye aria-hidden="true" />},
    {id:"code",title:t("代码", "Code"),detail:t("切换到代码视图。", "Switch to the code view."),icon:<Code2 aria-hidden="true" />},
  ];
  const withDisabled = pages.map((page) => ({...page,disabled:page.id === "activity"}));

  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ControlExample title={t("胶囊与下划线", "Pill and line")}>
        <TabSet label={t("胶囊选项卡", "Pill tabs")} items={pages} />
        <TabSet label={t("下划线选项卡", "Line tabs")} items={pages} variant="line" />
      </ControlExample>
      <ControlExample title={t("右对齐与禁用", "End alignment and disabled")}>
        <TabSet label={t("右对齐选项卡", "End-aligned tabs")} items={withDisabled} placement="end" />
        <TabSet label={t("下划线禁用示例", "Line tabs with disabled item")} items={withDisabled} variant="line" />
      </ControlExample>
      <ControlExample title={t("图标与纯图标", "Text icons and icon only")}>
        <TabSet label={t("带图标的选项卡", "Tabs with icons")} items={icons} />
        <TabSet label={t("纯图标选项卡", "Icon-only tabs")} items={settings} iconOnly />
      </ControlExample>
      <ControlExample title={t("竖向选项卡", "Vertical tabs")}>
        <TabSet label={t("竖向设置", "Vertical settings")} items={settings} orientation="vertical" />
        <TabSet label={t("竖向下划线", "Vertical line tabs")} items={pages} orientation="vertical" variant="line" />
      </ControlExample>
      <ControlExample title={t("搭配菜单", "With dropdown")}>
        <TabSet label={t("菜单与选项卡", "Menu tabs")} items={pages} variant="line" controls="menu" />
      </ControlExample>
      <ControlExample title={t("搭配输入框和按钮", "With input and button")}>
        <TabSet label={t("搜索与选项卡", "Search tabs")} items={pages.slice(0,2)} controls="search" />
      </ControlExample>
    </div>
  );
}
