import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, CircleAlert, RotateCcw, Trophy } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Spinner } from "@/components/ui/spinner";
import { useText } from "@/hooks/use-dolingo-locale";
import { CommandSnippet } from "./command-snippet";
import { components } from "./catalog-data";
import { LinkButton } from "./link-button";
import { catalogHref, componentHref, guideHref } from "./routes";
import { installCommand } from "./site-data";

type Copy = readonly [string, string];
type Sample = { type: "button"; variant: "default" | "secondary" | "outline" }
  | { type: "status"; variant: "saving" | "saved" | "failed" }
  | { type: "progress"; value: number };
type Choice = { value: string; label: Copy; sample: Sample };
type Question = {
  component: string;
  topic: Copy;
  prompt: Copy;
  context: Copy;
  correct: string;
  explanation: Copy;
  hint: Copy;
  choices: readonly Choice[];
};

const questions = [
  {
    component: "button",
    topic: ["选择主要操作", "Choose a primary action"],
    prompt: ["哪个按钮适合做主要操作？", "Which button should be the primary action?"],
    context: ["想象这是一个设置页面。你希望用户完成设置后进入下一步。", "Imagine a settings screen. You want the user to move to the next step when they are ready."],
    correct: "continue",
    explanation: ["默认绿色按钮用于当前页面最重要的操作。", "The default green button highlights the most important action on the screen."],
    hint: ["找一找表示进入下一步的操作。保存草稿和取消都不会继续流程。", "Look for the action that moves the user forward. Saving a draft and canceling both leave the flow unfinished."],
    choices: [
      { value: "draft", label: ["保存草稿", "Save draft"], sample: { type: "button", variant: "secondary" } },
      { value: "continue", label: ["继续", "Continue"], sample: { type: "button", variant: "default" } },
      { value: "cancel", label: ["取消", "Cancel"], sample: { type: "button", variant: "outline" } },
    ],
  },
  {
    component: "spinner",
    topic: ["反馈保存状态", "Show a saving state"],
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
    component: "progress",
    topic: ["展示任务进度", "Show task progress"],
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

const mascot = new URL("./assets/lesson-chameleon.webp", import.meta.url).href;

function ChoiceSample({ choice }: { choice: Choice }) {
  const t = useText();
  const { sample } = choice;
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
          <div className="lesson-progress-heading"><span>{t("入门练习", "Getting started")}</span><span className="text-muted-foreground tabular-nums">{current ? t(`第 ${count} / ${questions.length} 题`, `Question ${count} of ${questions.length}`) : t("练习完成", "Lesson complete")}</span></div>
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
                <img className="lesson-mascot" src={mascot} alt="" width={440} height={284} />
              </div>
              <RadioGroup key={step} className="lesson-choices" aria-labelledby={`${id}-prompt`} aria-describedby={`${id}-context`} value={answer} readOnly={feedback !== null} onValueChange={(value) => { if (!feedback) setState({ step, answer: String(value), feedback: null }); }} onKeyDown={shortcut}>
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
              ) : <p className="lesson-dock-note">{t("选择一个选项，然后检查答案。", "Choose an option, then check your answer.")}</p>}
              <Button type="submit" disabled={!answer} variant={feedback === "incorrect" ? "outline" : "default"} className="lesson-action">
                {feedback === "correct" ? count === questions.length ? t("完成练习", "Finish lesson") : t("下一题", "Next question") : feedback === "incorrect" ? t("再试一次", "Try again") : t("检查答案", "Check answer")}
                {feedback === "correct" && <ArrowRight data-icon="inline-end" aria-hidden="true" />}
              </Button>
            </CardFooter>
          </form>
        ) : (
          <CardContent className="lesson-finish">
            <div className="lesson-finish-mark"><Trophy aria-hidden="true" /></div>
            <h2 ref={heading} tabIndex={-1}>{t("入门练习完成！", "Lesson complete!")}</h2>
            <p>{t("你已体验主要按钮、加载反馈和任务进度。接下来可以试试更多组件，或把第一个组件装进项目。", "You’ve practiced primary buttons, loading feedback, and progress. Explore more components or add the first one to your project.")}</p>
            <div className="lesson-finish-actions"><LinkButton href={catalogHref}>{t("浏览组件", "Browse components")}<ArrowRight data-icon="inline-end" aria-hidden="true" /></LinkButton><Button type="button" variant="ghost" onClick={restart}>{t("再练一次", "Practice again")}</Button></div>
          </CardContent>
        )}
      </Card>
    </section>
  );
}

export default function Home() {
  const t = useText();
  const [lesson, setLesson] = useState(initialLesson);
  const done = lesson.step + Number(lesson.feedback === "correct");

  return (
    <div className="site-bound lesson-home">
      <header className="lesson-intro">
        <Badge variant="secondary" className="lesson-intro-tag"><BookOpen aria-hidden="true" />{t("组件入门课", "Component starter lesson")}</Badge>
        <h1>{t("动手练习，认识", "Learn by doing with")} <span>Dolingo UI</span></h1>
        <p>{t(`通过三个小练习体验真实组件，然后按需安装 ${components.length} 个 shadcn 组件。`, `Try real components in three quick exercises, then add what you need from ${components.length} shadcn components.`)}</p>
      </header>
      <Card className="lesson-install" size="sm">
        <CardHeader><h2>{t("快速接入", "Quick install")}</h2></CardHeader>
        <CardContent className="grid gap-2.5">
          <CommandSnippet command={installCommand("button")} label={t(" Button 安装命令", "Button install command")} />
          <a href={guideHref("registry")} className="site-text-link lesson-registry-link">{t("第一次使用？配置 @dolingo", "First time? Configure @dolingo")} <ArrowUpRight aria-hidden="true" /></a>
        </CardContent>
      </Card>
      <Lesson state={lesson} setState={setLesson} />
      <aside className="lesson-rail" aria-label={t("练习路线", "Lesson plan")}>
        <h2>{t("本课内容", "In this lesson")}</h2>
        <ol>
          {questions.map((question, index) => (
            <li key={question.component}>
              <a href={componentHref(question.component)} aria-current={index === lesson.step ? "step" : undefined} className="lesson-rail-entry" data-done={index < done || undefined}>
                <span className="lesson-step-marker" aria-hidden="true">{index < done ? <Check /> : index + 1}</span>
                <span><strong>{t(...question.topic)}</strong><small>{question.component[0].toUpperCase() + question.component.slice(1)}</small></span>
                <ArrowUpRight className="lesson-step-link" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
        <LinkButton variant="ghost" size="sm" href={catalogHref} className="lesson-catalog-link normal-case tracking-normal">
          {t(`浏览全部 ${components.length} 个组件`, `Browse all ${components.length} components`)}<ArrowRight data-icon="inline-end" aria-hidden="true" />
        </LinkButton>
      </aside>
    </div>
  );
}
