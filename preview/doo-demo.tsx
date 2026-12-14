import { useState } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import { Doo, type DooPose } from "@/components/ui/doo";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useText } from "@/hooks/use-dolingo-locale";
import { CommandSnippet } from "./command-snippet";
import { LessonPlayground } from "./doo-lesson-demo";
import LogoDemo from "./logo-demo";
import { pointerHints, scenes } from "./doo-scenes";
import { installCommand } from "./site-data";

export function DooPlayground({ initial }: { initial?: DooPose }) {
  const t = useText();
  const [pose, setPose] = useState<DooPose>(initial ?? "default");
  const [size, setSize] = useState(160);
  const [animated, setAnimated] = useState(true);
  const [interactive, setInteractive] = useState(true);
  const [original, setOriginal] = useState(false);
  const [bg, setBg] = useState("grid");
  const args = [`pose="${pose}"`, `size={${size}}`, original && 'color="original"', animated && "animated", interactive && "interactive"];
  const code = `import { Doo } from "@/components/ui/doo";

<Doo ${args.filter(Boolean).join(" ")} />`;
  return (
    <div className="grid min-w-0 w-full gap-4 text-sm">
      <div className="grid min-w-0 place-items-center rounded-xl border py-3" style={{
        minHeight: 208, background: bg === "grid" ? "repeating-conic-gradient(#e6ebee 0 25%, white 0 50%) 0 0 / 24px 24px" :
          bg === "dark" ? "#14232a" : "#fff",
      }}>
        <Doo pose={pose} size={size} animated={animated} interactive={interactive} color={original ? "original" : "theme"} />
      </div>
      <div className="grid grid-cols-2 items-end gap-3">
        {!initial && <label className="grid gap-1">{t("动作", "Pose")}
          <NativeSelect className="w-full" value={pose} onChange={e => setPose(e.target.value as DooPose)}>
            {scenes.map(s => <NativeSelectOption key={s.id} value={s.id}>{t(...s.name)}</NativeSelectOption>)}
          </NativeSelect>
        </label>}
        <label className="grid gap-1">{t("预览背景", "Backdrop")}
          <NativeSelect className="w-full" value={bg} onChange={e => setBg(e.target.value)}>
            <NativeSelectOption value="grid">{t("透明", "Transparent")}</NativeSelectOption>
            <NativeSelectOption value="light">{t("浅色", "Light")}</NativeSelectOption>
            <NativeSelectOption value="dark">{t("深色", "Dark")}</NativeSelectOption>
          </NativeSelect>
        </label>
        <div className={initial ? "grid gap-2" : "col-span-2 grid gap-2"}>
          <span>{t("宽度", "Width")} · {size} px</span>
          <Slider aria-label={t("宽度", "Width")} min={64} max={240} step={8} value={size} onValueChange={setSize} />
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-3">
        {([[t("原色", "Original colors"), original, setOriginal], [t("待机动画", "Idle motion"), animated, setAnimated],
          [t("指针交互", "Pointer interaction"), interactive, setInteractive]] as const).map(([label, value, set]) =>
          <label key={label} className="flex items-center gap-2"><Switch checked={value} onCheckedChange={set} />{label}</label>)}
      </div>
      {interactive && <p className="text-muted-foreground motion-reduce:hidden">{t(...pointerHints[pose])}</p>}
      {initial && <CommandSnippet command={installCommand("doo")} label={t("Doo 安装命令", "Doo install command")} />}
      <CodeBlock title="Doo.tsx" code={code} language="tsx" copy wrap />
    </div>
  );
}

export default { doo: DooPlayground, "doo-lesson": LessonPlayground, "brand-logo": LogoDemo };
