import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Questionnaire, type QuestionnaireQuestion } from "@/components/ui/questionnaire";
import { useText } from "@/hooks/use-dolingo-locale";
import { ControlExample } from "./control-example";

function PlanDialog({ questions }: { questions: readonly QuestionnaireQuestion[] }) {
  const t = useText();
  const [saved, setSaved] = useState(false);

  return (
    <div className="grid justify-items-start gap-3">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" size="sm" />} onClick={() => setSaved(false)}>
          {t("打开问卷", "Open questionnaire")}
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("工作区反馈", "Workspace feedback")}</DialogTitle>
            <DialogDescription>{t("回答三道题，确定下一次改进的优先级。", "Answer three questions to prioritize the next improvement.")}</DialogDescription>
          </DialogHeader>
          <Questionnaire questions={questions} shortcutKeys="none" onComplete={() => setSaved(true)} />
          <DialogFooter>
            <DialogClose render={<Button variant="outline" size="sm" />}>{t("关闭问卷", "Close questionnaire")}</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {saved && t("已收到这份问卷的答案。", "Answers received for this questionnaire.")}
      </p>
    </div>
  );
}

export function DemoQuestionnaire() {
  const t = useText();
  const plan: QuestionnaireQuestion[] = [
    {
      id: "priority",
      title: t("我们应该优先改进什么？", "What should we improve first?"),
      description: t("选择一个方向，也可以填写自己的建议。", "Choose one direction or enter your own suggestion."),
      options: [
        { value: "navigation", label: t("导航", "Navigation"), description: t("让常用页面更容易找到。", "Make frequently used pages easier to find.") },
        { value: "shortcuts", label: t("快捷键", "Shortcuts"), description: t("减少重复操作的步骤。", "Reduce the steps in repeated tasks.") },
        { value: "feedback", label: t("状态反馈", "Status feedback"), description: t("让用户更清楚地看到保存和同步结果。", "Make save and sync results clearer.") },
      ],
      other: { label: t("其他建议", "Other suggestion"), placeholder: t("输入你的建议…", "Enter another suggestion…"), maxLength: 140 },
    },
    {
      id: "handoff",
      title: t("交接时需要提供哪些材料？", "What should the handoff include?"),
      description: t("可以多选，也可以跳过这道题。", "Select all that apply, or skip this question."),
      multiple: true,
      optional: true,
      options: [
        { value: "summary", label: t("简要说明", "Summary") },
        { value: "example", label: t("可运行示例", "Working example") },
        { value: "questions", label: t("待确认问题", "Open questions") },
      ],
    },
    {
      id: "review",
      title: t("什么时候回顾改进结果？", "When should we review the changes?"),
      options: [
        { value: "week", label: t("本周", "This week") },
        { value: "next", label: t("下一个周期", "Next cycle") },
        { value: "later", label: t("稍后再看", "Later") },
      ],
    },
  ];
  const reminder: QuestionnaireQuestion[] = [{
    id: "reminder",
    title: t("你希望何时收到提醒？", "When would you like a reminder?"),
    options: [
      { value: "morning", label: t("上午", "Morning") },
      { value: "afternoon", label: t("下午", "Afternoon") },
      { value: "evening", label: t("晚上", "Evening") },
    ],
  }];
  const access: QuestionnaireQuestion[] = [{
    id: "access",
    title: t("选择文件访问范围", "Choose file access"),
    description: t("当前工作区仅允许成员访问。", "Only workspace members can access files under the current settings."),
    options: [
      { value: "private", label: t("仅自己", "Only me"), description: t("只在个人文件列表中显示。", "Show the file only in your personal list.") },
      { value: "team", label: t("工作区成员", "Workspace members"), description: t("让同一工作区的成员查看。", "Let members of the same workspace view the file.") },
      { value: "public", label: t("公开链接", "Public link"), disabled: true },
    ],
  }];

  return (
    <div className="grid w-full min-w-0 items-start gap-x-8 gap-y-7 lg:grid-cols-2">
      <ControlExample title={t("独立", "Standalone")}><Questionnaire questions={plan} /></ControlExample>
      <ControlExample title={t("卡片", "Card")}><Questionnaire questions={plan} variant="card" /></ControlExample>
      <ControlExample title={t("对话框", "Dialog")}><PlanDialog questions={plan} /></ControlExample>
      <ControlExample title={t("无说明", "No Description")}><Questionnaire questions={reminder} /></ControlExample>
      <ControlExample title={t("禁用选项", "Disabled Choice")}><Questionnaire questions={access} shortcutKeys="none" showProgress={false} /></ControlExample>
    </div>
  );
}
