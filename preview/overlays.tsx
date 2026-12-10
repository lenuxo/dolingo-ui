import { useText } from "@/hooks/use-dolingo-locale";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DemoDialog } from "./dialog";
import { DemoDrawer } from "./drawer";
import { DemoSheet } from "./sheet";
import { DemoHoverCard, DemoTooltip } from "./hints";
import { DemoPopover } from "./popover";

function DemoAlertDialog() {
  const t = useText();
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        {t("归档文件", "Archive file")}{" "}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("归档文件", "Archive file")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t(
              "设计稿 · 最近更新于昨天",
              "Design file \u00b7 Updated yesterday",
            )}{" "}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("取消", "Cancel")}</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => toast(t("文件已归档", "File archived"))}
          >
            {t("确认", "Confirm")}{" "}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default {
  "alert-dialog": DemoAlertDialog,
  "dialog": DemoDialog,
  "drawer": DemoDrawer,
  "sheet": DemoSheet,
  "hover-card": DemoHoverCard,
  "popover": DemoPopover,
  "tooltip": DemoTooltip,
};
