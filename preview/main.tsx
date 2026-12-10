import { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Blocks,
  Check,
  Copy,
  Code2,
  Moon,
  SlidersHorizontal,
  Sun,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { toast } from "sonner";

import theme from "../public/r/theme.json";
import "./style.css";

const source = "https://github.com/lenuxo/dolingo-ui";
const groups = [
  {
    label: "操作",
    count: 4,
    Gallery: lazy(async () => gallery(await import("./actions"))),
  },
  {
    label: "表单与选择",
    count: 14,
    Gallery: lazy(async () => gallery(await import("./forms"))),
  },
  {
    label: "导航与菜单",
    count: 9,
    Gallery: lazy(async () => gallery(await import("./navigation"))),
  },
  {
    label: "弹层与提示",
    count: 7,
    Gallery: lazy(async () => gallery(await import("./overlays"))),
  },
  {
    label: "内容与数据",
    count: 10,
    Gallery: lazy(async () => gallery(await import("./content"))),
  },
  {
    label: "布局与展开",
    count: 5,
    Gallery: lazy(async () => gallery(await import("./layout"))),
  },
  {
    label: "状态与反馈",
    count: 5,
    Gallery: lazy(async () => gallery(await import("./feedback"))),
  },
];
for (const mode of ["light", "dark"] as const) {
  const style = document.createElement("style");
  style.textContent =
    (mode === "light" ? ":root" : ".dark") +
    "{" +
    Object.entries(theme.cssVars[mode])
      .map(([k, v]) => "--" + k + ":" + v + ";")
      .join("") +
    "}";
  document.head.append(style);
}
function Install({ id }: { id: string }) {
  const cmd = "pnpm dlx shadcn@latest add @dolingo/" + id;
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("请选中下方命令，手动复制。");
    }
  }
  return (
    <div className="install">
      <Terminal size={15} />
      <code>{cmd}</code>
      <button
        onClick={copy}
        aria-label={"复制 " + id + " 安装命令"}
        title={copied ? "已复制" : "复制安装命令"}
      >
        {copied ? <Check /> : <Copy />}
      </button>
    </div>
  );
}
function ThemePanel() {
  const [auto, setAuto] = useState(true);
  const [intensity, setIntensity] = useState(68);
  return (
    <div className="hero-panel">
      <div className="panel-head">
        <div className="chip-icon">
          <SlidersHorizontal size={19} />
        </div>
        <strong>工作区偏好</strong>
        <Badge variant="secondary">交互预览</Badge>
      </div>
      <label className="setting">
        自动保存
        <Switch checked={auto} onCheckedChange={setAuto} />
      </label>
      <div className="setting">
        <span>预览缩放</span>
        <b>{intensity}%</b>
      </div>
      <Slider
        aria-label="预览缩放"
        value={[intensity]}
        onValueChange={(v) => setIntensity(Array.isArray(v) ? v[0] : v)}
      />
      <Button
        className="mt-5 w-full"
        onClick={() =>
          toast.success("偏好已应用", {
            description:
              "自动保存" +
              (auto ? "开启" : "关闭") +
              " · 缩放 " +
              intensity +
              "%",
          })
        }
      >
        应用偏好
      </Button>
    </div>
  );
}
function gallery({
  default: items,
}: {
  default: { id: string; label: string; Demo: React.ComponentType }[];
}) {
  return {
    default: () => (
      <div className="gallery">
        {items.map(({ id, label, Demo }) => (
          <article key={id} id={"demo-" + id}>
            <div className="tile-head">
              <h3>
                {id
                  .split("-")
                  .map((w) =>
                    w === "otp"
                      ? "OTP"
                      : w.charAt(0).toUpperCase() + w.slice(1),
                  )
                  .join(" ")}
              </h3>
              <span>{label}</span>
            </div>
            <div className="stage">
              <Demo />
            </div>
            <Install id={id} />
          </article>
        ))}
      </div>
    ),
  };
}
function App() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);
  const group = groups[active];
  return (
    <TooltipProvider>
      <header className="mast">
        <div className="bound mast-inner">
          <a className="brand" href="#">
            <span className="mark">
              <Blocks size={19} />
            </span>
            Dolingo UI
          </a>
          <nav>
            <a href="#catalog">组件目录</a>
            <a href={source} aria-label="GitHub 仓库">
              <Code2 size={19} />
            </a>
            <button
              aria-label={dark ? "切换到浅色" : "切换到深色"}
              onClick={() => {
                document.documentElement.classList.toggle("dark", !dark);
                setDark(!dark);
              }}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </nav>
        </div>
      </header>
      <main className="bound">
        <section className="hero">
          <div>
            <div className="release">
              <i /> React 组件库 <span>/</span> v0.1.1
            </div>
            <h1>
              Dolingo <em>UI.</em>
            </h1>
            <p>
              54 个开源 React
              组件。切换状态、试用交互，把需要的组件装进你的项目。
            </p>
            <div className="hero-links">
              <a className="primary-link" href="#catalog">
                浏览组件 <ArrowDown size={16} />
              </a>
              <a href={source + "/blob/main/README.zh-CN.md#安装"}>
                安装指南 <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="panel-stage">
            <ThemePanel />
          </div>
        </section>
        <section id="catalog">
          <div className="catalog-head">
            <h2>组件目录</h2>
            <span>54 个组件 · 7 个分类</span>
          </div>
          <div className="categories" aria-label="组件分类">
            {groups.map((g, i) => (
              <button
                key={g.label}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {g.label}
                <small>{g.count}</small>
              </button>
            ))}
          </div>
          <Suspense fallback={<p role="status">正在加载组件…</p>}>
            <group.Gallery />
          </Suspense>
        </section>
      </main>
      <footer className="bound">
        <span>Dolingo UI</span>
        <a href={source + "/blob/main/LICENSE"}>MIT License ↗</a>
      </footer>
      <Toaster theme={dark ? "dark" : "light"} />
    </TooltipProvider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
