/// <reference types="vite/client" />
import type { BrandLogoVariant } from "@/components/ui/brand-logo";

const sources = import.meta.glob<string>("../brand/dolingo-{web,app,mono}.svg", { query: "?raw", import: "default", eager: true });

type Copy = readonly [string, string];
export type Asset = { id: string; variant: BrandLogoVariant; name: Copy; use: Copy; svg: string };
function asset(variant: BrandLogoVariant, name: Copy, use: Copy): Asset {
  const id = "dolingo-" + variant;
  return { id, variant, name, use, svg: sources["../brand/" + id + ".svg"] };
}

export const logos = [
  asset("web", ["网站标识", "Web logo"], ["用于导航栏、网站图标和文档。", "For navigation, favicons and documentation."]),
  asset("app", ["应用图标", "App icon"], ["用于主屏幕和应用列表。", "For home screens and app launchers."]),
  asset("mono", ["单色标识", "Mono logo"], ["仅限浅底深色，让背景透出眼白和笑容。", "Use dark ink on a light background to keep the eyes and smile visible."]),
];
function save(blob: Blob, filename: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

function svgUrl(svg: string) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

export function downloadSVG(svg: string, name: string) {
  save(new Blob([svg], { type: "image/svg+xml" }), name + ".svg");
}

export async function downloadPNG(svg: string, name: string, width: number) {
  const image = new Image();
  image.src = svgUrl(svg);
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round(width * image.naturalHeight / image.naturalWidth);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");
  context.drawImage(image, 0, 0, width, canvas.height);
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("PNG unavailable");
  save(blob, name + "-" + width + ".png");
}
