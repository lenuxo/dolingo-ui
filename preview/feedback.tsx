import { useText } from "@/hooks/use-dolingo-locale";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { DemoProgress } from "./progress";
import { Skeleton } from "@/components/ui/skeleton";
import { DemoSonner } from "./toast";
import { DemoSpinner } from "./spinner";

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

function DemoSkeleton() {
  return (
    <div className="stack">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

export default [
  { id: "alert", label: "提示", Demo: DemoAlert },
  { id: "progress", label: "进度条", Demo: DemoProgress },
  { id: "skeleton", label: "骨架屏", Demo: DemoSkeleton },
  { id: "sonner", title: "Toast", label: "通知", Demo: DemoSonner },
  { id: "spinner", label: "加载指示", Demo: DemoSpinner },
];
