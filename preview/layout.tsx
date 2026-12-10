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
  return (
    <Accordion>
      <AccordionItem value="theme">
        <AccordionTrigger>支持深色模式吗？</AccordionTrigger>
        <AccordionContent>支持。可用页面顶部的按钮切换主题。</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function DemoCollapsible() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button variant="outline" />}>
        显示或隐藏备注
      </CollapsibleTrigger>
      <CollapsibleContent className="p-3">上次保存于昨天。</CollapsibleContent>
    </Collapsible>
  );
}

function DemoResizable() {
  return (
    <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
      <ResizablePanel defaultSize="50%">
        <div className="p-4">目录</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel>
        <div className="p-4">内容</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function DemoScrollArea() {
  return (
    <ScrollArea className="h-28 w-full rounded-lg border">
      {Array.from({ length: 12 }, (_, i) => (
        <p className="p-2" key={i}>
          文档 {i + 1}
        </p>
      ))}
    </ScrollArea>
  );
}

function DemoSeparator() {
  return (
    <div className="stack">
      <strong>工作空间</strong>
      <Separator />
      <span>个人设置</span>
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
