import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Download, Expand, Shuffle, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { SiteMascot } from "./site-mascot";
import { LinkButton } from "./link-button";
import { brandHref, tokensHref, componentHref } from "./routes";
import { repository } from "./site-data";
import { defaultPalettes } from "./site-theme";
import { type Asset, downloadPNG, downloadSVG, logos } from "./brand-assets";
import { Switch } from "@/components/ui/switch";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LogoCode } from "./logo-demo";
import { Doo } from "@/components/ui/doo";
import { type Scene, groups, mascot, scenes } from "./doo-scenes";
import { LessonPlayground } from "./doo-lesson-demo";
import { DooPlayground } from "./doo-demo";
import "./brand.css";

const colors = [
  ["品牌绿", "Brand green", defaultPalettes.light["eager-green"]],
  ["卷尾绿", "Tail green", "#159727"],
  ["浅叶绿", "Leaf", "#9bf236"],
  ["深青", "Deep teal", "#023b41"],
  ["腮红橙", "Cheek orange", "#fca04b"],
  ["品牌蓝", "Brand blue", defaultPalettes.light["spark-blue"]],
] as const;
const backgrounds = [
  ["light", "浅色", "Light"], ["dark", "深色", "Dark"], ["grid", "透明", "Transparent"],
] as const;

function useAssetActions() {
  const t = useText();
  return {
    async copy(text: string) {
      try {
        await navigator.clipboard.writeText(text);
        toast.success(text.startsWith("#") ? t("已复制 ", "Copied ") + text : t("已复制 SVG 代码", "SVG copied"));
      } catch {
        toast.error(t("复制失败，请检查浏览器剪贴板权限。", "Check clipboard permissions and try again."));
      }
    },
    async download(task: Promise<void>) {
      try { await task; }
      catch { toast.error(t("下载失败，请重试。", "Download failed. Please try again.")); }
    },
  };
}

function AssetPreview({ asset }: { asset: Asset }) {
  const t = useText();
  const { copy, download } = useAssetActions();
  const [width, setWidth] = useState(1024);
  const { svg, id: name } = asset;
  const mono = asset.id === "dolingo-mono";
  return (
    <DialogContent className="brand-dialog gap-4">
      <DialogHeader>
        <DialogTitle>{t(asset.name[0], asset.name[1])}</DialogTitle>
        <DialogDescription>{t(...asset.use)}</DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="light" className="shrink-0">
        {!mono && <TabsList className="self-center" aria-label={t("预览背景", "Preview background")}>
          {backgrounds.map(([id, zh, en]) => <TabsTrigger className="normal-case" value={id} key={id}>{t(zh, en)}</TabsTrigger>)}
        </TabsList>}
        {backgrounds.map(([id]) => (
          <TabsContent key={id} value={id} className="brand-preview" data-bg={id}>
            <BrandLogo variant={asset.variant} aria-label={t(...asset.name)} />
          </TabsContent>
        ))}
      </Tabs>
      <LogoCode variant={asset.variant} size={64} />
      <div className="grid grid-cols-2 gap-3 pb-1">
        <Button onClick={() => downloadSVG(svg, name)}><Download /> SVG</Button>
        <Button variant="outline" onClick={() => copy(svg)}><Copy />{t("复制 SVG", "Copy SVG")}</Button>
        <NativeSelect aria-label={t("PNG 宽度", "PNG width")} className="w-full" value={width} onChange={e => setWidth(Number(e.target.value))}>
          {[256, 512, 1024, 2048].map(px => <NativeSelectOption key={px} value={px}>{px} px</NativeSelectOption>)}
        </NativeSelect>
        <Button variant="outline" onClick={() => download(downloadPNG(svg, name, width))}><Download /> PNG</Button>
      </div>
    </DialogContent>
  );
}

function PosePreview({ scene }: { scene: Scene }) {
  const t = useText();
  return (
    <DialogContent className="brand-dialog max-h-[92dvh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Doo · {t(...scene.name)}</DialogTitle>
        <DialogDescription>{t(...scene.use)}</DialogDescription>
      </DialogHeader>
      <DooPlayground initial={scene.id} />
    </DialogContent>
  );
}

function AssetTile({ asset, animated, interactive }: { asset: Asset | Scene; animated?: boolean; interactive?: boolean }) {
  const logo = "svg" in asset;
  const t = useText();
  return (
    <Dialog>
      <Card size="sm" className="brand-tile" data-asset={asset.id}>
        <DialogTrigger className="brand-open" aria-label={(logo ? t("预览并下载", "Preview and download ") : t("试用 Doo · ", "Try Doo · ")) + t(asset.name[0], asset.name[1])}>
          <span className="brand-art">{logo ? <BrandLogo variant={asset.variant} /> : <Doo interactive={interactive} animated={animated} pose={asset.id} style={{ width: "94%" }} />}</span>
          <span className="brand-caption">
            <strong className="dolingo-display">{t(asset.name[0], asset.name[1])}</strong>
            {logo && <span>{t(...asset.use)}</span>}
            <Expand aria-hidden="true" />
          </span>
        </DialogTrigger>
      </Card>
      {logo ? <AssetPreview asset={asset} /> : <PosePreview scene={asset} />}
    </Dialog>
  );
}

function Hero() {
  const t = useText();
  const [pose, setPose] = useState(mascot);
  function shuffle() {
    const options = scenes.filter(item => item !== pose);
    setPose(options[Math.floor(Math.random() * options.length)]);
  }
  const gallery = brandHref + "?section=gallery";
  return (
    <header className="brand-hero">
      <button type="button" className="brand-stage" onClick={shuffle} aria-label={t("随机换个动作", "Shuffle poses")}>
        <svg className="brand-sparks" aria-hidden="true" viewBox="0 0 480 200" fill="currentColor">
          <path d="M71 39Q72 55 88 56Q72 57 71 73Q70 57 54 56Q70 55 71 39" />
          <path fill="var(--spark-blue)" d="M409 98Q410 119 430 120Q410 121 409 142Q408 121 388 120Q408 119 409 98" />
          <circle fill="var(--spark-blue)" cx="43" cy="130" r="5"/>
          <circle cx="367" cy="43" r="6"/>
          <path stroke="var(--eager-green)" strokeWidth="8" strokeLinecap="round" d="m412 73 9-8M100 162l-7 10"/>
        </svg>
        {pose === mascot ? <SiteMascot scene="brand" /> : <Doo key={pose.id} pose={pose.id} style={{ width: "41%" }} animated interactive />}
        <span className="brand-shuffle"><Shuffle size={17} /></span>
      </button>
      <span className="sr-only" aria-live="polite">{t(...pose.name)}</span>
      <h1>{t("认识一下", "Meet ")}<span>Doo</span></h1>
      <p>{t("Doo 是 Dolingo UI 的变色龙吉祥物。点一下，看看它的下一个动作。", "Doo is the Dolingo UI chameleon. Tap Doo to try a different pose.")}</p>
      <div className="brand-actions">
        <LinkButton href={gallery} onClick={() => {
          if (location.hash === gallery) {
            document.getElementById("gallery")?.scrollIntoView();
            document.querySelector<HTMLElement>("#gallery h2")?.focus({ preventScroll: true });
          }
        }}>{t("探索角色", "Explore poses")}<ArrowDown /></LinkButton>
        <LinkButton variant="outline" href={componentHref("doo")}>{t("使用 Doo 组件", "Use Doo in React")}<ArrowUpRight /></LinkButton>
      </div>
    </header>
  );
}

function Guidelines() {
  const t = useText();
  return (
    <section>
      <h2>{t("使用指南", "Usage guidelines")}</h2>
      <div className="brand-rules">
        {[false, true].map(wrong => <Card size="sm" key={String(wrong)} className="brand-rule">
          <div aria-hidden="true" data-wrong={wrong}>
            <BrandLogo />
            {wrong ? <X className="text-destructive" /> : <Check className="text-primary" />}
          </div>
          <p>{wrong ? t("避免拉伸、裁切或遮挡眼睛。", "Avoid stretching, cropping or covering the eyes.") :
            t("等比缩放，建议四周留出标识宽度的四分之一。", "Scale proportionally. We recommend a quarter of the logo width as clear space on each side.")}</p>
        </Card>)}
      </div>
      <p className="brand-note">{t("单色标识只用于浅色背景。使用或分发素材前，请查看", "Use the mono logo on light backgrounds only. Before using or sharing these files, see the ")}
        <a className="site-text-link" href={repository + "/blob/main/LICENSE"}>{t("仓库许可", "repository license")}</a>{t("。", ".")}</p>
    </section>
  );
}

export default function Brand() {
  const t = useText();
  const { copy } = useAssetActions();
  const [interactive, setInteractive] = useState(true);
  const [motion, setMotion] = useState(true);
  const filters = [{ id: "all", name: ["全部", "All"] as const, items: scenes }, ...groups];
  return (
    <div className="site-bound brand-page">
      <Hero />
      <section>
        <div className="brand-line">
          <h2>{t("品牌标识", "Logos")}</h2>
          <LinkButton href={componentHref("brand-logo")} variant="link" size="sm" className="normal-case">
            {t("试用 BrandLogo 组件", "Try BrandLogo")}<ArrowUpRight />
          </LinkButton>
        </div>
        <div className="brand-logos">
          {logos.map(asset => <AssetTile key={asset.id} asset={asset} />)}
        </div>
      </section>
      <section id="lesson">
        <div className="brand-line">
          <h2 tabIndex={-1}>{t("Doo 的课堂反馈", "Doo in class")}</h2>
          <LinkButton href={componentHref("doo-lesson")} variant="link" size="sm" className="normal-case">
            {t("试用 DooLesson", "Try DooLesson")}<ArrowUpRight />
          </LinkButton>
        </div>
        <p className="brand-note">{t("切换课堂状态，看看 Doo 如何用表情、动作和气泡回应你。", "Pick a classroom moment to see Doo respond with gestures, expressions and bubbles.")}</p>
        <LessonPlayground compact />
      </section>
      <section id="gallery">
        <div className="brand-line">
          <h2 tabIndex={-1}>{t("Doo 的角色画廊", "Doo gallery")}</h2>
          <div className="flex flex-wrap gap-4 text-sm font-bold">
            <label className="flex items-center gap-2">
              <Switch checked={motion} onCheckedChange={setMotion} />
              {t("待机动画", "Idle motion")}
            </label>
            <label className="flex items-center gap-2">
              <Switch checked={interactive} onCheckedChange={setInteractive} />
              {t("指针交互", "Pointer interaction")}
            </label>
          </div>
        </div>
        <p className="brand-note">{t("把指针移到 Doo 身上，看看它的反应。点开卡片可调整参数并复制 React 代码。", "Hover over Doo to see each reaction. Open a card to customize the pose and copy the React code.")}</p>
        <Tabs defaultValue="all">
          <TabsList aria-label={t("角色分类", "Pose categories")} className="brand-tabs">
            {filters.map(group => <TabsTrigger key={group.id} value={group.id} className="normal-case">{t(group.name[0], group.name[1])}</TabsTrigger>)}
          </TabsList>
          {filters.map(group => <TabsContent value={group.id} key={group.id}>
            <div className="brand-gallery">{group.items.map(asset => <AssetTile interactive={interactive} animated={motion} key={asset.id} asset={asset} />)}</div>
          </TabsContent>)}
        </Tabs>
      </section>
      <section>
        <div className="brand-line">
          <h2>{t("品牌色彩", "Brand colors")}</h2>
          <LinkButton href={tokensHref} variant="link" size="sm">{t("设计 Token", "Design tokens")}<ArrowUpRight /></LinkButton>
        </div>
        <div className="brand-colors">{colors.map(([zh, en, value]) => (
          <button key={en} onClick={() => copy(value)} aria-label={t("复制", "Copy ") + t(zh, en) + " " + value}>
            <span style={{ backgroundColor: value }}><Copy size={18} /></span>
            <strong>{t(zh, en)}</strong><code>{value.toUpperCase()}</code>
          </button>
        ))}</div>
      </section>
      <Guidelines />
    </div>
  );
}
