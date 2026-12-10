import { useText } from "@/hooks/use-dolingo-locale";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

function DemoAlert() {
  const t = useText();
  return (
    <Alert>
      <Info />
      <AlertTitle>{t("已同步", "Up to date")}</AlertTitle>
      <AlertDescription>
        {t("当前文件已保存到工作区。", "This file is saved to your workspace.")}
      </AlertDescription>
    </Alert>
  );
}

function DemoProgress() {
  const t = useText();
  const [n, setN] = useState(40);
  return (
    <div className="stack">
      <Progress value={n} aria-label={t("完成进度", "Completion")} />
      <Button
        variant="outline"
        onClick={() => setN(n >= 100 ? 0 : Math.min(100, n + 20))}
      >
        {n}% · {n >= 100 ? t("重置", "Reset") : t("推进", "Advance")}
      </Button>
    </div>
  );
}

function DemoSkeleton() {
  return (
    <div className="stack">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

function DemoSonner() {
  const t = useText();
  return (
    <Button
      variant="outline"
      onClick={() => toast.success(t("更改已保存", "Changes saved"))}
    >
      {t("发送通知", "Send notification")}{" "}
    </Button>
  );
}

function DemoSpinner() {
  const t = useText();
  return (
    <>
      <Spinner /> {t("正在加载", "Loading")}{" "}
    </>
  );
}

export default [
  { id: "alert", label: "提示", Demo: DemoAlert },
  { id: "progress", label: "进度条", Demo: DemoProgress },
  { id: "skeleton", label: "骨架屏", Demo: DemoSkeleton },
  { id: "sonner", label: "通知", Demo: DemoSonner },
  { id: "spinner", label: "加载指示", Demo: DemoSpinner },
];
