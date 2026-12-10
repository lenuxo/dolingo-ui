import { useText } from "@/hooks/use-dolingo-locale";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import { AlignCenter, AlignLeft, AlignRight, Bold } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function DemoButton() {
  const t = useText();
  return (
    <>
      <Button onClick={() => toast.success(t("更改已保存", "Changes saved"))}>
        {t("保存更改", "Save changes")}
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast(t("已创建副本", "Copy created"))}
      >
        {t("创建副本", "Duplicate")}
      </Button>
      <Button
        variant="outline"
        onClick={() => toast(t("已创建草稿", "Draft created"))}
      >
        {t("存为草稿", "Save draft")}{" "}
      </Button>
    </>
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
