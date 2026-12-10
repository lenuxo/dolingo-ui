import {
  DolingoLocaleProvider,
  useDolingoLocale,
  useText,
  type DolingoLocale,
} from "@/hooks/use-dolingo-locale";
import { lazy, Suspense, useEffect, useState } from "react";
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
import { Button, buttonVariants } from "@/components/ui/button";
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
    label: ["操作", "Actions"],
    count: 4,
    Gallery: lazy(async () => gallery(await import("./actions"))),
  },
  {
    label: ["表单与选择", "Forms & selection"],
    count: 14,
    Gallery: lazy(async () => gallery(await import("./forms"))),
  },
  {
    label: ["导航与菜单", "Navigation & menus"],
    count: 9,
    Gallery: lazy(async () => gallery(await import("./navigation"))),
  },
  {
    label: ["弹层与提示", "Overlays"],
    count: 7,
    Gallery: lazy(async () => gallery(await import("./overlays"))),
  },
  {
    label: ["内容与数据", "Content & data"],
    count: 10,
    Gallery: lazy(async () => gallery(await import("./content"))),
  },
  {
    label: ["布局与展开", "Layout"],
    count: 5,
    Gallery: lazy(async () => gallery(await import("./layout"))),
  },
  {
    label: ["状态与反馈", "Feedback"],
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
  const t = useText();
  const cmd = "pnpm dlx shadcn@latest add @dolingo/" + id;
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error(
        t(
          "请选中下方命令，手动复制。",
          "Select the command and copy it manually.",
        ),
      );
    }
  }
  return (
    <div className="install">
      <Terminal size={15} />
      <code>{cmd}</code>
      <button
        onClick={copy}
        aria-label={t(`复制 ${id} 安装命令`, `Copy ${id} install command`)}
        title={
          copied
            ? t("已复制", "Copied")
            : t("复制安装命令", "Copy install command")
        }
      >
        {copied ? <Check /> : <Copy />}
      </button>
    </div>
  );
}
function ThemePanel() {
  const t = useText();
  const [auto, setAuto] = useState(true);
  const [intensity, setIntensity] = useState(68);
  return (
    <div className="hero-panel">
      <div className="panel-head">
        <div className="chip-icon">
          <SlidersHorizontal size={19} />
        </div>
        <strong>{t("工作区偏好", "Workspace preferences")}</strong>
        <Badge variant="secondary">{t("交互预览", "Live demo")}</Badge>
      </div>
      <label className="setting">
        {t("自动保存", "Autosave")}{" "}
        <Switch checked={auto} onCheckedChange={setAuto} />
      </label>
      <div className="setting">
        <span>{t("预览缩放", "Preview zoom")}</span>
        <b>{intensity}%</b>
      </div>
      <Slider
        aria-label={t("预览缩放", "Preview zoom")}
        value={[intensity]}
        onValueChange={(v) => setIntensity(Array.isArray(v) ? v[0] : v)}
      />
      <Button
        className="mt-5 w-full"
        onClick={() =>
          toast.success(t("偏好已应用", "Preferences applied"), {
            description: t(
              `自动保存${auto ? "开启" : "关闭"} · 缩放 ${intensity}%`,
              `Autosave ${auto ? "on" : "off"} · Zoom ${intensity}%`,
            ),
          })
        }
      >
        {t("应用偏好", "Apply preferences")}{" "}
      </Button>
    </div>
  );
}
function gallery({
  default: items,
}: {
  default: { id: string; title?: string; label: string; Demo: React.ComponentType }[];
}) {
  return {
    default: function Gallery() {
      const locale = useDolingoLocale();
      return (
        <div className="gallery">
          {items.map(({ id, title, label, Demo }) => (
            <article key={id} id={"demo-" + id}>
              <div className="tile-head">
                <h3>
                  {title ?? id
                    .split("-")
                    .map((w) =>
                      w === "otp"
                        ? "OTP"
                        : w.charAt(0).toUpperCase() + w.slice(1),
                    )
                    .join(" ")}
                </h3>
                {locale === "zh-CN" && <span>{label}</span>}
              </div>
              <div className="stage">
                <Demo key={locale} />
              </div>
              <Install id={id} />
            </article>
          ))}
        </div>
      );
    },
  };
}
function App({ changeLanguage }: { changeLanguage: () => void }) {
  const locale = useDolingoLocale();
  const t = useText();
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
            <button
              className="language"
              onClick={changeLanguage}
              lang={locale === "en" ? "zh-CN" : "en"}
              aria-label={t("Switch to English", "切换到简体中文")}
            >
              {locale === "en" ? "中文" : "English"}
            </button>
            <a href="#catalog">{t("组件目录", "Components")}</a>
            <a href={source} aria-label={t("GitHub 仓库", "GitHub repository")}>
              <Code2 size={19} />
            </a>
            <button
              aria-label={
                dark
                  ? t("切换到浅色", "Switch to light mode")
                  : t("切换到深色", "Switch to dark mode")
              }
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
              <i /> {t("React 组件库", "React component library")}{" "}
              <span>/</span> v0.2.18
            </div>
            <h1>
              Dolingo <em>UI.</em>
            </h1>
            <p>
              {t(
                "54 个开源 React 组件。切换状态、试用交互，把需要的组件装进你的项目。",
                "Explore 54 open-source React components. Try the interactions and install just what you need.",
              )}{" "}
            </p>
            <div className="hero-links">
              <a className={buttonVariants()} href="#catalog">
                {t("浏览组件", "Browse components")}{" "}
                <ArrowDown data-icon="inline-end" aria-hidden="true" />
              </a>
              <a
                className={buttonVariants({ variant: "ghost" })}
                href={
                  source +
                  (locale === "en"
                    ? "/blob/main/README.md#install"
                    : "/blob/main/README.zh-CN.md#%E5%AE%89%E8%A3%85")
                }
              >
                {t("安装指南", "Installation guide")}{" "}
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="panel-stage">
            <ThemePanel />
          </div>
        </section>
        <section id="catalog">
          <div className="catalog-head">
            <h2>{t("组件目录", "Components")}</h2>
            <span>
              {t("54 个组件 · 7 个分类", "54 components \u00b7 7 categories")}
            </span>
          </div>
          <div
            className="categories"
            aria-label={t("组件分类", "Component categories")}
          >
            {groups.map((g, i) => (
              <button
                key={g.label[1]}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {t(g.label[0], g.label[1])}
                <small>{g.count}</small>
              </button>
            ))}
          </div>
          <Suspense
            fallback={
              <p role="status">
                {t("正在加载组件…", "Loading components\u2026")}
              </p>
            }
          >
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
function Preview() {
  const [locale, setLocale] = useState<DolingoLocale>(() => {
    try {
      const saved = localStorage.getItem("dolingo-locale");
      if (saved === "en" || saved === "zh-CN") return saved;
    } catch {}
    return navigator.language.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  });
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === "en"
        ? "Dolingo UI · Component gallery"
        : "Dolingo UI · 组件预览";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        locale === "en"
          ? "Explore 54 interactive React components and copy their install commands."
          : "浏览 54 个 React 组件，试用交互并复制安装命令。",
      );
    try {
      localStorage.setItem("dolingo-locale", locale);
    } catch {}
  }, [locale]);
  return (
    <DolingoLocaleProvider value={locale}>
      <App
        changeLanguage={() => {
          toast.dismiss();
          setLocale(locale === "en" ? "zh-CN" : "en");
        }}
      />
    </DolingoLocaleProvider>
  );
}
createRoot(document.getElementById("root")!).render(<Preview />);
