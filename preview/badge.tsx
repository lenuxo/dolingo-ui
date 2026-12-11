import { ArrowUpRight, Check, LoaderCircle, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const colors = [
  { names: ["蓝色", "Blue"], classes: "border-[color:var(--dolingo-selection-border)] bg-muted text-[color:var(--dolingo-link-blue)]" },
  { names: ["绿色", "Green"], classes: "bg-accent text-accent-foreground" },
  { names: ["天蓝", "Sky"], classes: "bg-secondary text-secondary-foreground" },
  { names: ["紫色", "Purple"], classes: "bg-purple-50 text-purple-800 dark:bg-purple-950 dark:text-purple-200" },
  { names: ["红色", "Red"], classes: "bg-destructive/10 text-destructive dark:bg-destructive/15" },
];

export function DemoBadge() {
  const t = useText();
  const variants = [
    { variant: "default", label: t("默认", "Default") },
    { variant: "secondary", label: t("次要", "Secondary") },
    { variant: "destructive", label: t("危险", "Destructive") },
    { variant: "outline", label: t("描边", "Outline") },
    { variant: "ghost", label: t("幽灵", "Ghost") },
    { variant: "link", label: t("链接", "Link") },
  ] as const;

  return (
    <div className="grid w-full min-w-0 gap-6">
      <ControlExample title={t("变体", "Variants")}>
        <div className="flex flex-wrap items-center gap-2">
          {variants.map(({ variant, label }) => <Badge key={variant} variant={variant}>{label}</Badge>)}
        </div>
      </ControlExample>
      <ControlExample title={t("左侧图标", "Icon Left")}>
        <div className="flex flex-wrap items-center gap-2">
          {variants.map(({ variant, label }) => (
            <Badge key={variant} variant={variant}><Tag aria-hidden="true" data-icon="inline-start" />{label}</Badge>
          ))}
        </div>
      </ControlExample>
      <ControlExample title={t("右侧图标", "Icon Right")}>
        <div className="flex flex-wrap items-center gap-2">
          {variants.map(({ variant, label }) => (
            <Badge key={variant} variant={variant}>{label}<Check aria-hidden="true" data-icon="inline-end" /></Badge>
          ))}
        </div>
      </ControlExample>
      <div className="grid gap-6 sm:grid-cols-2">
        <ControlExample title={t("加载图标", "With Spinner")}>
          <Badge variant="secondary">
            <LoaderCircle aria-hidden="true" data-icon="inline-start" className="animate-spin motion-reduce:animate-none" />
            {t("同步中", "Syncing")}
          </Badge>
        </ControlExample>
        <ControlExample title={t("链接渲染", "As a Link")}>
          <Badge variant="link" render={<a href="#/components/badge?section=badge-colors" />}>
            {t("查看自定义色", "View custom colors")}
            <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
          </Badge>
        </ControlExample>
      </div>
      <ControlExample title={t("长文本", "Long Text")}>
        <Badge variant="outline" className="max-w-68">
          {t("这条较长的标签会在空间不足时自动换行", "A longer label that wraps when space is limited")}
        </Badge>
      </ControlExample>
      <div id="badge-colors" className="scroll-mt-6">
        <ControlExample title={t("自定义颜色", "Custom Colors")}>
          <div className="flex flex-wrap items-center gap-2">
            {colors.map(({ names: [zh, en], classes }) => (
              <Badge key={en} variant="ghost" className={classes}>{t(zh, en)}</Badge>
            ))}
          </div>
        </ControlExample>
      </div>
    </div>
  );
}
