import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Check, CircleAlert, RotateCcw, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Spinner } from "@/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useText } from "@/hooks/use-dolingo-locale";
import { CopyForAI } from "./copy-for-ai";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CommandSnippet } from "./command-snippet";
import { components } from "./catalog-data";
import { DooLesson, type DooLessonState } from "@/components/ui/doo-lesson";
import { Doo, type DooPose } from "@/components/ui/doo";
import { LinkButton } from "./link-button";
import { brandHref, catalogHref, componentHref, guideHref } from "./routes";
import { installCommand, siteDescription } from "./site-data";

type Copy = readonly [string, string];
type Sample = { type: "button"; variant: "default" | "secondary" | "outline" }
  | { type: "status"; variant: "saving" | "saved" | "failed" }
  | { type: "progress"; value: number }
  | { type: "doo"; pose: DooPose };
type Choice = { value: string; label: Copy; sample: Sample };
type Question = {
  coach?: DooLessonState;
  prompt: Copy;
  context: Copy;
  correct: string;
  explanation: Copy;
  hint: Copy;
  choices: readonly Choice[];
};

const questions = [
  {
    coach: "idle",
    prompt: ["哪个按钮适合做主要操作？", "Which button should be the primary action?"],
    context: ["用户已完成设置，准备进入下一步。", "The user has finished setup and is ready to move on."],
    correct: "continue",
    explanation: ["默认主色按钮用于当前页面最重要的操作。", "The default primary button highlights the most important action on the screen."],
    hint: ["找一找表示进入下一步的操作。保存草稿和取消都不会继续流程。", "Look for the action that moves the user forward. Saving a draft and canceling both leave the flow unfinished."],
    choices: [
      { value: "draft", label: ["保存草稿", "Save draft"], sample: { type: "button", variant: "secondary" } },
      { value: "continue", label: ["继续", "Continue"], sample: { type: "button", variant: "default" } },
      { value: "cancel", label: ["取消", "Cancel"], sample: { type: "button", variant: "outline" } },
    ],
  },
  {
    prompt: ["哪个 Doo 适合空状态？", "Which Doo fits an empty search result?"],
    context: ["搜索已完成，没有匹配的内容。点选一个 Doo 来告诉用户。", "The search finished with no matches. Choose a Doo to show the user."],
    correct: "empty",
    explanation: ['用 <Doo pose="empty" /> 表示暂无内容，搭配「试试其他关键词」给出下一步建议。', 'Use <Doo pose="empty" /> with a suggestion like “Try another keyword.”'],
    hint: ["搜索成功了，只是没有找到内容。看看哪个 Doo 正在找东西。", "The search worked. Look for the Doo that’s looking for something."],
    choices: [
      { value: "error", label: ["警告标志", "Warning sign"], sample: { type: "doo", pose: "error" } },
      { value: "loading", label: ["旋转圆环", "Spinning ring"], sample: { type: "doo", pose: "loading" } },
      { value: "empty", label: ["空盒子", "Empty box"], sample: { type: "doo", pose: "empty" } },
    ],
  },
  {
    coach: "thinking",
    prompt: ["正在保存时应该显示什么？", "What should you show while saving?"],
    context: ["用户刚点击保存，服务器还没有返回结果。", "The user just clicked Save. The server hasn’t responded yet."],
    correct: "saving",
    explanation: ["Spinner 配合短文案，能告诉用户操作仍在进行。", "A Spinner and a short label tell the user the operation is still running."],
    hint: ["请求还没有结果。选一个能表示操作正在进行的状态。", "The request hasn't finished. Pick the state that communicates work in progress."],
    choices: [
      { value: "saving", label: ["保存中", "Saving"], sample: { type: "status", variant: "saving" } },
      { value: "saved", label: ["已保存", "Saved"], sample: { type: "status", variant: "saved" } },
      { value: "failed", label: ["保存失败", "Save failed"], sample: { type: "status", variant: "failed" } },
    ],
  },
  {
    coach: "idea",
    prompt: ["哪一条进度代表完成了三分之二？", "Which bar shows two of three tasks complete?"],
    context: ["三个任务里已经完成两个，还有最后一个待办。", "Two tasks are done. One is still to do."],
    correct: "two",
    explanation: ["给 Progress 传入当前值 2 和最大值 3，填充就会占三分之二。", "Give Progress a value of 2 and a maximum of 3 to fill two thirds of the track."],
    hint: ["找到已经超过一半、但还没有填满的进度。", "Look for the bar that is past halfway and still has space left."],
    choices: [
      { value: "one", label: ["1 / 3", "1 / 3"], sample: { type: "progress", value: 1 } },
      { value: "three", label: ["3 / 3", "3 / 3"], sample: { type: "progress", value: 3 } },
      { value: "two", label: ["2 / 3", "2 / 3"], sample: { type: "progress", value: 2 } },
    ],
  },
] satisfies readonly Question[];

function ChoiceSample({ choice }: { choice: Choice }) {
  const t = useText();
  const { sample } = choice;
  if (sample.type === "doo") {
    return <Doo pose={sample.pose} size={132} animated interactive />;
  }
  if (sample.type === "button") {
    return <span className={`${buttonVariants({ size: "sm", variant: sample.variant })} lesson-button-sample`}>{t(...choice.label)}</span>;
  }
  if (sample.type === "progress") {
    return <span className="lesson-progress-sample"><strong>{t(...choice.label)}</strong><Progress value={sample.value} max={3} /></span>;
  }
  const icons = { saving: <Spinner aria-hidden="true" />, saved: <Check aria-hidden="true" />, failed: <CircleAlert aria-hidden="true" /> };
  return <Badge variant={sample.variant === "failed" ? "destructive" : sample.variant === "saving" ? "secondary" : "outline"} className="lesson-status-sample">{icons[sample.variant]}{t(...choice.label)}</Badge>;
}

type LessonState = { step: number; answer: string; feedback: "correct" | "incorrect" | null };
const initialLesson: LessonState = { step: 0, answer: "", feedback: null };

function Lesson({ state, setState }: { state: LessonState; setState: (state: LessonState) => void }) {
  const t = useText();
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const focusTarget = useRef<"question" | "choice" | null>(null);
  const { step, answer, feedback } = state;
  const current: Question | undefined = questions[step];
  const completed = step + Number(feedback === "correct");

  useEffect(() => {
    if (focusTarget.current === "question") heading.current?.focus();
    if (focusTarget.current === "choice") document.getElementById(`${id}-option-0`)?.focus();
    focusTarget.current = null;
  }, [step, feedback, id]);

  function restart() {
    if (step !== 0 || feedback) focusTarget.current = "question";
    else heading.current?.focus();
    setState(initialLesson);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!current) return;
    if (feedback === "incorrect") {
      focusTarget.current = "choice";
      setState({ step, answer: "", feedback: null });
    } else if (feedback === "correct") {
      focusTarget.current = "question";
      setState({ step: step + 1, answer: "", feedback: null });
    } else if (answer) {
      setState({ step, answer, feedback: answer === current.correct ? "correct" : "incorrect" });
    }
  }

  function shortcut(event: KeyboardEvent<HTMLDivElement>) {
    if (!current || feedback || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!/^[1-3]$/.test(event.key)) return;
    const index = Number(event.key) - 1;
    const option = current.choices[index];
    event.preventDefault();
    setState({ step, answer: option.value, feedback: null });
    document.getElementById(`${id}-option-${index}`)?.focus();
  }

  const lessonName = t("首页入门练习", "Getting started lesson");
  const count = current ? step + 1 : questions.length;
  return (
    <section className="home-lesson" aria-label={lessonName}>
      <Card className="lesson-card">
        <CardHeader className="lesson-status">
          <div className="lesson-progress-heading"><span>{t("和 Doo 一起练习", "Practice with Doo")}</span><span className="text-muted-foreground tabular-nums">{current ? t(`第 ${count} / ${questions.length} 题`, `Question ${count} of ${questions.length}`) : t("练习完成", "Lesson complete")}</span></div>
          <Progress value={completed} max={questions.length} aria-label={t("课程进度", "Lesson progress")} />
          <Button type="button" variant="ghost" size="icon-xs" className="lesson-restart" disabled={!step && !answer} onClick={restart} title={t("重新开始", "Restart lesson")} aria-label={t("重新开始练习", "Restart lesson")}><RotateCcw aria-hidden="true" /></Button>
        </CardHeader>
        {current ? (
          <form onSubmit={submit} className="lesson-form">
            <CardContent className="lesson-question">
              <div className="lesson-prompt">
                <div>
                  <h2 ref={heading} id={`${id}-prompt`} tabIndex={-1}>{t(...current.prompt)}</h2>
                  <p id={`${id}-context`}>{t(...current.context)}</p>
                </div>
                <DooLesson state={feedback ?? (answer ? "encourage" : current.coach ?? "thinking")}
                  style={{ width: "clamp(4.5rem, 15vw, 8rem)" }} />
              </div>
              <RadioGroup key={step} className="lesson-choices" data-sample={current.choices[0].sample.type} aria-labelledby={`${id}-prompt`} aria-describedby={`${id}-context`} value={answer} readOnly={feedback !== null} onValueChange={(value) => { if (!feedback) setState({ step, answer: String(value), feedback: null }); }} onKeyDown={shortcut}>
                {current.choices.map((choice, index) => (
                  <label key={choice.value} className="lesson-option" htmlFor={`${id}-option-${index}`} data-selected={choice.value === answer || undefined} data-result={choice.value === answer ? feedback ?? undefined : undefined}>
                    <RadioGroupItem id={`${id}-option-${index}`} aria-label={t(...choice.label)} aria-keyshortcuts={String(index + 1)} value={choice.value} />
                    <span className="lesson-option-example" aria-hidden="true"><ChoiceSample choice={choice} /></span>
                    <Kbd aria-hidden="true" className="lesson-key">{index + 1}</Kbd>
                  </label>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter className="lesson-dock" data-feedback={feedback ?? undefined}>
              {feedback ? (
                <Alert className="lesson-feedback" role="status" variant={feedback === "incorrect" ? "destructive" : "default"}>
                  {feedback === "correct" ? <Check aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
                  <AlertTitle>{feedback === "correct" ? t("答对了！", "That’s right!") : t("再想一想", "Not quite")}</AlertTitle>
                  <AlertDescription>{t(...(feedback === "correct" ? current.explanation : current.hint))}</AlertDescription>
                </Alert>
              ) : null}
              <Button type="submit" disabled={!answer} variant={feedback === "incorrect" ? "outline" : "default"} className="lesson-action">
                {feedback === "correct" ? count === questions.length ? t("完成练习", "Finish lesson") : t("下一题", "Next question") : feedback === "incorrect" ? t("再试一次", "Try again") : t("检查答案", "Check answer")}
                {feedback === "correct" && <ArrowRight data-icon="inline-end" aria-hidden="true" />}
              </Button>
            </CardFooter>
          </form>
        ) : (
          <CardContent className="lesson-finish">
            <DooLesson state="completed" size={152} />
            <h2 ref={heading} tabIndex={-1}>{t("入门练习完成！", "Lesson complete!")}</h2>
            <p>{t("你和 Doo 一起完成了按钮、空状态、加载反馈和进度条练习。", "You and Doo explored buttons, empty states, loading feedback, and progress bars.")}</p>
            <div className="lesson-finish-actions"><LinkButton href={catalogHref}>{t("浏览组件", "Browse components")}<ArrowRight data-icon="inline-end" aria-hidden="true" /></LinkButton><LinkButton href={componentHref("doo-lesson")} className="normal-case" variant="outline">{t("试用 DooLesson", "Try DooLesson")}</LinkButton><Button type="button" variant="ghost" onClick={restart}>{t("再练一次", "Practice again")}</Button></div>
          </CardContent>
        )}
      </Card>
    </section>
  );
}

export default function Home() {
  const t = useText();
  const [lesson, setLesson] = useState(initialLesson);

  return (
    <div className="site-bound lesson-home">
      <header className="lesson-intro">
        <div className="lesson-wordmark">
          <Tooltip>
            <TooltipTrigger render={<a href={brandHref} />} className="lesson-doo"
              aria-label={t("认识一下Doo，打开品牌设计页", "Meet Doo on the brand page")}>
              <Doo animated interactive size={192} />
            </TooltipTrigger>
            <TooltipContent side="right">{t("认识一下Doo", "Meet Doo")}</TooltipContent>
          </Tooltip>
          <h1>Dolingo UI</h1>
        </div>
        <p>{t(...siteDescription)}</p>
        <div className="lesson-install">
          <Tabs defaultValue="ai" className="gap-3">
            <TabsList className="self-center" aria-label={t("接入方式", "Setup method")}>
              <TabsTrigger value="ai"><Sparkles aria-hidden="true" /> AI</TabsTrigger>
              <TabsTrigger value="npm" className="normal-case">npm</TabsTrigger>
              <TabsTrigger value="pnpm" className="normal-case">pnpm</TabsTrigger>
            </TabsList>
            <TabsContent value="ai" className="grid gap-3">
              <CopyForAI scope="home" />
              <span className="text-sm text-muted-foreground">{t("粘贴给 AI 编程助手，让它配置项目并接入第一个按钮。", "Paste into your AI coder to configure the project and add a button.")}</span>
            </TabsContent>
            {(["npm", "pnpm"] as const).map(manager => (
              <TabsContent key={manager} value={manager}>
                <CommandSnippet command={installCommand("button", manager)} label={t(` ${manager} 安装命令`, `${manager} install command`)} />
                <a href={guideHref("registry")} className="lesson-registry-link">
                  {t("首次接入？先配置 @dolingo", "First install? Set up @dolingo")}<ArrowRight aria-hidden="true" />
                </a>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </header>
      <Lesson state={lesson} setState={setLesson} />
      {lesson.step < questions.length && (
        <LinkButton variant="ghost" href={catalogHref} className="lesson-catalog-link">
          {t(`浏览全部 ${components.length} 个组件`, `Browse all ${components.length} components`)}<ArrowRight data-icon="inline-end" aria-hidden="true" />
        </LinkButton>
      )}
    </div>
  );
}
