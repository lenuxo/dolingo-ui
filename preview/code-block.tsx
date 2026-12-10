import { useEffect, useState } from "react";
import { TerminalIcon, FileCodeIcon, RotateCcwIcon } from "lucide-react";
import { useText } from "@/hooks/use-dolingo-locale";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock, type CodeBlockProps } from "@/components/ui/code-block";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ControlExample } from "./control-example";

const terminal = `$ pnpm build
✓ Checked 57 registry entries
✓ Rendered the component gallery
✓ Wrote dist-preview/index.html`;
const error = `Error: The config could not be loaded from /projects/gallery/config/component-registry.json. Check the file path and try the build again.
  at loadRegistry (src/registry.ts:14:8)
  at buildGallery (src/build.ts:22:5)`;
const component = `import { Button } from "@/components/ui/button"

export function SaveAction({ ready }: { ready: boolean }) {
  return (
    <Button variant="secondary" disabled={!ready}>
      Save changes
    </Button>
  )
}`;
const diff = `export function StatusLabel() {
  return <span>Draft</span>
  return <span className="text-accent-foreground">Published and ready to share</span>
}`;
const json = `{
  "name": "component-gallery",
  "private": true,
  "scripts": { "build": "vite build" }
}`;
const css = `@import "tailwindcss";
:root {
  --example-radius: 1rem;
}`;
const python = `def count_components(items):
    return sum(item["published"] for item in items)`;
const ansi = "$ pnpm test\n\u001b[32m✓\u001b[39m tokens.test.ts\n\u001b[31m✗\u001b[39m keyboard.test.ts\n\u001b[1mTests: 1 passed, 1 failed\u001b[0m";
const logs = Array.from({ length: 18 }, (_, i) => `${String(i + 1).padStart(2, "0")}  GET /registry/items   200   ${i + 9}ms`).join("\n");
const guide = Array.from({ length: 4 }, (_, i) => `// ${i + 1}. Queue an update\nawait queue.publish({\n  item: "button",\n  priority: ${i + 1},\n})`).join("\n\n");

function StreamingCode() {
  const t = useText();
  const [shown, setShown] = useState(component.length);

  useEffect(() => {
    if (shown >= component.length) return;
    const timer = setTimeout(() => setShown((count) => count + 11), 38);
    return () => clearTimeout(timer);
  }, [shown]);

  return (
    <div className="grid min-w-0 gap-2">
      <CodeBlock code={component.slice(0, shown)} title="save-action.tsx" language="tsx" copy wrap />
      <Button variant="outline" size="xs" className="justify-self-start" onClick={() => setShown(0)} disabled={shown < component.length}>
        <RotateCcwIcon data-icon="inline-start" aria-hidden="true" />{t("重播", "Replay")}
      </Button>
    </div>
  );
}

export function DemoCodeBlock() {
  const t = useText();
  const showcase: Array<[title: string, props: CodeBlockProps]> = [
    [t("纯文本", "Plain"), { code: terminal }],
    [t("自动换行", "Wrap"), { code: error, defaultWrap: true }],
    [t("行号", "Line Numbers"), { code: component, showLineNumbers: true }],
    [t("终端标题", "Terminal Header"), { code: terminal, title: t("终端", "Terminal"), headerIcon: <TerminalIcon />, copy: true }],
    [t("操作按钮", "Actions"), { code: component, title: "src/save-action.tsx", wrapToggle: true, downloadName: "save-action.tsx", copy: true }],
    [t("错误", "Destructive"), { code: error, title: t("构建失败", "Build failed"), variant: "destructive", copy: true, wrap: true }],
    [t("差异", "Diff"), { code: diff, title: "src/status-label.tsx", lineStates: { 2: "removed", 3: "added" }, showLineNumbers: true, wrap: true }],
    [t("高亮指定行", "Highlighted Lines"), { code: component, lineStates: { 5: "highlighted", 6: "highlighted" } }],
    [t("固定最大高度", "Max Height"), { code: logs, title: t("访问日志", "Request log"), maxHeight: 160, copy: true }],
    [t("展开更多", "Show More"), { code: guide, title: "src/publish.ts", language: "ts", showLineNumbers: true, collapsedHeight: 138, copy: true }],
    [t("展开与最大高度", "Show More with Max Height"), { code: logs, title: "access.log", collapsedHeight: 100, maxHeight: 220, copy: true }],
    [t("语法高亮", "Syntax Highlighting"), { code: component, title: "src/save-action.tsx", language: "tsx", headerIcon: <FileCodeIcon />, copy: true, wrap: true }],
    [t("空内容", "Empty"), { code: "" }],
    [t("紧凑尺寸", "Small"), { code: terminal, title: "pnpm build", size: "sm", headerIcon: <TerminalIcon />, copy: true }],
    [t("紧凑错误", "Small Destructive"), { code: error, size: "sm", variant: "destructive", wrap: true }],
    [t("换行与行号", "Wrap and Line Numbers"), { code: error, title: "build.log", wrap: true, showLineNumbers: true }],
    [t("起始行号", "Start Line"), { code: component, title: "src/save-action.tsx", showLineNumbers: true, startLine: 42 }],
    [t("差异、换行与高亮", "Diff, Wrap and Highlighting"), { code: diff, title: "src/status-label.tsx", language: "tsx", wrap: true, showLineNumbers: true, lineStates: { 1: "highlighted", 2: "removed", 3: "added" } }],
  ];

  return (
    <Tabs defaultValue="display" className="min-w-0">
      <TabsList aria-label={t("代码块示例", "Code block examples")} className="h-auto max-w-full flex-wrap whitespace-normal">
        <TabsTrigger value="display">{t("显示与操作", "Display & actions")}</TabsTrigger>
        <TabsTrigger value="formats">{t("格式与语言", "Formats & languages")}</TabsTrigger>
        <TabsTrigger value="compositions">{t("组件组合", "Compositions")}</TabsTrigger>
      </TabsList>
      <TabsContent value="display" className="mt-3 grid min-w-0 gap-6 lg:grid-cols-2">
        {showcase.map(([label, props]) => <ControlExample key={label} title={label}><CodeBlock {...props} /></ControlExample>)}
      </TabsContent>
      <TabsContent value="formats" className="mt-3 grid min-w-0 gap-6 lg:grid-cols-2">
        <ControlExample title={t("多种语言", "Languages")}>
          <CodeBlock code={json} title="package.json" language="json" copy wrap />
          <CodeBlock code={css} title="src/theme.css" language="css" copy wrap />
          <CodeBlock code={python} title="scripts/report.py" language="python" copy wrap />
          <CodeBlock code="Supported themes are light and dark." title="notes.txt" language="example-unknown" />
        </ControlExample>
        <ControlExample title="ANSI">
          <CodeBlock code={ansi} title={t("测试输出", "Test output")} ansi copy />
        </ControlExample>
        <ControlExample title={t("标题组合", "Header Edges")}>
          <CodeBlock code="console.log('Ready')" title={t("只有标题", "Title only")} />
          <CodeBlock code="pnpm build" copy />
          <CodeBlock code="export default function Page() {}" title="apps/docs/src/registry/examples/components/interaction/selection/preview/page.tsx" headerIcon={<FileCodeIcon />} copy wrap />
        </ControlExample>
        <ControlExample title={t("单行与空内容", "Single Line and Empty")}>
          <CodeBlock code="pnpm dlx shadcn@latest add @dolingo/code-block" title="Install" copy wrap />
          <CodeBlock code="" title="output.log" copy />
          <CodeBlock code="pnpm dev" size="sm" />
        </ControlExample>
        <ControlExample title={t("紧凑组合", "Small Combinations")}>
          <CodeBlock code={diff} title="src/status-label.tsx" size="sm" showLineNumbers lineStates={{ 2: "removed", 3: "added" }} wrap copy />
          <CodeBlock code={component} size="sm" language="tsx" showLineNumbers wrap />
        </ControlExample>
        <ControlExample title="RTL">
          <div dir="rtl" className="grid min-w-0 gap-2">
            <p lang="ar" className="text-sm">أضف هذا الملف إلى مشروعك.</p>
            <CodeBlock code={component} title="src/save-action.tsx" language="tsx" copy wrap />
          </div>
        </ControlExample>
      </TabsContent>
      <TabsContent value="compositions" className="mt-3 grid min-w-0 gap-6 lg:grid-cols-2">
        <ControlExample title={t("构建日志", "Trace")}>
          <Accordion defaultValue={["build"]}>
            <AccordionItem value="build">
              <AccordionTrigger>{t("运行构建", "Build completed")}</AccordionTrigger>
              <AccordionContent><CodeBlock code={terminal} size="sm" wrap /></AccordionContent>
            </AccordionItem>
            <AccordionItem value="error">
              <AccordionTrigger>{t("校验未通过", "Validation failed")}</AccordionTrigger>
              <AccordionContent><CodeBlock code={error} variant="destructive" size="sm" wrap /></AccordionContent>
            </AccordionItem>
          </Accordion>
        </ControlExample>
        <ControlExample title={t("排版与 Markdown", "Typeset & Markdown")}>
          <p className="text-sm text-muted-foreground">{t("将下面的源码保存为", "Save this snippet as")} <code className="rounded-md bg-muted px-1.5 py-1">save-action.tsx</code>{t("。", ".")}</p>
          <CodeBlock code={component} title="tsx" language="tsx" copy wrap />
          <p className="text-sm text-muted-foreground">{t("然后运行构建。", "Then run your build.")}</p>
          <CodeBlock code="pnpm build" title="bash" copy size="sm" />
        </ControlExample>
        <ControlExample title={t("流式输出", "Streaming")}><StreamingCode /></ControlExample>
        <ControlExample title={t("卡片与对话框", "Card and Dialog")}>
          <Card size="sm" className="border">
            <CardHeader>
              <CardTitle>{t("组件安装", "Install the component")}</CardTitle>
              <CardDescription>{t("从 Dolingo registry 安装代码块。", "Add the code block from the Dolingo registry.")}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <CodeBlock code="pnpm dlx shadcn@latest add @dolingo/code-block" size="sm" title={t("终端", "Terminal")} copy wrap />
              <Dialog>
                <DialogTrigger render={<Button variant="outline" size="xs" className="justify-self-start" />}>{t("查看源码示例", "View source example")}</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t("按钮源码示例", "Button source example")}</DialogTitle>
                    <DialogDescription>{t("带禁用状态的次要按钮。", "A secondary button with a disabled state.")}</DialogDescription>
                  </DialogHeader>
                  <CodeBlock code={component} title="src/save-action.tsx" language="tsx" wrap showLineNumbers copy />
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </ControlExample>
        <ControlExample title={t("对话回复", "Chat Answer")}>
          <p className="rounded-xl bg-muted px-3 py-2 text-sm">{t("如何添加保存按钮？", "How do I add a Save button?")}</p>
          <p className="text-sm">{t("可以从这个组件开始。", "Start with this component.")}</p>
          <CodeBlock code={component} title="src/save-action.tsx" language="tsx" copy wrap />
        </ControlExample>
        <ControlExample title={t("文件选项卡", "File Tabs")}>
          <Tabs defaultValue="component">
            <TabsList aria-label={t("示例文件", "Example files")}>
              <TabsTrigger value="component">save-action.tsx</TabsTrigger>
              <TabsTrigger value="package">package.json</TabsTrigger>
            </TabsList>
            <TabsContent value="component"><CodeBlock code={component} language="tsx" copy wrap /></TabsContent>
            <TabsContent value="package"><CodeBlock code={json} language="json" copy wrap /></TabsContent>
          </Tabs>
        </ControlExample>
      </TabsContent>
    </Tabs>
  );
}
