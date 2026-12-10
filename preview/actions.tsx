import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import { AlignCenter, AlignLeft, AlignRight, Bold } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function DemoButton() {
  return (
    <>
      <Button onClick={() => toast.success("更改已保存")}>保存更改</Button>
      <Button variant="outline" onClick={() => toast("已创建草稿")}>
        存为草稿
      </Button>
    </>
  );
}

function DemoButtonGroup() {
  const [n, setN] = useState(100);
  return (
    <ButtonGroup>
      <Button
        variant="outline"
        aria-label="缩小"
        onClick={() => setN(Math.max(25, n - 25))}
      >
        −
      </Button>
      <ButtonGroupText>{n}%</ButtonGroupText>
      <Button
        variant="outline"
        aria-label="放大"
        onClick={() => setN(Math.min(200, n + 25))}
      >
        ＋
      </Button>
    </ButtonGroup>
  );
}

function DemoToggle() {
  return (
    <Toggle variant="outline" aria-label="加粗">
      <Bold /> 加粗
    </Toggle>
  );
}

function DemoToggleGroup() {
  return (
    <ToggleGroup defaultValue={["left"]} variant="outline" aria-label="对齐">
      <ToggleGroupItem value="left" aria-label="左对齐">
        <AlignLeft />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="居中">
        <AlignCenter />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="右对齐">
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
