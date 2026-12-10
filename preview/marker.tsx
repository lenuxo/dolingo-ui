import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";
import { useText } from "@/hooks/use-dolingo-locale";
import { ArrowRightIcon, CheckIcon, Clock3Icon, FileIcon, GitBranchIcon, SearchIcon, UsersIcon } from "lucide-react";
import { useState } from "react";
import { ControlExample } from "./control-example";

export function DemoMarker() {
  const t = useText();
  const [showDetail, setShowDetail] = useState(false);
  const files = ["button.tsx", "input.tsx", "marker.tsx", "theme.json"];

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-2">
      <ControlExample title={t("标记样式", "Markers")}>
        <div className="grid gap-4 rounded-xl border border-border bg-background p-4">
          <Marker><MarkerContent>{t("开始处理", "Work started")}</MarkerContent></Marker>
          <Marker><MarkerIcon><CheckIcon /></MarkerIcon><MarkerContent>{t("状态已更新", "Status updated")}</MarkerContent></Marker>
          <Marker role="status"><MarkerIcon><Spinner aria-hidden="true" /></MarkerIcon><MarkerContent>{t("正在读取文件", "Reading files")}</MarkerContent></Marker>
          <Marker role="status"><MarkerContent shimmer>{t("正在整理活动记录", "Summarizing activity")}</MarkerContent></Marker>
          <Marker render={<a href="#/components/marker?section=demo-marker-activity" />}>
            <MarkerIcon><FileIcon /></MarkerIcon><MarkerContent className="underline">{t("跳到活动记录", "Jump to the activity log")}</MarkerContent>
          </Marker>
          <Marker render={<button type="button" aria-expanded={showDetail} aria-controls="demo-marker-detail" />} onClick={() => setShowDetail(!showDetail)}>
            <MarkerIcon><Clock3Icon /></MarkerIcon><MarkerContent>{showDetail ? t("收起详情", "Hide details") : t("显示详情", "Show details")}</MarkerContent><MarkerIcon className="ms-auto"><ArrowRightIcon /></MarkerIcon>
          </Marker>
          <p id="demo-marker-detail" hidden={!showDetail} className="text-sm text-muted-foreground">{t("本次检查已完成。", "This check is complete.")}</p>
          <Marker className="justify-center"><MarkerContent><strong>{t("林雨", "Lin Yu")}</strong>{t(" 加入了对话", " joined the conversation")}</MarkerContent></Marker>
          <Marker className="flex-col"><MarkerIcon><UsersIcon /></MarkerIcon><MarkerContent>{t("组员均已就绪", "Everyone is ready")}</MarkerContent></Marker>
        </div>
      </ControlExample>
      <div id="demo-marker-activity" className="grid content-start gap-6">
        <ControlExample title={t("底部分隔线", "Border")}>
          <div className="grid gap-3">
            <Marker variant="border"><MarkerIcon><GitBranchIcon /></MarkerIcon><MarkerContent>{t("已切换到预发布分支", "Switched to the release branch")}</MarkerContent></Marker>
            <Marker variant="border"><MarkerIcon><FileIcon /></MarkerIcon><MarkerContent>{t("已查看 4 个文件", "Reviewed 4 files")}</MarkerContent></Marker>
          </div>
        </ControlExample>
        <ControlExample title={t("行内分隔线", "Separator")}>
          <Marker variant="separator"><MarkerIcon><Clock3Icon /></MarkerIcon><MarkerContent>{t("处理用时 42 秒", "Worked for 42 seconds")}</MarkerContent></Marker>
        </ControlExample>
        <ControlExample title={t("手风琴", "Accordion")}>
          <Accordion>
            <AccordionItem value="files">
              <AccordionTrigger>{t("展开活动记录", "Show activity log")}</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-3 pt-2">
                  <Marker variant="separator"><MarkerContent>{t("检查完成", "Review complete")}</MarkerContent></Marker>
                  <Marker><MarkerIcon><CheckIcon /></MarkerIcon><MarkerContent>{t("已检查组件样式", "Checked component styles")}</MarkerContent></Marker>
                  <Marker><MarkerContent><a href="https://github.com/lenuxo/dolingo-ui/releases">{t("查看更新记录", "Read the release notes")}</a></MarkerContent></Marker>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ControlExample>
        <ControlExample title={t("抽屉", "Drawer")}>
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" className="justify-self-start" />}><SearchIcon aria-hidden="true" />{t("查看 4 个文件", "View 4 files")}</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{t("已检查的文件", "Reviewed files")}</DrawerTitle>
                <DrawerDescription>{t("本次活动涉及的组件和主题文件。", "Component and theme files from this activity.")}</DrawerDescription>
              </DrawerHeader>
              <DrawerBody>
                <ul className="mx-auto grid max-w-lg gap-3">
                  {files.map((file) => <li key={file}><Marker variant="border"><MarkerIcon><FileIcon /></MarkerIcon><MarkerContent>{file}</MarkerContent></Marker></li>)}
                </ul>
              </DrawerBody>
              <DrawerFooter><DrawerClose render={<Button variant="outline" className="self-center" />}>{t("关闭", "Close")}</DrawerClose></DrawerFooter>
            </DrawerContent>
          </Drawer>
        </ControlExample>
      </div>
    </div>
  );
}
