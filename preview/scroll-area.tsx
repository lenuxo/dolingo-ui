import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

export function DemoScrollArea() {
  const t = useText();
  const entries = [
    [t("调研", "Research"), t("整理访谈笔记", "Organize interview notes")],
    [t("草稿", "Draft"), t("拟定内容结构", "Outline the content")],
    [t("设计", "Design"), t("制作第一版", "Build the first version")],
    [t("评审", "Review"), t("确认修改意见", "Review the feedback")],
    [t("发布", "Publish"), t("更新发布记录", "Update the changelog")],
  ];
  const frame = "w-full max-w-full overflow-hidden rounded-[16px] border border-border bg-card";

  return (
    <div className="grid w-full min-w-0 items-start gap-6 md:grid-cols-2">
      <ControlExample title={t("纵向滚动", "Vertical")}>
        <ScrollArea
          className={frame + " h-52"}
          viewportProps={{ role: "region", "aria-label": t("文档版本", "Document versions") }}
        >
          <ol className="divide-y px-4 pe-6 text-sm">
            {Array.from({ length: 18 }, (_, index) => (
              <li key={index} className="flex items-center justify-between gap-2 py-2.5">
                <span>{t("版本", "Version")} {18 - index}</span>
                {index === 0 && <Badge variant="secondary">{t("最新", "Latest")}</Badge>}
              </li>
            ))}
          </ol>
        </ScrollArea>
      </ControlExample>
      <ControlExample title={t("横向滚动", "Horizontal")}>
        <ScrollArea
          className={frame}
          orientation="horizontal"
          viewportProps={{ role: "region", "aria-label": t("项目阶段", "Project stages") }}
        >
          <ol className="flex w-max items-stretch gap-2 p-3 pb-5">
            {entries.map(([name, task]) => (
              <li key={name} className="grid w-36 shrink-0 content-start gap-2 rounded-xl border border-border bg-muted p-3">
                <strong className="text-sm">{name}</strong>
                <span className="text-sm text-muted-foreground">{task}</span>
              </li>
            ))}
          </ol>
        </ScrollArea>
      </ControlExample>
      <div className="md:col-span-2">
        <ControlExample title={t("双轴滚动", "Both Axes")}>
          <ScrollArea
            className={frame + " h-44 max-w-md"}
            orientation="both"
            viewportProps={{ role: "region", "aria-label": t("文件活动记录", "File activity log") }}
          >
            <table className="w-max min-w-144 text-start text-sm">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  {[t("文件", "File"), t("版本", "Version"), t("状态", "Status"), t("更新时间", "Last updated")].map((column) => (
                    <th key={column} scope="col" className="px-4 py-2 text-start font-bold">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {Array.from({ length: 12 }, (_, index) => (
                  <tr key={index}>
                    <td className="px-4 py-2">notes-{String(index + 1).padStart(2, "0")}.md</td>
                    <td className="px-4 py-2">2.{10 - index % 10}</td>
                    <td className="px-4 py-2">{t("已同步", "Synced")}</td>
                    <td className="px-4 py-2">{t("今天", "Today")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        </ControlExample>
      </div>
    </div>
  );
}
