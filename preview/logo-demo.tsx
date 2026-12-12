import { useState } from "react";
import { BrandLogo, type BrandLogoVariant } from "@/components/ui/brand-logo";
import { CodeBlock } from "@/components/ui/code-block";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useText } from "@/hooks/use-dolingo-locale";
import { logos } from "./brand-assets";

export function LogoCode({ variant, size }: { variant: BrandLogoVariant; size: number }) {
  const code = `import { BrandLogo } from "@/components/ui/brand-logo"

<BrandLogo variant="${variant}" size={${size}} aria-label="Dolingo UI" />`;
  return <CodeBlock title="BrandLogo.tsx" code={code} language="tsx" copy wrap />;
}

export default function LogoDemo() {
  const t = useText();
  const [size, setSize] = useState(96);
  const [variant, setVariant] = useState<BrandLogoVariant>("web");
  const current = logos.find(logo => logo.variant === variant)!;
  return (
    <div className="grid w-full min-w-0 gap-4 text-sm">
      <Tabs value={variant} onValueChange={value => setVariant(value as BrandLogoVariant)}>
        <TabsList className="flex-wrap self-center" aria-label={t("标识样式", "Logo variant")}>
          {logos.map(logo => <TabsTrigger key={logo.variant} value={logo.variant} className="px-2 normal-case">{t(...logo.name)}</TabsTrigger>)}
        </TabsList>
      </Tabs>
      <div className={`grid min-h-52 place-items-center rounded-xl border p-3 ${variant === "mono" ? "bg-white" : "bg-muted"}`}>
        <BrandLogo variant={variant} size={size} aria-label="Dolingo UI" />
      </div>
      <p className="text-muted-foreground">{t(...current.use)}</p>
      <div className="flex items-center gap-4">
        <Slider aria-label={t("尺寸", "Size")} value={size} onValueChange={setSize} min={16} max={180} step={4} />
        <span className="whitespace-nowrap tabular-nums">{size} px</span>
      </div>
      <LogoCode variant={variant} size={size} />
    </div>
  );
}
