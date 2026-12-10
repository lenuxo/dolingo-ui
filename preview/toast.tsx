import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

export function DemoSonner() {
  const t = useText();
  const [pinned, setPinned] = useState(false);
  const [pending, setPending] = useState(false);

  function changePin() {
    const nextPinned = !pinned;
    setPinned(nextPinned);
    toast(nextPinned ? t("笔记已置顶", "Note pinned") : t("已取消置顶", "Note unpinned"), {
      id: "demo-toast-pin",
      description: t("可以撤销这次更改。", "You can undo this change."),
      duration: 8000,
      action: {
        label: t("撤销", "Undo"),
        onClick: () => {
          setPinned(!nextPinned);
          toast.success(t("已撤销更改", "Change undone"));
        },
      },
    });
  }

  function syncProject(shouldFail: boolean) {
    setPending(true);
    const request = new Promise<void>((resolve, reject) => {
      window.setTimeout(() => {
        if (shouldFail) reject(new Error("Sync failed"));
        else resolve();
      }, 800);
    });

    toast.promise(request, {
      loading: t("正在同步项目…", "Syncing project…"),
      success: { message: t("项目已同步", "Project synced"), description: t("队友可以查看最新版本。", "Your team can see the latest version.") },
      error: { message: t("同步失败", "Sync failed"), description: t("草稿仍保存在此设备上。", "Your draft is still saved on this device.") },
      finally: () => setPending(false),
    });
  }

  return (
    <div className="grid w-full min-w-0 gap-6 sm:grid-cols-2">
      <ControlExample title={t("基础", "Basic")}>
        <Button
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => toast(t("草稿已保存", "Draft saved"), {
            description: t("你可以稍后继续编辑。", "You can return to it later."),
          })}
        >
          {t("显示通知", "Show toast")}
        </Button>
      </ControlExample>
      <ControlExample title={t("带操作", "With Action")}>
        <Button variant="outline" size="sm" className="w-fit" onClick={changePin}>
          {pinned ? t("取消置顶", "Unpin note") : t("置顶笔记", "Pin note")}
        </Button>
      </ControlExample>
      <ControlExample title={t("异步结果", "Promise")}>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" disabled={pending} onClick={() => syncProject(false)}>
            {t("同步项目", "Sync project")}
          </Button>
          <Button variant="ghost" size="sm" disabled={pending} onClick={() => syncProject(true)}>
            {t("模拟失败", "Simulate failure")}
          </Button>
        </div>
      </ControlExample>
      <ControlExample title={t("状态通知", "Status")}>
        <div className="flex flex-wrap gap-2">
          <Button variant="ghost" size="sm" onClick={() => toast.success(t("已发送邀请", "Invitation sent"))}>{t("成功", "Success")}</Button>
          <Button variant="ghost" size="sm" onClick={() => toast.info(t("有新版本可用", "An update is available"))}>{t("信息", "Info")}</Button>
          <Button variant="ghost" size="sm" onClick={() => toast.warning(t("存储空间即将用完", "Storage is almost full"))}>{t("警告", "Warning")}</Button>
          <Button variant="ghost" size="sm" onClick={() => toast.error(t("上传失败，请重试", "Upload failed. Try again."))}>{t("错误", "Error")}</Button>
        </div>
      </ControlExample>
    </div>
  );
}
