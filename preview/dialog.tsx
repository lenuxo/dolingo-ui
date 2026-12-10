import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";

function ProfileDialog() {
  const t = useText();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState({ name: "Alex", username: "alex" });
  const [saved, setSaved] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        {t("编辑资料", "Edit profile")}
      </DialogTrigger>
      <p role="status" className="text-sm font-bold text-muted-foreground empty:hidden">
        {saved && t("资料已保存", "Profile saved")}
      </p>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("编辑资料", "Edit profile")}</DialogTitle>
          <DialogDescription>
            {t("修改其他成员看到的名称和用户名。", "Update the name and username other members see.")}
          </DialogDescription>
        </DialogHeader>
        <form
          id={id}
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setProfile({ name: String(data.get("name")), username: String(data.get("username")) });
            setOpen(false);
            setSaved(true);
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor={`${id}-name`}>{t("名称", "Name")}</Label>
            <Input id={`${id}-name`} name="name" defaultValue={profile.name} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-username`}>{t("用户名", "Username")}</Label>
            <Input id={`${id}-username`} name="username" defaultValue={profile.username} required />
          </div>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            {t("取消", "Cancel")}
          </DialogClose>
          <Button type="submit" form={id}>{t("保存修改", "Save changes")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const guide = [
  ["工作区", "Workspace", "一个工作区可以包含多个项目。成员可以从导航栏切换项目。", "A workspace can hold several projects. Members can switch projects from the navigation."],
  ["项目成员", "Project members", "项目成员可以查看共享文件。管理员可邀请成员并管理权限。", "Project members can view shared files. Admins can invite people and manage access."],
  ["文件版本", "File versions", "上传同名文件时，会保留旧版本，方便比较和恢复。", "Uploading a file with the same name preserves the previous version for comparison or recovery."],
  ["共享链接", "Share links", "你可以在共享设置中查看和撤回项目链接。", "Review and revoke project links in the sharing settings."],
  ["消息通知", "Notifications", "你可以只接收提及自己的消息，并随时更改偏好。", "Receive only messages that mention you, and change your preference at any time."],
  ["归档项目", "Archiving projects", "归档后，成员仍可查看项目记录。管理员可重新启用项目。", "Members can still browse an archived project. Admins can reopen it when needed."],
  ["导出文件", "Exporting files", "从文件列表中选择所需文件，即可打包下载。", "Select the files you need from the file list to download a bundle."],
  ["活动记录", "Activity history", "在活动记录里查看项目更新，以及执行操作的成员。", "Use the activity history to see project changes and who made them."],
] as const;

function ScrollableDialog({ withFooter = false }: { withFooter?: boolean }) {
  const t = useText();
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {withFooter ? t("固定页脚", "Sticky footer") : t("可滚动内容", "Scrollable content")}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("工作区指南", "Workspace guide")}</DialogTitle>
          <DialogDescription>{t("了解项目、共享和文件管理。", "Read about projects, sharing, and file management.")}</DialogDescription>
        </DialogHeader>
        <DialogBody
          role="region"
          aria-label={t("指南内容", "Guide content")}
          tabIndex={0}
          className="grid max-h-[70dvh] gap-4"
        >
          {guide.map(([name, englishName, info, englishInfo]) => (
            <section key={englishName} className="grid gap-1">
              <h4 className="font-extrabold">{t(name, englishName)}</h4>
              <p className="text-muted-foreground">{t(info, englishInfo)}</p>
            </section>
          ))}
        </DialogBody>
        {withFooter && <DialogFooter showCloseButton />}
      </DialogContent>
    </Dialog>
  );
}

function NoCloseButtonDialog() {
  const t = useText();
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {t("无关闭图标", "No close icon")}
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{t("邀请已发送", "Invitation sent")}</DialogTitle>
          <DialogDescription>
            {t("对方接受邀请后就能加入工作区。", "They can join your workspace once they accept the invitation.")}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}

function ChatSettingsDialog() {
  const t = useText();
  const tabs = [
    ["general", t("常规", "General")],
    ["notifications", t("通知", "Notifications")],
    ["personalization", t("个性化", "Personalize")],
    ["security", t("安全", "Security")],
  ] as const;

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {t("聊天设置", "Chat settings")}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("聊天设置", "Chat settings")}</DialogTitle>
          <DialogDescription>
            {t("调整聊天的显示方式和消息偏好。", "Set how your chats look and which updates you receive.")}
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Tabs defaultValue="general" className="gap-4">
            <TabsList aria-label={t("设置分类", "Settings categories")} className="grid h-auto! w-full grid-cols-2 rounded-xl sm:flex sm:flex-wrap">
              {tabs.map(([value, label]) => (
                <TabsTrigger key={value} value={value} className="h-9 min-w-0 px-2">
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value="general" keepMounted>
              <div className="grid gap-3">
                <label className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border p-3 font-bold">
                  {t("外观", "Appearance")}
                  <NativeSelect name="appearance" defaultValue="system">
                    <NativeSelectOption value="system">{t("跟随系统", "System")}</NativeSelectOption>
                    <NativeSelectOption value="light">{t("浅色", "Light")}</NativeSelectOption>
                    <NativeSelectOption value="dark">{t("深色", "Dark")}</NativeSelectOption>
                  </NativeSelect>
                </label>
                <label className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border p-3 font-bold">
                  {t("首选语言", "Preferred language")}
                  <NativeSelect name="language" defaultValue="system">
                    <NativeSelectOption value="system">{t("跟随系统", "System")}</NativeSelectOption>
                    <NativeSelectOption value="zh">简体中文</NativeSelectOption>
                    <NativeSelectOption value="en">English</NativeSelectOption>
                  </NativeSelect>
                </label>
              </div>
            </TabsContent>
            <TabsContent value="notifications" keepMounted>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 font-bold">
                {t("新消息提醒", "New message alerts")}
                <Switch defaultChecked />
              </label>
            </TabsContent>
            <TabsContent value="personalization" keepMounted>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 font-bold">
                {t("紧凑消息布局", "Compact messages")}
                <Switch />
              </label>
            </TabsContent>
            <TabsContent value="security" keepMounted>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 font-bold">
                {t("显示链接预览", "Show link previews")}
                <Switch defaultChecked />
              </label>
            </TabsContent>
          </Tabs>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

export function DemoDialog() {
  const t = useText();
  const examples = [
    { id: "form", label: t("带表单", "With Form"), content: <ProfileDialog /> },
    { id: "scroll", label: t("可滚动内容", "Scrollable Content"), content: <ScrollableDialog /> },
    { id: "footer", label: t("固定页脚", "With Sticky Footer"), content: <ScrollableDialog withFooter /> },
    { id: "no-close", label: t("无关闭图标", "No Close Button"), content: <NoCloseButtonDialog /> },
    { id: "settings", label: t("聊天设置", "Chat Settings"), content: <ChatSettingsDialog /> },
  ];

  return (
    <div className="grid w-full gap-x-5 gap-y-4 sm:grid-cols-2">
      {examples.map(({ id, label, content }) => (
        <div key={id} className="grid justify-items-start gap-2 pb-1">
          <h4 className="text-sm font-extrabold">{label}</h4>
          {content}
        </div>
      ))}
    </div>
  );
}
