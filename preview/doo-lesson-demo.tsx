import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { DooLesson, dooLessonStates, type DooLessonState } from "@/components/ui/doo-lesson";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useText } from "@/hooks/use-dolingo-locale";

const labels: Record<DooLessonState, [string, string]> = {
  idle: ["待机", "Idle"],
  correct: ["答对", "Correct"],
  incorrect: ["答错", "Incorrect"],
  encourage: ["鼓励", "Encourage"],
  thinking: ["思考", "Thinking"],
  idea: ["灵感", "Idea"],
  waiting: ["等待", "Waiting"],
  completed: ["完成", "Completed"],
};

export function LessonPlayground({ compact = false }: { compact?: boolean }) {
  const t = useText();
  const [state, setState] = useState<DooLessonState>("correct");
  const [size, setSize] = useState(compact ? 160 : 208);
  const [animated, setAnimated] = useState(true);
  const [shading, setShading] = useState(true);
  const code = `import { DooLesson } from "@/components/ui/doo-lesson"

<DooLesson state="${state}" size={${size}}${animated ? "" : " animated={false}"}${shading ? "" : " shading={false}"} aria-label="${t(...labels[state])}" />`;
  return (
    <div className="grid w-full min-w-0 gap-4 text-sm">
      <div
        className="grid place-items-center rounded-2xl border-2 bg-card"
        style={{ minHeight: compact ? 184 : 260 }}
      >
        <DooLesson
          state={state}
          size={size}
          animated={animated}
          shading={shading}
          className="max-w-full"
          aria-label={t(...labels[state])}
        />
      </div>
      <div
        role="group"
        aria-label={t("课程状态", "Lesson state")}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {dooLessonStates.map((s) => (
          <Button
            key={s}
            size="sm"
            variant={state === s ? "default" : "outline"}
            aria-pressed={state === s}
            className="normal-case tracking-normal"
            onClick={() => setState(s)}
          >
            {t(...labels[s])}
          </Button>
        ))}
      </div>
      {!compact && (
        <>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2">
              <Switch checked={animated} onCheckedChange={setAnimated} />
              {t("动画", "Motion")}
            </label>
            <label className="flex items-center gap-2">
              <Switch checked={shading} onCheckedChange={setShading} />
              {t("光影", "Shading")}
            </label>
            <span className="tabular-nums">{size} px</span>
            <Slider
              className="min-w-28 flex-1"
              aria-label={t("尺寸", "Size")}
              min={64}
              max={240}
              step={8}
              value={size}
              onValueChange={setSize}
            />
          </div>
          <CodeBlock title="DooLesson.tsx" code={code} language="tsx" copy wrap />
        </>
      )}
    </div>
  );
}
