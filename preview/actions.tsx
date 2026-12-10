import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DemoButtonGroup } from "./button-group";
import { ArrowRight, Plus, Settings2Icon } from "lucide-react";
import { useState } from "react";
import { DemoToggle, DemoToggleGroup } from "./toggle";

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;
const textSizes = ["xs", "sm", "default", "lg"] as const;
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

function DemoButton() {
  const t = useText();
  const [expanded, setExpanded] = useState(false);
  const examples = [
    { id: "variants", title: t("变体与尺寸", "Variants & Sizes") },
    { id: "right", title: t("右侧图标", "Icon Right") },
    { id: "left", title: t("左侧图标", "Icon Left") },
    { id: "icon", title: t("仅图标", "Icon Only") },
    { id: "invalid", title: t("无效状态", "Invalid States") },
  ];
  const labels = {
    default: t("主要", "Default"),
    secondary: t("次要", "Secondary"),
    outline: t("描边", "Outline"),
    ghost: "Ghost",
    destructive: t("危险", "Destructive"),
    link: t("链接", "Link"),
  };
  return (
    <Tabs defaultValue="variants">
      <TabsList
        className="h-auto max-w-full flex-wrap whitespace-normal"
        aria-label={t("按钮示例", "Button examples")}
      >
        {examples.map(({ id, title }) => (
          <TabsTrigger key={id} value={id}>
            {title}
          </TabsTrigger>
        ))}
        <TabsTrigger value="examples">{t("应用示例", "Examples")}</TabsTrigger>
      </TabsList>
      {examples.map(({ id, title }) => {
        const sizes = id === "icon" ? iconSizes : textSizes;
        return (
          <TabsContent
            key={id}
            value={id}
            className="button-matrix"
            tabIndex={0}
            aria-label={title}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">{t("变体", "Variant")}</th>
                  {sizes.map((size, index) => (
                    <th scope="col" key={size}>
                      {size} · {[36, 40, 48, 56][index]} px
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {variants.map((variant) => (
                  <tr key={variant}>
                    <th scope="row">{labels[variant]}</th>
                    {sizes.map((size) => (
                      <td key={size}>
                        <Button
                          variant={variant}
                          size={size}
                          aria-invalid={id === "invalid" ? true : undefined}
                          aria-label={
                            id === "icon"
                              ? `${labels[variant]} · ${size}`
                              : undefined
                          }
                          onClick={() =>
                            toast(
                              id === "invalid"
                                ? t("请检查输入", "Check your input")
                                : `${labels[variant]} · ${size}`,
                            )
                          }
                        >
                          {id === "left" && (
                            <Plus data-icon="inline-start" aria-hidden="true" />
                          )}
                          {id === "icon" ? (
                            <Plus aria-hidden="true" />
                          ) : (
                            labels[variant]
                          )}
                          {id === "right" && (
                            <ArrowRight
                              data-icon="inline-end"
                              aria-hidden="true"
                            />
                          )}
                        </Button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </TabsContent>
        );
      })}
      <TabsContent value="examples" className="grid gap-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={() => toast(t("已取消", "Canceled"))}>{t("取消", "Cancel")}</Button>
          <Button onClick={() => toast(t("已提交", "Submitted"))}>{t("提交", "Submit")}<ArrowRight data-icon="inline-end" aria-hidden="true" /></Button>
          <Button variant="secondary" aria-expanded={expanded} aria-controls="button-example-options" onClick={() => setExpanded(!expanded)}>{t("选项", "Options")}</Button>
          <Button variant="destructive" onClick={() => toast(t("预览删除操作", "Delete action preview"))}>{t("删除", "Delete")}</Button>
          <Button variant="ghost" size="icon" aria-label={t("设置", "Settings")} onClick={() => toast(t("已打开设置", "Settings opened"))}><Settings2Icon aria-hidden="true" /></Button>
          <Button variant="link" render={<a href="https://github.com/lenuxo/dolingo-ui#readme" />} nativeButton={false}>{t("文档", "Documentation")}</Button>
        </div>
        <div id="button-example-options" hidden={!expanded} className="justify-self-start rounded-lg bg-secondary px-3 py-2 text-sm text-secondary-foreground">
          {t("次级信息使用 secondary 表面色。", "Secondary information uses the secondary surface color.")}
        </div>
      </TabsContent>
    </Tabs>
  );
}

export default [
  { id: "button", label: "按钮", Demo: DemoButton },
  { id: "button-group", label: "按钮组", Demo: DemoButtonGroup },
  { id: "toggle", label: "切换按钮", Demo: DemoToggle },
  { id: "toggle-group", label: "切换组", Demo: DemoToggleGroup },
];
