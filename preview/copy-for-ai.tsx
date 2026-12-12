import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useDolingoLocale, useText } from "@/hooks/use-dolingo-locale";
import { reference } from "./docs-data";
import { aiDocument, type AIRequest } from "./ai-docs";

export function CopyForAI(request: AIRequest) {
  const locale = useDolingoLocale();
  return <CopyAction key={locale} {...request} />;
}

function CopyAction(request: AIRequest) {
  const t = useText();
  const locale = useDolingoLocale();
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    const text = aiDocument(request, locale, reference);
    try {
      await navigator.clipboard.writeText(text);
      window.clearTimeout(timeout.current);
      setCopied(true);
      timeout.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
      setFallback(text);
    }
  }

  const home = request.scope === "home";
  const label = request.scope === "catalog" ? t("复制全部文档给 AI", "Copy all docs for AI")
    : home ? t("复制 AI 接入指令", "Copy setup prompt") : t("复制文档给 AI", "Copy docs for AI");
  return (
    <>
      <Button type="button" variant={home ? "default" : "outline"} size={home ? "lg" : "sm"}
        className={home ? "w-full normal-case tracking-normal" : "normal-case tracking-normal"}
        onClick={copy} aria-label={label}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span aria-live="polite">{copied ? t("已复制，粘贴给 AI 即可", "Copied! Paste into your AI coder") : label}</span>
      </Button>
      <Dialog open={!!fallback} onOpenChange={open => { if (!open) setFallback(""); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("手动复制给 AI", "Copy for AI manually")}</DialogTitle>
            <DialogDescription>{t("浏览器未允许写入剪贴板。请复制下方内容，粘贴到 AI 编程助手。", "Clipboard access is unavailable. Copy the text below and paste it into your coding assistant.")}</DialogDescription>
          </DialogHeader>
          <Textarea readOnly value={fallback} aria-label={label} onFocus={event => event.currentTarget.select()}
            className="h-[45dvh] max-h-[45dvh] font-mono text-sm" />
        </DialogContent>
      </Dialog>
    </>
  );
}
