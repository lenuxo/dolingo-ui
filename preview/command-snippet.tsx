import { useEffect, useRef, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useText } from "@/hooks/use-dolingo-locale";

export function CommandSnippet({ command, label }: { command: string; label: string }) {
  const t = useText();
  const [status, setStatus] = useState<"copied" | "error" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus(null), 2400);
  }

  const copyLabel = t(`复制${label}`, `Copy ${label}`);
  return (
    <div className="min-w-0">
      <div className="command-snippet">
        <Terminal className="size-[17px] shrink-0 text-muted-foreground" aria-hidden="true" />
        <code tabIndex={0} aria-label={label}>{command}</code>
        <Button type="button" size="icon-xs" variant="ghost" className="size-9 shrink-0 rounded-lg" onClick={copy} aria-label={copyLabel} title={status === "copied" ? t("已复制", "Copied") : copyLabel}>
          {status === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </Button>
      </div>
      <span role="status" className={status === "error" ? "mt-2 block text-sm text-destructive" : "sr-only"}>
        {status === "copied" ? t("命令已复制", "Command copied") : status === "error" ? t("请选中命令并手动复制。", "Select the command to copy it manually.") : ""}
      </span>
    </div>
  );
}
