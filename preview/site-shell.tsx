/// <reference types="vite/client" />

import { useContext } from "react";
import { LinkButton } from "./link-button";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { author, catalogLabel, repository, version } from "./site-data";
import { catalogHref, guideHref, homeHref } from "./routes";
import { ThemeOverridesContext } from "./site-theme";
import { ThemePicker, type ThemePickerProps } from "./theme-picker";
import markTemplate from "./assets/dolingo-tail.template.svg?raw";

function GitHubMark() {
  // GitHub mark from github.com/primer/octicons (MIT).
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" className="size-[18px] shrink-0">
      <path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
    </svg>
  );
}

function BrandWordmark({ dark }: { dark: boolean }) {
  const colors = useContext(ThemeOverridesContext)[dark ? "dark" : "light"];
  const themedMark = colors["eager-green"] && markTemplate
    .replace("{{tile}}", colors["eager-green"])
    .replace("{{tail}}", colors["dolingo-action-green-foreground"]);
  const src = themedMark ? `data:image/svg+xml,${encodeURIComponent(themedMark)}` : "./brand/dolingo-tail.svg";
  return (
    <>
      <img src={src} className="site-mark" alt="" width={96} height={96} />
      <span>Dolingo UI</span>
    </>
  );
}

function BrandLink({ dark }: { dark: boolean }) {
  return (
    <a href={homeHref} className="site-brand">
      <BrandWordmark dark={dark} />
    </a>
  );
}

type HeaderProps = { page: string; themePicker: ThemePickerProps; changeLanguage: () => void };

export function SiteHeader({ page, themePicker, changeLanguage }: HeaderProps) {
  const t = useText();
  const locale = useDolingoLocale();
  const { dark } = themePicker;
  const links = [
    ["home", homeHref, t("首页", "Home")],
    ["catalog", catalogHref, t(...catalogLabel)],
    ["guide", guideHref(), t("接入指南", "Guide")],
  ];

  return (
    <header className="site-header">
      <div className="site-bound site-header-inner">
        <BrandLink dark={dark} />
        <NavigationMenu className="site-navigation" aria-label={t("网站导航", "Main navigation")}>
          <NavigationMenuList>
            {links.map(([key, href, label]) => {
              const active = page === key || (key === "catalog" && (page === "component" || page === "tokens"));
              return (
                <NavigationMenuItem key={key}>
                  <NavigationMenuLink active={active} aria-current={active ? "page" : undefined} href={href} className="site-nav-link">
                    {label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="site-header-tools">
          <Button variant="ghost" size="xs" className="site-tool px-2.5" onClick={changeLanguage} lang={locale === "en" ? "zh-CN" : "en"} aria-label={t("Switch to English", "切换到简体中文")}>
            {locale === "en" ? "中文" : "EN"}
          </Button>
          <ThemePicker {...themePicker} />
          <LinkButton variant="ghost" size="xs" className="site-tool site-github gap-2 px-2.5" href={repository} aria-label={t("GitHub 仓库", "GitHub repository")}>
            <GitHubMark /> <span>GitHub</span>
          </LinkButton>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ dark }: { dark: boolean }) {
  const t = useText();
  return (
    <footer className="site-footer">
      <div className="site-bound flex flex-wrap items-center justify-between gap-x-8 gap-y-5 py-7">
        <div className="flex flex-wrap items-center gap-3.5">
          <BrandLink dark={dark} />
          <span className="text-sm text-muted-foreground">{t("作者", "By")} <a className="site-text-link" href={author}>Duan</a></span>
        </div>
        <nav aria-label={t("仓库信息", "Repository links")} className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
          <a className="site-text-link inline-flex items-center gap-2" href={repository}><GitHubMark /> GitHub</a>
          <a className="site-text-link" href={`${repository}/blob/main/LICENSE`}>MIT</a>
          <a className="site-text-link" href={`${repository}/releases/tag/${version}`}>{version}</a>
        </nav>
      </div>
    </footer>
  );
}
