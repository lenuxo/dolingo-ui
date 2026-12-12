import { LinkButton } from "./link-button";
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DolingoLocaleProvider, useText, type DolingoLocale } from "@/hooks/use-dolingo-locale";
import { toast } from "sonner";
import { findComponent } from "./catalog-data";
import { catalogHref, homeHref, useRoute } from "./routes";
import { catalogLabel, siteDescription } from "./site-data";
import { SiteFooter, SiteHeader } from "./site-shell";
import { getThemeOverrides, readThemePreset, themeStorageKey, ThemeOverridesContext } from "./site-theme";
import type { ThemePickerProps } from "./theme-picker";
import "./style.css";

const Brand = lazy(() => import("./brand"));
const Home = lazy(() => import("./home"));
const CatalogWorkspace = lazy(() => import("./catalog"));
const Guide = lazy(() => import("./guide"));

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
    if (revisiting) {
      const main = document.getElementById("main-content");
      const title = main?.querySelector<HTMLElement>(".workspace-content h1");
      (title ?? main)?.focus({ preventScroll: true });
    }
  }, [page, section]);

  return null;
}

function MissingPage() {
  const t = useText();
  return (
    <div className="site-bound docs-page">
      <div className="docs-intro"><h1>{t("找不到页面", "Page not found")}</h1><p>{t("可以从组件与主题或首页继续。", "Continue from Components & Theme or the home page.")}</p></div>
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

function Website({ themePicker, changeLanguage }: { themePicker: ThemePickerProps; changeLanguage: () => void }) {
  const t = useText();
  const route = useRoute();
  const item = route.page === "component" ? findComponent(route.id) : undefined;
  const page = route.page === "component" && !item ? "missing" : route.page;
  const section = "section" in route ? route.section : undefined;
  const title = item ? t(item.chinese, item.title) : {
    home: t("开源 React 组件库", "Open-source React components"), catalog: t(...catalogLabel), tokens: t("设计 Token", "Design tokens"),
    brand: t("品牌设计", "Brand"), guide: t("接入指南", "Installation guide"), missing: t("找不到页面", "Page not found"), component: "",
  }[page];
  const description = t(...siteDescription);

  useEffect(() => {
    document.title = page === "home" ? `Dolingo UI · ${title}` : `${title} · Dolingo UI`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, page, description]);

  let content;
  if (route.page === "home") content = <Home />;
  else if (route.page === "catalog" || route.page === "tokens" || item) {
    content = <CatalogWorkspace item={item} showTokens={route.page === "tokens"} section={section} />;
  }
  else if (route.page === "brand") content = <Brand />;
  else if (route.page === "guide") content = <Guide section={section} />;
  else content = <MissingPage />;

  return (
    <TooltipProvider>
      <a href="#main-content" className="site-skip" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main-content");
        main?.focus();
        main?.scrollIntoView();
      }}>{t("跳到主要内容", "Skip to content")}</a>
      <SiteHeader page={page} themePicker={themePicker} changeLanguage={changeLanguage} />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<LoadingPage />}>
          {content}
          <RoutePosition page={item?.id ?? page} section={section} />
        </Suspense>
      </main>
      <SiteFooter dark={themePicker.dark} />
      <Toaster theme={themePicker.dark ? "dark" : "light"} />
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
  const [preset, setPreset] = useState(() => readThemePreset(storedPreference(themeStorageKey)));
  const overrides = useMemo(() => ({
    light: getThemeOverrides(preset, "light"),
    dark: getThemeOverrides(preset, "dark"),
  }), [preset]);

  useEffect(() => {
    savePreference(themeStorageKey, preset.id);
  }, [preset]);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    savePreference("dolingo-locale", locale);
  }, [locale]);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    savePreference("dolingo-theme", dark ? "dark" : "light");
  }, [dark]);
  useLayoutEffect(() => {
    document.documentElement.dataset.preset = preset.id;
    const style = document.documentElement.style;
    const declarations = Object.entries(overrides[dark ? "dark" : "light"]);
    for (const [name, value] of declarations) style.setProperty(`--${name}`, value);
    return () => {
      for (const [name] of declarations) style.removeProperty(`--${name}`);
    };
  }, [dark, overrides, preset]);

  return (
    <DolingoLocaleProvider value={locale}>
      <ThemeOverridesContext.Provider value={overrides}>
        <Website themePicker={{ dark, preset, onPresetChange: setPreset, onModeChange: setDark }}
          changeLanguage={() => {
            toast.dismiss();
            setLocale(locale === "en" ? "zh-CN" : "en");
          }} />
      </ThemeOverridesContext.Provider>
    </DolingoLocaleProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
