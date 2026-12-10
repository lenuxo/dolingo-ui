import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bold,
  Plus,
} from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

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
    </Tabs>
  );
}

function DemoButtonGroup() {
  const t = useText();
  const [n, setN] = useState(100);
  return (
    <ButtonGroup>
      <Button
        variant="outline"
        aria-label={t("缩小", "Zoom out")}
        onClick={() => setN(Math.max(25, n - 25))}
      >
        −
      </Button>
      <ButtonGroupText>{n}%</ButtonGroupText>
      <Button
        variant="outline"
        aria-label={t("放大", "Zoom in")}
        onClick={() => setN(Math.min(200, n + 25))}
      >
        ＋
      </Button>
    </ButtonGroup>
  );
}

function DemoToggle() {
  const t = useText();
  return (
    <Toggle variant="outline" aria-label={t("加粗", "Bold")}>
      <Bold /> {t("加粗", "Bold")}{" "}
    </Toggle>
  );
}

function DemoToggleGroup() {
  const t = useText();
  return (
    <ToggleGroup
      defaultValue={["left"]}
      variant="outline"
      aria-label={t("对齐", "Alignment")}
    >
      <ToggleGroupItem value="left" aria-label={t("左对齐", "Align left")}>
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label={t("居中", "Center")}>
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label={t("右对齐", "Align right")}>
        <AlignRight />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export default [
  { id: "button", label: "按钮", Demo: DemoButton },
  { id: "button-group", label: "按钮组", Demo: DemoButtonGroup },
  { id: "toggle", label: "切换按钮", Demo: DemoToggle },
  { id: "toggle-group", label: "切换组", Demo: DemoToggleGroup },
];
