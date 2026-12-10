import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

function DemoAlert() {
  return (
    <Alert>
      <Info />
      <AlertTitle>已同步</AlertTitle>
      <AlertDescription>当前文件已保存到工作区。</AlertDescription>
    </Alert>
  );
}

function DemoProgress() {
  const [n, setN] = useState(40);
  return (
    <div className="stack">
      <Progress value={n} aria-label="完成进度" />
      <Button
        variant="outline"
        onClick={() => setN(n >= 100 ? 0 : Math.min(100, n + 20))}
      >
        {n}% · {n >= 100 ? "重置" : "推进"}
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
  return (
    <Button variant="outline" onClick={() => toast.success("更改已保存")}>
      发送通知
    </Button>
  );
}

function DemoSpinner() {
  return (
    <>
      <Spinner /> 正在加载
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
