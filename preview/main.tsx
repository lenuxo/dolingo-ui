import { LinkButton } from "./link-button";
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DolingoLocaleProvider, useText, type DolingoLocale } from "@/hooks/use-dolingo-locale";
import { toast } from "sonner";
import theme from "../public/r/theme.json";
import { components, findComponent } from "./catalog-data";
import { catalogHref, homeHref, useRoute } from "./routes";
import { SiteFooter, SiteHeader } from "./site-shell";
import "./style.css";

const Home = lazy(() => import("./home"));
const Catalog = lazy(async () => ({ default: (await import("./catalog")).Catalog }));
const ComponentPage = lazy(async () => ({ default: (await import("./catalog")).ComponentPage }));
const Guide = lazy(() => import("./guide"));

const themeStyles = document.createElement("style");
themeStyles.textContent = ["light", "dark"].map((mode) => {
  const values = theme.cssVars[mode as "light" | "dark"];
  const declarations = Object.entries(values).map(([name, value]) => `--${name}:${value}`).join(";");
  return `${mode === "light" ? ":root" : ".dark"}{${declarations}}`;
}).join("\n");
document.head.append(themeStyles);

function storedPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Browser storage is optional. */ }
}

function RoutePosition({ page, section }: { page: string; section?: string }) {
  const lastPage = useRef<string | null>(null);

  useEffect(() => {
    const revisiting = lastPage.current !== null;
    lastPage.current = page;

    if (section) {
      let frame: number;
      const started = performance.now();
      const focusSection = () => {
        const target = document.getElementById(section);
        if (target) {
          target.scrollIntoView({ block: "start" });
          const heading = target.querySelector<HTMLElement>("h2, h3, h4") ?? target;
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        } else if (performance.now() - started < 1600) {
          frame = requestAnimationFrame(focusSection);
        }
      };
      frame = requestAnimationFrame(focusSection);
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
    if (revisiting) document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [page, section]);

  return null;
}

function MissingPage() {
  const t = useText();
  return (
    <div className="site-bound docs-page">
      <div className="docs-intro"><h1>{t("找不到页面", "Page not found")}</h1><p>{t("从组件清单或首页继续。", "Continue from the component catalog or home page.")}</p></div>
      <div className="flex flex-wrap gap-3">
        <LinkButton href={catalogHref}>{t("浏览组件", "Browse components")}</LinkButton>
        <LinkButton variant="outline" href={homeHref}>{t("回到首页", "Back to home")}</LinkButton>
      </div>
    </div>
  );
}

function LoadingPage() {
  const t = useText();
  return <div className="site-bound docs-page grid gap-5" role="status" aria-label={t("正在加载页面", "Loading page")}><Skeleton className="h-12 w-1/3" /><Skeleton className="h-5 w-3/5" /><Skeleton className="mt-5 h-40 w-full" /></div>;
}

function Website({ dark, changeTheme, changeLanguage }: { dark: boolean; changeTheme: () => void; changeLanguage: () => void }) {
  const t = useText();
  const route = useRoute();
  const item = route.page === "component" ? findComponent(route.id) : undefined;
  const page = route.page === "component" && !item ? "missing" : route.page;
  const section = "section" in route ? route.section : undefined;
  const title = item ? t(item.chinese, item.title) : {
    home: t("开源 React 组件库", "Open-source React components"), catalog: t("组件清单", "Components"),
    guide: t("接入指南", "Installation guide"), missing: t("找不到页面", "Page not found"), component: "",
  }[page];
  const description = t(`探索 ${components.length} 个 Dolingo UI 组件、交互示例和接入指南。`, `Explore ${components.length} Dolingo UI components, working examples, and the installation guide.`);

  useEffect(() => {
    document.title = page === "home" ? `Dolingo UI · ${title}` : `${title} · Dolingo UI`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, page, description]);

  let content;
  if (route.page === "home") content = <Home />;
  else if (route.page === "catalog") content = <Catalog section={section} />;
  else if (route.page === "guide") content = <Guide section={section} />;
  else if (item) content = <ComponentPage item={item} />;
  else content = <MissingPage />;

  return (
    <TooltipProvider>
      <a href="#main-content" className="site-skip" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main-content");
        main?.focus();
        main?.scrollIntoView();
      }}>{t("跳到主要内容", "Skip to content")}</a>
      <SiteHeader page={page} dark={dark} changeTheme={changeTheme} changeLanguage={changeLanguage} />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<LoadingPage />}>
          {content}
          <RoutePosition page={item?.id ?? page} section={section} />
        </Suspense>
      </main>
      <SiteFooter />
      <Toaster theme={dark ? "dark" : "light"} />
    </TooltipProvider>
  );
}

function App() {
  const [locale, setLocale] = useState<DolingoLocale>(() => {
    const saved = storedPreference("dolingo-locale");
    return saved === "en" || saved === "zh-CN" ? saved : navigator.language.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
  });
  const [dark, setDark] = useState(() => {
    const saved = storedPreference("dolingo-theme");
    return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    savePreference("dolingo-locale", locale);
  }, [locale]);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    savePreference("dolingo-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <DolingoLocaleProvider value={locale}>
      <Website dark={dark} changeTheme={() => setDark(!dark)} changeLanguage={() => {
        toast.dismiss();
        setLocale(locale === "en" ? "zh-CN" : "en");
      }} />
    </DolingoLocaleProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
