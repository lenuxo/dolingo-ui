import { useText } from "@/hooks/use-dolingo-locale";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { DemoProgress } from "./progress";
import { DemoSkeleton } from "./skeleton";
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

export default {
  "alert": DemoAlert,
  "progress": DemoProgress,
  "skeleton": DemoSkeleton,
  "sonner": DemoSonner,
  "spinner": DemoSpinner,
};
