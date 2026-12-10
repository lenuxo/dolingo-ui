import { LinkButton } from "./link-button";
import { useId, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ListChecks, Plus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { useText } from "@/hooks/use-dolingo-locale";
import { CommandSnippet } from "./command-snippet";
import { components } from "./catalog-data";
import { catalogHref, componentHref, guideHref } from "./routes";
import { installCommand, repository, version } from "./site-data";

const defaultSteps = [true, true, false];

function SetupPreview() {
  const t = useText();
  const id = useId();
  const [steps, setSteps] = useState(defaultSteps);
  const labels = [t("创建工作区", "Create a workspace"), t("选择外观", "Choose an appearance"), t("检查设置", "Review settings")];
  const count = steps.filter(Boolean).length;
  const ready = count === steps.length;
  return (
    <section className="home-workbench" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="workbench-label"><span className="workbench-dot" />{t("交互预览", "Interactive preview")}</h2>
      <Card className="workbench-card" aria-label={t("工作区设置示例", "Workspace setup example")}>
        <CardHeader className="workbench-card-header">
          <div className="workbench-symbol"><ListChecks aria-hidden="true" /></div>
          <div className="grid gap-1">
            <CardTitle className="text-xl font-extrabold">{t("工作区设置", "Workspace setup")}</CardTitle>
            <CardDescription>{t("勾选步骤，试试进度条。", "Check a step to update the progress.")}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <div className="flex items-baseline justify-between gap-2 text-sm font-bold">
              <span>{t("完成进度", "Progress")}</span>
              <span className="text-muted-foreground tabular-nums" aria-live="polite">{t(`${count} / ${steps.length} 项`, `${count} of ${steps.length}`)}</span>
            </div>
            <Progress value={count} max={steps.length} aria-label={t("设置进度", "Setup progress")} />
          </div>
          <div className="grid gap-1.5">
            {labels.map((label, index) => (
              <Label key={index} htmlFor={`${id}-${index}`} className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-1 py-1.5 font-semibold text-foreground normal-case tracking-normal">
                <Checkbox id={`${id}-${index}`} checked={steps[index]} onCheckedChange={(checked) => setSteps((current) => current.map((value, i) => i === index ? checked : value))} />
                {label}
              </Label>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap items-center justify-end gap-2 border-t">
          <Button variant="ghost" size="sm" onClick={() => setSteps(defaultSteps)}>{t("重置", "Reset")}</Button>
          <Button size="sm" disabled={!ready} onClick={() => toast.success(t("设置完成", "Setup complete"))}>
            <Check data-icon="inline-start" aria-hidden="true" />{t("完成设置", "Finish setup")}
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}

function FeaturedComponents() {
  const t = useText();
  const [number, setNumber] = useState(64);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");
  const labelId = useId();

  return (
    <section aria-labelledby="featured-title" className="home-featured">
      <div className="section-heading">
        <div>
          <h2 id="featured-title">{t("试用代表组件", "Try the components")}</h2>
          <p>{t("试一次交互，再打开组件页查看完整示例。", "Try an interaction, then open the full set of examples.")}</p>
        </div>
        <LinkButton variant="ghost" href={catalogHref} className="justify-self-start self-end text-[color:var(--dolingo-link-blue)] normal-case tracking-normal">
          {t(`查看全部 ${components.length} 个组件`, `All ${components.length} components`)}<ArrowRight data-icon="inline-end" aria-hidden="true" />
        </LinkButton>
      </div>
      <div className="home-feature-grid">
        <Card size="sm" className="feature-card">
          <CardHeader><a className="feature-title" href={componentHref("button")}><CardTitle>Button</CardTitle><ArrowUpRight aria-hidden="true" /></a><CardDescription>{t("变体、尺寸与按压反馈。", "Variants, sizes, and tactile feedback.")}</CardDescription></CardHeader>
          <CardContent className="feature-playground">
            <Button size="sm" onClick={() => toast.success(t("已新增项目", "Item added"))}><Plus data-icon="inline-start" aria-hidden="true" />{t("新增", "Add item")}</Button>
            <Button variant="secondary" size="sm" onClick={() => toast(t("已保存草稿", "Draft saved"))}>{t("保存草稿", "Save draft")}</Button>
          </CardContent>
        </Card>
        <Card size="sm" className="feature-card">
          <CardHeader><a className="feature-title" href={componentHref("slider")}><CardTitle>Slider</CardTitle><ArrowUpRight aria-hidden="true" /></a><CardDescription>{t("用鼠标或方向键调整数值。", "Adjust a value with a pointer or arrow keys.")}</CardDescription></CardHeader>
          <CardContent className="feature-playground">
            <div className="grid w-full gap-2.5">
              <div className="flex items-center justify-between text-sm font-semibold"><span>{t("预览缩放", "Preview zoom")}</span><span className="tabular-nums text-muted-foreground">{number}%</span></div>
              <Slider aria-label={t("预览缩放", "Preview zoom")} value={[number]} onValueChange={(value) => setNumber(Array.isArray(value) ? value[0] : value)} />
            </div>
          </CardContent>
        </Card>
        <Card size="sm" className="feature-card">
          <CardHeader><a className="feature-title" href={componentHref("dialog")}><CardTitle>Dialog</CardTitle><ArrowUpRight aria-hidden="true" /></a><CardDescription>{t("带键盘焦点管理的表单弹窗。", "A form dialog with managed keyboard focus.")}</CardDescription></CardHeader>
          <CardContent className="feature-playground">
            <Dialog onOpenChange={(open) => { if (open) setName(saved); }}>
              <DialogTrigger render={<Button variant="outline" size="sm" />}>{t("编辑名称", "Edit label")}</DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>{t("编辑名称", "Edit label")}</DialogTitle><DialogDescription>{t("给这条预览记录起个名字。", "Give this preview item a name.")}</DialogDescription></DialogHeader>
                <div className="grid gap-2 px-4"><Label htmlFor={labelId}>{t("名称", "Label")}</Label><Input id={labelId} value={name} onChange={(event) => setName(event.target.value)} /></div>
                <DialogFooter>
                  <DialogClose render={<Button variant="ghost" />}>{t("取消", "Cancel")}</DialogClose>
                  <DialogClose render={<Button disabled={!name.trim()} onClick={() => setSaved(name.trim())} />}>{t("保存", "Save")}</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            {saved && <Badge variant="secondary" className="max-w-full break-all text-wrap">{saved}</Badge>}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default function Home() {
  const t = useText();
  return (
    <div className="site-bound home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <a className="home-release" href={`${repository}/releases/tag/${version}`}><Badge variant="secondary">{version}</Badge><span>{t("开源组件库", "Open-source React UI")}</span><ArrowUpRight className="size-3.5" aria-hidden="true" /></a>
          <h1 id="home-title">{t("有趣好用的", "React components")}<br/><span>{t("React 组件库。", "with a playful edge.")}</span></h1>
          <p className="home-summary">{t(`${components.length} 个基于 shadcn 的组件，支持亮暗主题。按需安装，源码留在你的项目里。`, `${components.length} shadcn components with light and dark themes. Install what you need and keep the source in your project.`)}</p>
          <div className="home-actions">
            <LinkButton href={catalogHref}>{t("浏览组件", "Browse components")}<ArrowRight data-icon="inline-end" aria-hidden="true" /></LinkButton>
            <LinkButton variant="outline" href={guideHref()}>{t("接入指南", "Installation guide")}</LinkButton>
          </div>
          <div className="home-quick">
            <h2>{t("快速安装", "Quick install")}</h2>
            <CommandSnippet command={installCommand("button")} label={t(" Button 安装命令", "Button install command")} />
            <p>{t("第一次使用？", "First time?")} <a className="site-text-link" href={guideHref("registry")}>{t("配置 @dolingo registry", "Configure the @dolingo registry")}<ArrowDownRight aria-hidden="true" className="inline size-3.5 align-text-bottom" /></a></p>
          </div>
        </div>
        <SetupPreview />
      </section>
      <FeaturedComponents />
    </div>
  );
}
