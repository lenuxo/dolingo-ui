import { useSyncExternalStore } from "react";

const subscribe = (listener: () => void) => {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
};
const getLocation = () => window.location.hash;

export const homeHref = "#/";
export const brandHref = "#/brand";
export const catalogHref = "#/components";
export const tokensHref = `${catalogHref}/tokens`;
export const guideHref = (section?: string) => section ? `#/guide?section=${section}` : "#/guide";
export const componentHref = (id: string, section?: string) => `${catalogHref}/${id}${section ? `?section=${section}` : ""}`;
export const categoryHref = (id: string) => `${catalogHref}?section=category-${id}`;

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getLocation);
  if (hash === "#catalog") return { page: "catalog" } as const;
  if (hash === "#install") return { page: "guide" } as const;
  if (hash.startsWith("#demo-")) return { page: "component", id: hash.slice(6) } as const;

  const [path, query] = hash.slice(1).split("?");
  const section = new URLSearchParams(query).get("section") ?? undefined;
  if (!path || path === "/") return { page: "home" } as const;
  if (path === "/components") return { page: "catalog", section } as const;
  if (path === "/components/tokens" || path === "/tokens") return { page: "tokens" } as const;
  if (path === "/brand") return { page: "brand", section } as const;
  if (path === "/guide") return { page: "guide", section } as const;
  const match = /^\/components\/([a-z0-9-]+)$/.exec(path);
  if (match) return { page: "component", id: match[1], section } as const;
  return { page: "missing" } as const;
}
