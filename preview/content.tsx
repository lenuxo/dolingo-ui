import { useText } from "@/hooks/use-dolingo-locale";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis } from "recharts";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Folder } from "lucide-react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Kbd } from "@/components/ui/kbd";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function DemoAspectRatio() {
  return (
    <div className="w-full">
      <AspectRatio ratio={16 / 9}>
        <div className="ratio-art">16 : 9</div>
      </AspectRatio>
    </div>
  );
}

function DemoAvatar() {
  return (
    <Avatar size="lg">
      <AvatarFallback>DL</AvatarFallback>
    </Avatar>
  );
}

function DemoBadge() {
  const t = useText();
  return (
    <>
      <Badge>{t("已发布", "Published")}</Badge>
      <Badge variant="secondary">{t("草稿", "Draft")}</Badge>
      <Badge variant="outline">{t("归档", "Archived")}</Badge>
    </>
  );
}

function DemoCard() {
  const t = useText();
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{t("周末计划", "Weekend plans")}</CardTitle>
        <CardDescription>
          {t("周六 · 10:00", "Saturday \u00b7 10:00")}
        </CardDescription>
      </CardHeader>
      <CardContent>{t("工作室设计评审", "Studio design review")}</CardContent>
    </Card>
  );
}

function DemoCarousel() {
  const t = useText();
  return (
    <Carousel className="w-3/5">
      <CarouselContent>
        {[t("浅叶绿", "Pale leaf"), t("青灰", "Slate"), t("墨蓝", "Ink")].map(
          (v, i) => (
            <CarouselItem key={v}>
              <div className={"swatch tone" + i}>{v}</div>
            </CarouselItem>
          ),
        )}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

function DemoChart() {
  const t = useText();
  return (
    <ChartContainer
      config={{
        views: { label: t("访问量", "Views"), color: "var(--primary)" },
      }}
      className="h-36 w-full"
    >
      <BarChart
        data={[8, 15, 11, 21, 16].map((views, i) => ({ day: i + 1, views }))}
      >
        <XAxis dataKey="day" />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="views" fill="var(--color-views)" radius={3} />
      </BarChart>
    </ChartContainer>
  );
}

function DemoEmpty() {
  const t = useText();
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Folder />
        </EmptyMedia>
        <EmptyTitle>{t("暂无收藏", "No favorites yet")}</EmptyTitle>
        <EmptyDescription>
          {t(
            "收藏的文件会显示在这里。",
            "Your favorite files will appear here.",
          )}
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

function DemoItem() {
  const t = useText();
  return (
    <Item variant="outline">
      <ItemMedia>
        <Folder />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{t("设计资源", "Design resources")}</ItemTitle>
        <ItemDescription>{t("共享文件夹", "Shared folder")}</ItemDescription>
      </ItemContent>
    </Item>
  );
}

function DemoKbd() {
  return (
    <>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </>
  );
}

function DemoTable() {
  const t = useText();
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("文件", "File")}</TableHead>
          <TableHead>{t("格式", "Format")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[t("封面", "Cover"), t("图标", "Icon")].map((v, i) => (
          <TableRow key={v}>
            <TableCell>{v}</TableCell>
            <TableCell>{i ? "SVG" : "PNG"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default [
  { id: "aspect-ratio", label: "宽高比", Demo: DemoAspectRatio },
  { id: "avatar", label: "头像", Demo: DemoAvatar },
  { id: "badge", label: "徽标", Demo: DemoBadge },
  { id: "card", label: "卡片", Demo: DemoCard },
  { id: "carousel", label: "轮播", Demo: DemoCarousel },
  { id: "chart", label: "图表", Demo: DemoChart },
  { id: "empty", label: "空状态", Demo: DemoEmpty },
  { id: "item", label: "项目条目", Demo: DemoItem },
  { id: "kbd", label: "键帽", Demo: DemoKbd },
  { id: "table", label: "表格", Demo: DemoTable },
];
