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
  return (
    <>
      <Badge>已发布</Badge>
      <Badge variant="secondary">草稿</Badge>
      <Badge variant="outline">归档</Badge>
    </>
  );
}

function DemoCard() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>周末计划</CardTitle>
        <CardDescription>周六 · 10:00</CardDescription>
      </CardHeader>
      <CardContent>工作室设计评审</CardContent>
    </Card>
  );
}

function DemoCarousel() {
  return (
    <Carousel className="w-3/5">
      <CarouselContent>
        {["杏黄", "青灰", "墨蓝"].map((v, i) => (
          <CarouselItem key={v}>
            <div className={"swatch tone" + i}>{v}</div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

function DemoChart() {
  return (
    <ChartContainer
      config={{ views: { label: "访问量", color: "var(--primary)" } }}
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
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Folder />
        </EmptyMedia>
        <EmptyTitle>暂无收藏</EmptyTitle>
        <EmptyDescription>收藏的文件会显示在这里。</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

function DemoItem() {
  return (
    <Item variant="outline">
      <ItemMedia>
        <Folder />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>设计资源</ItemTitle>
        <ItemDescription>共享文件夹</ItemDescription>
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
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>文件</TableHead>
          <TableHead>格式</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {["封面", "图标"].map((v, i) => (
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
