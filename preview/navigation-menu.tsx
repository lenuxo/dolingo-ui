import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useText } from "@/hooks/use-dolingo-locale";
import { BookOpenIcon, Code2Icon, PaletteIcon } from "lucide-react";
import { ControlExample } from "./control-example";

const repository = "https://github.com/lenuxo/dolingo-ui";

export function DemoNavigationMenu() {
  const t = useText();
  const startLinks = [
    [t("组件预览", "Component gallery"), t("浏览组件并试用交互。", "Browse the components and try their interactions."), "#/components"],
    [t("安装组件", "Install components"), t("配置 registry 并安装所需组件。", "Configure the registry and add the components you need."), "#/guide?section=install"],
    [t("更新记录", "Release notes"), t("查看每个版本的变更。", "See what changed in each version."), `${repository}/releases`],
  ];
  const components = [
    [t("原生选择框", "Native Select"), t("保留设备原生选项列表。", "Use the device’s native option picker."), "native-select"],
    [t("日历", "Calendar"), t("选择单个日期或日期范围。", "Choose a date or a date range."), "calendar"],
    [t("标记", "Marker"), t("显示活动记录和处理中状态。", "Show activity updates and in-progress states."), "marker"],
    [t("导航菜单", "Navigation Menu"), t("组织导航入口与分组链接。", "Organize top-level and grouped links."), "navigation-menu"],
  ];
  const iconLinks = [
    [BookOpenIcon, t("使用指南", "Guide"), "#/guide?section=install"],
    [PaletteIcon, t("主题设置", "Theme setup"), "#/guide?section=theme"],
    [Code2Icon, t("源码", "Source"), `${repository}/tree/main/src/components/ui`],
  ] as const;

  return (
    <ControlExample title={t("基础", "Basic")}>
      <NavigationMenu aria-label={t("组件导航示例", "Example component navigation")}>
        <NavigationMenuList className="flex-wrap justify-start gap-y-1">
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("快速开始", "Getting started")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-md max-w-[calc(100vw-3rem)] gap-1">
                {startLinks.map(([label, summary, href]) => (
                  <li key={href}>
                    <NavigationMenuLink closeOnClick href={href} className="flex-col items-start">
                      {label}
                      <span className="font-normal text-muted-foreground">{summary}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("组件", "Components")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-lg max-w-[calc(100vw-3rem)] gap-1 min-[600px]:grid-cols-2">
                {components.map(([label, summary, id]) => (
                  <li key={id}>
                    <NavigationMenuLink closeOnClick href={`${repository}/blob/main/src/components/ui/${id}.tsx`} className="flex-col items-start">
                      {label}
                      <span className="font-normal text-muted-foreground">{summary}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>{t("图标链接", "With icons")}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-52 max-w-[calc(100vw-3rem)] gap-1">
                {iconLinks.map(([Icon, label, href]) => (
                  <li key={href}>
                    <NavigationMenuLink closeOnClick href={href}><Icon aria-hidden="true" />{label}</NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href={`${repository}#readme`} className="px-4.5 py-2">
              {t("文档", "Documentation")}
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </ControlExample>
  );
}
