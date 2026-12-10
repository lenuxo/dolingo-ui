import { useText } from "@/hooks/use-dolingo-locale";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

function DemoAccordion() {
  const t = useText();
  return (
    <Accordion>
      <AccordionItem value="theme">
        <AccordionTrigger>
          {t("支持深色模式吗？", "Does it support dark mode?")}
        </AccordionTrigger>
        <AccordionContent>
          {t(
            "支持。可用页面顶部的按钮切换主题。",
            "Yes. Use the theme switch in the header.",
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function DemoCollapsible() {
  const t = useText();
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button variant="outline" />}>
        {t("显示或隐藏备注", "Show or hide notes")}{" "}
      </CollapsibleTrigger>
      <CollapsibleContent className="p-3">
        {t("上次保存于昨天。", "Last saved yesterday.")}
      </CollapsibleContent>
    </Collapsible>
  );
}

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

function DemoSeparator() {
  const t = useText();
  return (
    <div className="stack">
      <strong>{t("工作空间", "Workspace")}</strong>
      <Separator />
      <span>{t("个人设置", "Personal settings")}</span>
    </div>
  );
}

export default [
  { id: "accordion", label: "手风琴", Demo: DemoAccordion },
  { id: "collapsible", label: "折叠面板", Demo: DemoCollapsible },
  { id: "resizable", label: "可调面板", Demo: DemoResizable },
  { id: "scroll-area", label: "滚动区域", Demo: DemoScrollArea },
  { id: "separator", label: "分隔线", Demo: DemoSeparator },
];
