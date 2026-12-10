import { Fragment, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

export function DemoSeparator() {
  const t = useText();
  const [destination, setDestination] = useState("settings");
  const menu = [
    { id: "settings", name: t("设置", "Settings"), details: t("管理工作区偏好。", "Manage workspace preferences.") },
    { id: "account", name: t("账号", "Account"), details: t("查看个人资料和安全选项。", "Review your profile and security options.") },
    { id: "help", name: t("帮助", "Help"), details: t("查找文档与支持。", "Find documentation and support.") },
  ];
  const settings = [
    { label: t("项目", "Project"), value: t("每周简报", "Weekly brief") },
    { label: t("版本", "Version"), value: "2.4" },
    { label: t("可见性", "Visibility"), value: t("工作区", "Workspace") },
  ];
  const links = [
    { label: t("目录", "Gallery"), href: "#/components" },
    { label: t("文档", "Docs"), href: "https://github.com/lenuxo/dolingo-ui#readme" },
    { label: t("源码", "Source"), href: "https://github.com/lenuxo/dolingo-ui/tree/main/src/components/ui" },
  ];

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:grid-cols-2">
      <ControlExample title={t("水平", "Horizontal")}>
        <div className="grid gap-3 rounded-[18px] border p-4 text-sm">
          <strong>{t("工作区", "Workspace")}</strong>
          <Separator />
          <p className="text-muted-foreground">{t("共享文件和团队访问权限。", "Shared files and team access.")}</p>
        </div>
      </ControlExample>
      <ControlExample title={t("垂直", "Vertical")}>
        <nav aria-label={t("组件资源", "Component resources")} className="flex min-h-9 flex-wrap items-center gap-2 text-sm font-bold">
          {links.map(({ label, href }, index) => (
            <Fragment key={href}>
              {index > 0 && <Separator orientation="vertical" decorative />}
              <a href={href} className="rounded-sm px-2 py-1 text-primary underline-offset-4 hover:underline">{label}</a>
            </Fragment>
          ))}
        </nav>
      </ControlExample>
      <ControlExample title={t("竖排菜单", "Vertical Menu")}>
        <div className="grid rounded-[18px] border p-2">
          {menu.map(({ id, name, details }, index) => (
            <Fragment key={id}>
              {index > 0 && <Separator decorative />}
              <Button
                variant="ghost"
                size="sm"
                className="h-auto min-h-10 justify-between gap-2 px-3 py-2 text-start text-sm normal-case"
                aria-pressed={destination === id}
                onClick={() => setDestination(id)}
              >
                <span>{name}</span>
                {destination === id && <span className="min-w-0 whitespace-normal text-end text-xs font-medium text-muted-foreground">{details}</span>}
              </Button>
            </Fragment>
          ))}
        </div>
      </ControlExample>
      <ControlExample title={t("在列表中", "In List")}>
        <dl className="rounded-[18px] border px-4 text-sm">
          {settings.map(({ label, value }, index) => (
            <div key={label} className="relative flex min-w-0 justify-between gap-2 py-3">
              <dt className="font-bold">{label}</dt>
              <dd className="text-end text-muted-foreground">
                {value}
                {index < settings.length - 1 && <Separator className="absolute inset-x-0 bottom-0" decorative />}
              </dd>
            </div>
          ))}
        </dl>
      </ControlExample>
    </div>
  );
}
