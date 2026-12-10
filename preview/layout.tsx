import { useText } from "@/hooks/use-dolingo-locale";
import { DemoAccordion, DemoCollapsible } from "./disclosure";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DemoSeparator } from "./separator";

function DemoResizable() {
  const t = useText();
  return (
    <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
      <ResizablePanel defaultSize="50%">
        <div className="p-4">{t("目录", "Contents")}</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel>
        <div className="p-4">{t("内容", "Content")}</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function DemoScrollArea() {
  const t = useText();
  return (
    <ScrollArea className="h-28 w-full rounded-lg border">
      {Array.from({ length: 12 }, (_, i) => (
        <p className="p-2" key={i}>
          {t("文档", "Document")} {i + 1}
        </p>
      ))}
    </ScrollArea>
  );
}

export default [
  { id: "accordion", label: "手风琴", Demo: DemoAccordion },
  { id: "collapsible", label: "折叠面板", Demo: DemoCollapsible },
  { id: "resizable", label: "可调面板", Demo: DemoResizable },
  { id: "scroll-area", label: "滚动区域", Demo: DemoScrollArea },
  { id: "separator", label: "分隔线", Demo: DemoSeparator },
];
