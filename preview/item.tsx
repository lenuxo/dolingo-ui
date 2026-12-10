import { useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight, Bookmark, FileText, Folder, Image, Link2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

const landscape = new URL("./assets/card-landscape.webp", import.meta.url).href;

const variants = [
  { id: "default", zh: "默认", en: "Default" },
  { id: "outline", zh: "描边", en: "Outline" },
  { id: "muted", zh: "柔和", en: "Muted" },
] as const;
const sizes = [
  { id: "default", zh: "常规", en: "Regular" },
  { id: "sm", zh: "小号", en: "Small" },
  { id: "xs", zh: "超小", en: "Extra small" },
] as const;

function ItemSample({ title, detail, media, actions, ...props }: ComponentProps<typeof Item> & {
  title: string;
  detail?: string;
  media?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <Item {...props}>
      {media && <ItemMedia variant="icon">{media}</ItemMedia>}
      <ItemContent>
        <ItemTitle>{title}</ItemTitle>
        {detail && <ItemDescription>{detail}</ItemDescription>}
      </ItemContent>
      {actions && <ItemActions>{actions}</ItemActions>}
    </Item>
  );
}

function ItemMatrix() {
  const t = useText();
  const [variant, setVariant] = useState<string[]>(["outline"]);
  const [size, setSize] = useState<string[]>(["default"]);
  const [status, setStatus] = useState("");
  const selectedVariant = variants.find(({id}) => id === variant[0])?.id;
  const selectedSize = sizes.find(({id}) => id === size[0])?.id;
  const examples = [
    [t("仅标题", "Title only"), false, false, false],
    [t("标题与按钮", "Title and action"), false, false, true],
    [t("标题与说明", "Title and description"), true, false, false],
    [t("标题、说明与按钮", "Title, description, and action"), true, false, true],
    [t("图标与标题", "Icon and title"), false, true, false],
    [t("图标、标题与按钮", "Icon, title, and action"), false, true, true],
    [t("图标、标题与说明", "Icon, title, and description"), true, true, false],
    [t("完整条目", "Complete item"), true, true, true],
  ] as const;
  return (
    <ControlExample title={t("变体与尺寸", "Variants and sizes")}>
      <div className="flex flex-wrap gap-x-4 gap-y-3">
        <ToggleGroup
          aria-label={t("条目变体", "Item variant")}
          variant="outline"
          size="sm"
          spacing={0}
          value={variant}
          onValueChange={(next) => { if (next.length) setVariant(next); }}
        >
          {variants.map(({id,zh,en}) => <ToggleGroupItem key={id} value={id}>{t(zh,en)}</ToggleGroupItem>)}
        </ToggleGroup>
        <ToggleGroup
          aria-label={t("条目尺寸", "Item size")}
          variant="outline"
          size="sm"
          spacing={0}
          value={size}
          onValueChange={(next) => { if (next.length) setSize(next); }}
        >
          {sizes.map(({id,zh,en}) => <ToggleGroupItem key={id} value={id}>{t(zh,en)}</ToggleGroupItem>)}
        </ToggleGroup>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {examples.map(([title, hasDetail, hasMedia, hasAction]) => (
          <ItemSample
            key={title}
            title={title}
            variant={selectedVariant}
            size={selectedSize}
            detail={hasDetail ? t("用于显示条目的补充信息。", "Additional context for this item.") : undefined}
            media={hasMedia ? <Folder aria-hidden="true" /> : undefined}
            actions={hasAction ? (
              <Button size="xs" variant="outline" onClick={() => setStatus(t(`已查看「${title}」`, `Viewed ${title}`))}>
                {t("查看", "View")}
              </Button>
            ) : undefined}
          />
        ))}
        <ItemSample
          title={t("多项操作", "Multiple actions")}
          detail={t("可以确认或取消本次操作。", "Confirm or cancel this action.")}
          variant={selectedVariant}
          size={selectedSize}
          actions={
            <>
              <Button size="xs" variant="outline" onClick={() => setStatus(t("已取消", "Cancelled"))}>{t("取消", "Cancel")}</Button>
              <Button size="xs" onClick={() => setStatus(t("已确认", "Confirmed"))}>{t("确认", "Confirm")}</Button>
            </>
          }
        />
      </div>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">{status}</p>
    </ControlExample>
  );
}

function ItemGroupExample() {
  const t = useText();
  const rows = [
    {id:"files", title:t("共享文件", "Shared files"), detail:t("工作区成员可查看的文件。", "Files visible to workspace members."), icon:Folder, variant:"default"},
    {id:"notes", title:t("会议记录", "Meeting notes"), detail:t("按日期归档的讨论要点。", "Discussion notes organized by date."), icon:FileText, variant:"outline"},
    {id:"images", title:t("封面图片", "Cover images"), detail:t("可用于项目封面的图片。", "Images available for project covers."), icon:Image, variant:"muted"},
  ] as const;
  return (
    <ControlExample title={t("分组与分隔线", "Group and separators")}>
      <ItemGroup aria-label={t("工作区资源", "Workspace resources")} className="gap-1">
        {rows.map(({id,title,detail,icon:Icon,variant}, index) => (
          <div role="listitem" key={id} className="min-w-0">
            {index > 0 && <ItemSeparator aria-hidden="true" />}
            <ItemSample title={title} detail={detail} media={<Icon aria-hidden="true" />} variant={variant} size="sm" />
          </div>
        ))}
      </ItemGroup>
    </ControlExample>
  );
}

function ItemLinks() {
  const t = useText();
  const [saved,setSaved] = useState(false);
  return (
    <ControlExample title={t("可点击条目", "Clickable items")}>
      {variants.map(({id,zh,en}) => (
        <ItemSample
          key={id}
          variant={id}
          size="sm"
          render={<a href="#/components/item?section=demo-item-destination" />}
          title={t(`${zh}链接条目`, `${en} link item`)}
          detail={t("查看文件缩略图与格式。", "View the file thumbnail and format.")}
          media={<Link2 aria-hidden="true" />}
          actions={<ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />}
        />
      ))}
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle><a href="#/components/item?section=demo-item-destination" className="underline">{t("预览文件", "Preview file")}</a></ItemTitle>
          <ItemDescription>{t("链接与收藏按钮可以独立操作。", "The link and bookmark button work independently.")}</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="ghost" size="icon-xs" aria-label={t("收藏文件", "Bookmark file")} aria-pressed={saved} onClick={() => setSaved(!saved)}>
            <Bookmark className={saved ? "fill-current text-primary" : undefined} aria-hidden="true" />
          </Button>
        </ItemActions>
      </Item>
      <Item id="demo-item-destination" tabIndex={-1} className="scroll-mt-4" variant="muted" size="xs">
        <ItemMedia variant="image"><img src={landscape} alt="" /></ItemMedia>
        <ItemContent>
          <ItemTitle>{t("封面图片", "Cover image")}</ItemTitle>
          <ItemDescription>WebP</ItemDescription>
        </ItemContent>
      </Item>
    </ControlExample>
  );
}

function ItemHeaderFooter() {
  const t = useText();
  return (
    <ControlExample title={t("页眉与页脚", "Header and footer")}>
      <Item variant="outline">
        <ItemHeader><Badge variant="secondary">{t("设计资源", "Design resources")}</Badge></ItemHeader>
        <ItemContent>
          <ItemTitle>{t("组件使用指南", "Component guide")}</ItemTitle>
          <ItemDescription>{t("查看现有组件及其用法。", "Browse available components and their usage.")}</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemContent>
          <ItemTitle>{t("项目更新", "Project update")}</ItemTitle>
          <ItemDescription>{t("收集本周的文档变更。", "Review the document changes from this week.")}</ItemDescription>
        </ItemContent>
        <ItemFooter className="text-xs text-muted-foreground">{t("更新于今天", "Updated today")}</ItemFooter>
      </Item>
      <Item variant="outline" size="sm">
        <ItemHeader><Badge variant="secondary">{t("文档", "Document")}</Badge></ItemHeader>
        <ItemContent>
          <ItemTitle>{t("交付清单", "Delivery checklist")}</ItemTitle>
          <ItemDescription>{t("交接前需要核对的文件和权限。", "Files and access permissions to review before handoff.")}</ItemDescription>
        </ItemContent>
        <ItemFooter className="text-xs text-muted-foreground"><span>PDF</span><span>240 KB</span></ItemFooter>
      </Item>
    </ControlExample>
  );
}

function ItemImages() {
  const t = useText();
  return (
    <ControlExample title={t("图片缩略图", "Image thumbnails")}>
      {sizes.map(({id,zh,en},index) => (
        <Item key={id} size={id} variant={variants[index].id}>
          <ItemMedia variant="image"><img src={landscape} alt="" /></ItemMedia>
          <ItemContent>
            <ItemTitle>{t(`${zh}缩略图`, `${en} thumbnail`)}</ItemTitle>
            <ItemDescription>{[40,32,24][index]} × {[40,32,24][index]} px</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ControlExample>
  );
}

export function DemoItem() {
  return (
    <div className="grid w-full grid-cols-1 gap-6">
      <ItemMatrix />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ItemLinks />
        <ItemGroupExample />
        <ItemHeaderFooter />
        <ItemImages />
      </div>
    </div>
  );
}
