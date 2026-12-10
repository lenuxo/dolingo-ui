import { useId, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, FileText, Folder } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

type AccordionEntry = {
  id: string;
  title: string;
  body: ReactNode;
  disabled?: boolean;
};

function ExampleItems({ entries, separated }: { entries: AccordionEntry[]; separated?: boolean }) {
  return entries.map(({ id, title, body, disabled }) => (
    <AccordionItem
      key={id}
      value={id}
      disabled={disabled}
      className={separated ? "overflow-hidden rounded-[14px] border-2 border-border" : undefined}
    >
      <AccordionTrigger>{title}</AccordionTrigger>
      <AccordionContent>{body}</AccordionContent>
    </AccordionItem>
  ));
}

export function DemoAccordion() {
  const t = useText();
  const entries = [
    {
      id: "theme", title: t("在哪里切换主题？", "Where do I change the theme?"),
      body: t("使用页面右上角的主题按钮切换浅色和深色模式。", "Use the theme button at the top of the page to switch between light and dark mode."),
    },
    {
      id: "language", title: t("可以切换语言吗？", "Can I change the language?"),
      body: t("在页眉切换语言，目录会记住你的选择。", "Switch languages in the header. The gallery remembers your choice."),
    },
    {
      id: "install", title: t("怎样安装单个组件？", "How do I install one component?"),
      body: t("复制示例下方的安装命令，在你的项目根目录运行。", "Copy the install command below the demo and run it from your project root."),
    },
  ];
  const multipleEntries = [
    {
      id: "designer", title: t("怎样在团队项目里共享组件外观，同时保留每个产品自己的主题？", "How can teams share component styles while keeping a separate theme for each product?"),
      body: t("共享组件源文件，并在各产品里维护自己的主题变量。", "Share the component source and define the theme variables in each product."),
    },
    {
      id: "developer", title: t("怎样在改动之前确认组件支持键盘导航和两种配色？", "How can I verify keyboard navigation and both color modes before making a change?"),
      body: t("用 Tab 聚焦标题，按空格或回车展开，再切换页面主题。", "Focus a heading with Tab, press Space or Enter to expand it, then switch the page theme."),
    },
  ];

  return (
    <div className="grid w-full min-w-0 items-start gap-6 lg:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}>
        <Accordion><ExampleItems entries={entries} /></Accordion>
      </ControlExample>
      <ControlExample title={t("同时展开多项", "Multiple")}>
        <Accordion multiple><ExampleItems entries={multipleEntries} /></Accordion>
      </ControlExample>
      <ControlExample title={t("独立边框", "With Borders")}>
        <Accordion className="gap-2 overflow-visible rounded-none border-0">
          <ExampleItems entries={entries} separated />
        </Accordion>
      </ControlExample>
      <ControlExample title={t("含禁用项", "With Disabled")}>
        <Accordion>
          <ExampleItems entries={[entries[0], { ...entries[1], disabled: true }, entries[2]]} />
        </Accordion>
      </ControlExample>
      <ControlExample title={t("卡片内", "In Card")}>
        <Card size="sm">
          <CardHeader><CardTitle>{t("项目入门", "Project setup")}</CardTitle></CardHeader>
          <CardContent>
            <Accordion defaultValue={["registry"]}>
              <AccordionItem value="registry">
                <AccordionTrigger>{t("添加组件目录", "Add the component registry")}</AccordionTrigger>
                <AccordionContent>
                  <p>{t("在项目的组件配置中添加 Dolingo registry，再安装所需组件。", "Add the Dolingo registry to your component configuration, then install the components you need.")}</p>
                  <p><a href={t("https://github.com/lenuxo/dolingo-ui/blob/main/README.zh-CN.md#安装", "https://github.com/lenuxo/dolingo-ui/blob/main/README.md#install")}>{t("打开安装指南", "Open the install guide")}</a></p>
                </AccordionContent>
              </AccordionItem>
              <ExampleItems entries={[entries[2]]} />
            </Accordion>
          </CardContent>
        </Card>
      </ControlExample>
    </div>
  );
}

function FolderBranch({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Collapsible>
      <CollapsibleTrigger
        render={<Button variant="ghost" size="sm" />}
        className="group/folder w-full min-w-0 justify-start gap-2 px-2 text-start text-sm normal-case tracking-normal"
      >
        <ChevronRight aria-hidden="true" className="transition-transform group-data-[panel-open]/folder:rotate-90 motion-reduce:transition-none" />
        <Folder aria-hidden="true" className="text-primary" />
        <span className="truncate">{name}</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="ms-4 my-1 grid gap-1 border-s ps-2">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function FileRow({ name }: { name: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground">
      <FileText aria-hidden="true" className="size-4 shrink-0" />
      <span className="wrap-anywhere">{name}</span>
    </div>
  );
}

function CornerSettings() {
  const t = useText();
  const id = useId();
  const [top, setTop] = useState("16");
  const [bottom, setBottom] = useState("32");
  const topRadius = Math.min(48, Math.max(0, Number(top)));
  const bottomRadius = Math.min(48, Math.max(0, Number(bottom)));

  return (
    <Collapsible defaultOpen className="rounded-[18px] border-2 border-border bg-card">
      <div className="flex items-center justify-between gap-2 p-3">
        <p className="ps-1 text-sm font-bold">{t("边角圆度", "Corner radius")}</p>
        <CollapsibleTrigger
          render={<Button variant="outline" size="icon-sm" />}
          aria-label={t("切换圆角设置", "Toggle corner settings")}
          className="group/settings"
        >
          <ChevronDown aria-hidden="true" className="transition-transform group-data-[panel-open]/settings:rotate-180 motion-reduce:transition-none" />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent keepMounted>
        <div className="grid gap-3 border-t-2 p-4 sm:grid-cols-[minmax(0,1fr)_5rem] sm:items-center">
          <div className="grid grid-cols-2 gap-3">
            <div className="grid min-w-0 gap-1.5">
              <Label htmlFor={id + "-top"}>{t("上边角", "Top corners")}</Label>
              <Input id={id + "-top"} type="number" min={0} max={48} value={top} onChange={(event) => setTop(event.target.value)} />
            </div>
            <div className="grid min-w-0 gap-1.5">
              <Label htmlFor={id + "-bottom"}>{t("下边角", "Bottom corners")}</Label>
              <Input id={id + "-bottom"} type="number" min={0} max={48} value={bottom} onChange={(event) => setBottom(event.target.value)} />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="h-16 w-20 justify-self-center border-2 border-primary bg-accent"
            style={{ borderRadius: `${topRadius}px ${topRadius}px ${bottomRadius}px ${bottomRadius}px` }}
          />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function DemoCollapsible() {
  const t = useText();
  return (
    <div className="grid w-full min-w-0 items-start gap-6 md:grid-cols-2">
      <ControlExample title={t("文件树", "File Tree")}>
        <Card size="sm">
          <CardContent>
            <Tabs defaultValue="explorer">
              <TabsList>
                <TabsTrigger value="explorer">{t("资源管理器", "Explorer")}</TabsTrigger>
                <TabsTrigger value="outline">{t("大纲", "Outline")}</TabsTrigger>
              </TabsList>
              <TabsContent value="explorer" className="grid gap-1">
                <FolderBranch name={t("组件", "Components")}>
                  <FolderBranch name={t("界面组件", "UI")}>
                    <FileRow name="badge.tsx" />
                    <FileRow name="accordion.tsx" />
                  </FolderBranch>
                  <FileRow name="navigation.tsx" />
                </FolderBranch>
                <FolderBranch name={t("文档", "Docs")}>
                  <FileRow name="theme.md" />
                </FolderBranch>
                <FileRow name="README.md" />
              </TabsContent>
              <TabsContent value="outline" className="p-2">
                <FolderBranch name={t("组件目录", "Component index")}>
                  <FileRow name={t("状态标签", "Status labels")} />
                  <FileRow name={t("内容展开", "Content disclosure")} />
                </FolderBranch>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </ControlExample>
      <ControlExample title={t("设置", "Settings")}>
        <CornerSettings />
      </ControlExample>
    </div>
  );
}
