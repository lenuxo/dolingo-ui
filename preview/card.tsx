import { useState } from "react";
import { useText } from "@/hooks/use-dolingo-locale";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookmarkIcon } from "lucide-react";
import { toast } from "sonner";

const landscape = new URL("./assets/card-landscape.webp", import.meta.url).href;

type CardSize = "default" | "sm";

function SizeCard({
  size,
  divider,
  variant,
}: {
  size: CardSize;
  divider?: "header" | "footer";
  variant?: "raised";
}) {
  const t = useText();
  return (
    <Card size={size} variant={variant}>
      <CardHeader className={divider === "header" ? "border-b" : undefined}>
        <CardTitle>{t("周末计划", "Weekend plans")}</CardTitle>
        <CardDescription>
          {t("周六上午 10:00", "Saturday at 10:00")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {t(
          "带上相机，到湖边拍摄清晨的倒影。",
          "Bring a camera to photograph the lake reflections in the morning.",
        )}
      </CardContent>
      <CardFooter className={divider === "footer" ? "border-t" : undefined}>
        <Button
          size="sm"
          onClick={() => toast.success(t("已保存计划", "Plan saved"))}
        >
          {t("保存计划", "Save plan")}
        </Button>
      </CardFooter>
    </Card>
  );
}

function EdgeCard() {
  const t = useText();
  const notes = [
    t(
      "在日出前到达观景台，留出时间寻找构图。",
      "Arrive before sunrise to give yourself time to compose the shot.",
    ),
    t(
      "用树枝或湖岸组织前景，给倒影留出空间。",
      "Frame the shot with branches or shoreline and leave room for the reflection.",
    ),
    t(
      "试拍两张照片，比较不同视角的画面层次。",
      "Take two test shots and compare depth from different viewpoints.",
    ),
    t(
      "记录光线变化，方便下次拍摄时参考。",
      "Note how the light changed for your next visit.",
    ),
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("拍摄清单", "Photo checklist")}</CardTitle>
        <CardDescription>
          {t("滚动查看完整清单。", "Scroll to see the full checklist.")}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <ScrollArea
          className="h-28 border-y bg-muted"
          role="region"
          aria-label={t("拍摄清单", "Photo checklist")}
        >
          <ol className="divide-y">
            {notes.map((note) => (
              <li key={note} className="px-(--card-spacing) py-3">
                {note}
              </li>
            ))}
          </ol>
        </ScrollArea>
      </CardContent>
      <CardFooter className="justify-end">
        <Button
          size="sm"
          onClick={() => toast.success(t("清单已保存", "Checklist saved"))}
        >
          {t("保存清单", "Save checklist")}
        </Button>
      </CardFooter>
    </Card>
  );
}

function SpacingCard() {
  const t = useText();
  return (
    <Card className="[--card-spacing:--spacing(4)]">
      <CardHeader>
        <CardTitle>{t("发布检查", "Release check")}</CardTitle>
        <CardDescription>
          {t(
            "此示例使用 16px 自定义间距。",
            "This example uses custom 16px spacing.",
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-muted p-3">
          {t("检查通过", "Checks passed")}
          <strong className="block text-lg">24 / 26</strong>
        </div>
        <div className="rounded-lg bg-muted p-3">
          {t("待处理", "Open")}
          <strong className="block text-lg">2</strong>
        </div>
      </CardContent>
    </Card>
  );
}

function ImageCard({ size }: { size: CardSize }) {
  const t = useText();
  const [saved, setSaved] = useState(false);
  return (
    <Card size={size}>
      <CardMedia>
        <img
          src={landscape}
          alt={t("林木环绕的阿尔卑斯山湖泊", "Alpine lake surrounded by pines")}
          width={880}
          height={495}
          className="aspect-video object-cover"
        />
      </CardMedia>
      <CardHeader>
        <CardTitle>{t("湖边清晨", "Morning by the lake")}</CardTitle>
        <CardDescription>
          {t("摄影 Pascal Debrunner", "Photo by Pascal Debrunner")}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button
          size="sm"
          variant={saved ? "secondary" : "outline"}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          <BookmarkIcon data-icon="inline-start" aria-hidden="true" />
          {saved ? t("已收藏", "Saved") : t("收藏", "Save")}
        </Button>
      </CardFooter>
    </Card>
  );
}

function LoginCard() {
  const t = useText();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("登录工作区", "Sign in to your workspace")}</CardTitle>
        <CardDescription>
          {t(
            "用示例邮箱和密码试用表单。",
            "Try the form with a sample email and password.",
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="card-preview-login"
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            toast.success(t("表单验证通过", "Form validation passed"));
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="card-preview-email">{t("邮箱", "Email")}</Label>
            <Input
              type="email"
              id="card-preview-email"
              placeholder="name@example.com"
              autoComplete="off"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="card-preview-password">
              {t("密码", "Password")}
            </Label>
            <Input
              type="password"
              id="card-preview-password"
              autoComplete="new-password"
              minLength={6}
              required
            />
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button className="w-full" type="submit" form="card-preview-login">
          {t("验证表单", "Validate form")}
        </Button>
      </CardFooter>
    </Card>
  );
}

function MeetingCard() {
  const t = useText();
  const [expanded, setExpanded] = useState(false);
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("会议纪要", "Meeting notes")}</CardTitle>
        <CardDescription>
          {t("拍摄计划评审 · 3 位参与者", "Shoot review · 3 participants")}
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">{t("已记录", "Recorded")}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-3">
        <p>
          {t(
            "确定首组选片在周五完成，优先比较不同光线下的效果。",
            "Finish the first selection by Friday and compare photos taken in different light.",
          )}
        </p>
        <div
          id="card-preview-decisions"
          hidden={!expanded}
          className="rounded-lg bg-muted p-3"
        >
          {t(
            "待办事项：准备室内和室外的样片，周五一起评选。",
            "Next step: bring indoor and outdoor examples to Friday’s review.",
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-wrap justify-between gap-3">
        <div
          className="flex -space-x-2"
          aria-label={t("参与者", "Participants")}
          role="group"
        >
          {["AL", "RK", "MN"].map((person) => (
            <Avatar
              key={person}
              className="ring-2 ring-card"
              aria-label={person}
            >
              <AvatarFallback>{person}</AvatarFallback>
            </Avatar>
          ))}
        </div>
        <Button
          size="sm"
          variant="outline"
          aria-expanded={expanded}
          aria-controls="card-preview-decisions"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded
            ? t("收起决议", "Hide decisions")
            : t("查看决议", "View decisions")}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function DemoCard() {
  const t = useText();
  const examples = [
    {
      id: "default",
      label: t("默认尺寸", "Default Size"),
      card: <SizeCard size="default" />,
    },
    {
      id: "small",
      label: t("小尺寸", "Small Size"),
      card: <SizeCard size="sm" />,
    },
    {
      id: "raised",
      label: t("立体样式", "Raised"),
      card: <SizeCard size="default" variant="raised" />,
    },
    {
      id: "edge",
      label: t("内容贴边", "Content Edge to Edge"),
      card: <EdgeCard />,
    },
    {
      id: "spacing",
      label: t("自定义间距", "Custom Spacing"),
      card: <SpacingCard />,
    },
    {
      id: "header",
      label: t("页眉分隔线", "Header with Border"),
      card: <SizeCard size="default" divider="header" />,
    },
    {
      id: "footer",
      label: t("页脚分隔线", "Footer with Border"),
      card: <SizeCard size="default" divider="footer" />,
    },
    {
      id: "small-header",
      label: t("小卡页眉分隔线", "Header with Border (Small)"),
      card: <SizeCard size="sm" divider="header" />,
    },
    {
      id: "small-footer",
      label: t("小卡页脚分隔线", "Footer with Border (Small)"),
      card: <SizeCard size="sm" divider="footer" />,
    },
    {
      id: "image",
      label: t("带图片", "With Image"),
      card: (
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <ImageCard size="default" />
          <ImageCard size="sm" />
        </div>
      ),
    },
    { id: "login", label: t("登录", "Login"), card: <LoginCard /> },
    {
      id: "meeting",
      label: t("会议纪要", "Meeting Notes"),
      card: <MeetingCard />,
    },
  ];

  return (
    <Tabs defaultValue="default" className="w-full">
      <TabsList
        className="h-auto max-w-full flex-wrap whitespace-normal"
        aria-label={t("卡片示例", "Card examples")}
      >
        {examples.map(({ id, label }) => (
          <TabsTrigger key={id} value={id}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {examples.map(({ id, card }) => (
        <TabsContent
          key={id}
          value={id}
          className={
            id === "image"
              ? "mx-auto w-full max-w-3xl py-3"
              : "mx-auto w-full max-w-sm py-3"
          }
        >
          {card}
        </TabsContent>
      ))}
    </Tabs>
  );
}
