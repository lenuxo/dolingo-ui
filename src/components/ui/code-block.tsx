"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon, CopyIcon, DownloadIcon, WrapTextIcon } from "lucide-react"
import { Highlight, Prism, type PrismTheme } from "prism-react-renderer"

import { Button } from "@/components/ui/button"
import { useText } from "@/hooks/use-dolingo-locale"

const syntaxTheme: PrismTheme = {
  plain: {},
  styles: [
    { types: ["comment", "prolog", "doctype"], style: { color: "var(--muted-foreground)", fontStyle: "italic" } },
    { types: ["keyword", "operator", "atrule", "tag"], style: { color: "var(--dolingo-code-keyword)" } },
    { types: ["function", "class-name", "property", "selector"], style: { color: "var(--dolingo-link-blue)" } },
    { types: ["string", "template-string", "attr-value"], style: { color: "var(--accent-foreground)" } },
    { types: ["number", "boolean", "constant", "symbol"], style: { color: "var(--dolingo-code-number)" } },
  ],
}

const ansiPattern = /\x1b\[[0-?]*[ -/]*[@-~]/g
const ansiColors: Record<number, string> = {
  30: "text-muted-foreground",
  31: "text-destructive",
  32: "text-accent-foreground",
  33: "text-[color:var(--dolingo-code-number)]",
  34: "text-[color:var(--dolingo-link-blue)]",
  35: "text-[color:var(--dolingo-code-keyword)]",
  36: "text-[color:var(--dolingo-link-blue)]",
  37: "text-foreground",
}

function ansiLines(code: string): React.ReactNode[][] {
  let color = ""
  let bold = false

  return code.split(/\r\n?|\n/).map((line) => {
    let start = 0
    const segments: React.ReactNode[] = []

    for (const match of line.matchAll(ansiPattern)) {
      if (match.index > start) {
        segments.push(<span key={start} className={cn(color, bold && "font-bold")}>{line.slice(start, match.index)}</span>)
      }
      start = match.index + match[0].length
      if (!match[0].endsWith("m")) continue

      const values = match[0].slice(2, -1).split(";").map(Number)
      for (let i = 0; i < values.length; i++) {
        const value = values[i]
        if (value === 0 || value === 39) color = ""
        if (value === 0 || value === 22) bold = false
        if (value === 1) bold = true
        if (value in ansiColors) color = ansiColors[value]
        if (value - 60 in ansiColors) color = ansiColors[value - 60]
        if (value === 38 || value === 48) i += values[i + 1] === 2 ? 4 : 2
      }
    }

    segments.push(<span key={start} className={cn(color, bold && "font-bold")}>{line.slice(start)}</span>)
    return segments
  })
}

type CodeLineState = "added" | "removed" | "highlighted"

type CodeBlockProps = Omit<React.ComponentProps<"figure">, "children" | "title"> & {
  code: string
  title?: string
  headerIcon?: React.ReactNode
  language?: string
  size?: "default" | "sm"
  variant?: "default" | "destructive"
  showLineNumbers?: boolean
  startLine?: number
  lineStates?: Readonly<Record<number, CodeLineState>>
  wrap?: boolean
  defaultWrap?: boolean
  onWrapChange?: (wrap: boolean) => void
  wrapToggle?: boolean
  copy?: boolean
  downloadName?: string
  maxHeight?: number
  collapsedHeight?: number
  ansi?: boolean
}

function CodeBlock({
  code,
  title,
  headerIcon,
  language = "text",
  size = "default",
  variant = "default",
  showLineNumbers = false,
  startLine = 1,
  lineStates,
  wrap,
  defaultWrap = false,
  onWrapChange,
  wrapToggle = false,
  copy = false,
  downloadName,
  maxHeight,
  collapsedHeight,
  ansi = false,
  className,
  ...props
}: CodeBlockProps) {
  const t = useText()
  const contentId = React.useId()
  const viewport = React.useRef<HTMLPreElement>(null)
  const codeElement = React.useRef<HTMLElement>(null)
  const [internalWrap, setInternalWrap] = React.useState(defaultWrap)
  const [expanded, setExpanded] = React.useState(false)
  const [canExpand, setCanExpand] = React.useState(false)
  const [scrollable, setScrollable] = React.useState(false)
  const [copyResult, setCopyResult] = React.useState<"copied" | "error" | null>(null)
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const isWrapped = wrap ?? internalWrap
  const shouldCollapse = collapsedHeight != null && !expanded
  const showHeader = title || headerIcon || copy || downloadName || wrapToggle
  const plainCode = ansi ? code.replace(ansiPattern, "") : code
  const lang = language.toLowerCase()
  const grammar = Object.hasOwn(Prism.languages, lang) && typeof Prism.languages[lang] === "object" ? lang : "text"

  React.useEffect(() => () => clearTimeout(copyTimer.current), [])

  React.useEffect(() => {
    const pre = viewport.current
    const content = codeElement.current
    if (!pre || !content) return

    function measure() {
      if (!pre || !content) return
      const availableHeight = collapsedHeight ?? Infinity
      const requiredHeight = pre.scrollHeight
      const horizontal = pre.scrollWidth > pre.clientWidth + 1
      setCanExpand(requiredHeight > availableHeight + 1)
      setScrollable(horizontal || (!shouldCollapse && requiredHeight > pre.clientHeight + 1))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(pre)
    observer.observe(content)
    return () => observer.disconnect()
  }, [collapsedHeight, shouldCollapse, isWrapped, code, showLineNumbers])

  function toggleWrap() {
    if (wrap === undefined) setInternalWrap(!isWrapped)
    onWrapChange?.(!isWrapped)
  }

  async function copyCode() {
    clearTimeout(copyTimer.current)
    try {
      await navigator.clipboard.writeText(plainCode)
      setCopyResult("copied")
    } catch {
      setCopyResult("error")
    }
    copyTimer.current = setTimeout(() => setCopyResult(null), 2200)
  }

  function downloadCode() {
    const url = URL.createObjectURL(new Blob([plainCode], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = downloadName ?? "code.txt"
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  function renderLines(lines: React.ReactNode[][]) {
    const endLine = startLine + lines.length - 1
    const numberWidth = `${Math.max(String(startLine).length, String(endLine).length)}ch`
    const hasDiff = Object.values(lineStates ?? {}).some((state) => state === "added" || state === "removed")

    return (
      <code ref={codeElement} data-slot="code-block-code" className={cn("block min-w-full whitespace-normal", !isWrapped && "w-max")}>
        {lines.map((tokens, i) => {
          const state = lineStates?.[i + 1]
          return (
            <React.Fragment key={i}>
              <span
                data-slot="code-block-line"
                data-state={state}
                className="flex min-h-[1lh] gap-3 px-(--code-padding) data-[state=added]:bg-accent/65 data-[state=highlighted]:bg-muted data-[state=removed]:bg-destructive/10"
              >
                {showLineNumbers && <span aria-hidden="true" className="shrink-0 text-end text-muted-foreground tabular-nums select-none" style={{ width: numberWidth }}>{startLine + i}</span>}
                {hasDiff && <span aria-hidden="true" className="w-[1ch] shrink-0 font-semibold text-accent-foreground select-none data-[state=removed]:text-destructive" data-state={state}>{state === "added" ? "+" : state === "removed" ? "−" : ""}</span>}
                <span data-slot="code-block-line-content" className={cn("min-w-0", isWrapped ? "whitespace-pre-wrap wrap-anywhere" : "whitespace-pre")}>
                  {tokens}
                </span>
              </span>
              {i < lines.length - 1 ? "\n" : null}
            </React.Fragment>
          )
        })}
      </code>
    )
  }

  const copyLabel = copyResult === "copied" ? t("已复制", "Copied") : t("复制代码", "Copy code")
  const wrapLabel = t("自动换行", "Wrap lines")
  const downloadLabel = t("下载代码", "Download code")
  const actionClass = "size-7 rounded-lg p-0 aria-pressed:bg-muted [&_svg]:size-3.5"

  return (
    <figure
      data-slot="code-block"
      data-size={size}
      data-variant={variant}
      className={cn(
        "relative min-w-0 overflow-hidden rounded-[14px] border border-border text-foreground [--code-padding:--spacing(4)] data-[size=sm]:rounded-[10px] data-[size=sm]:[--code-padding:--spacing(3)] data-[variant=destructive]:border-destructive/35",
        className
      )}
      {...props}
    >
      {showHeader && (
        <figcaption data-slot="code-block-header" className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-(--code-padding) pt-(--code-padding) pb-2 text-sm font-medium">
          {(title || headerIcon) && (
            <span className="flex min-w-0 items-center gap-2">
              {headerIcon && <span aria-hidden="true" className="shrink-0 text-muted-foreground [&>svg]:size-4">{headerIcon}</span>}
              {title && <span data-slot="code-block-title" className="wrap-anywhere in-data-[variant=destructive]:text-destructive">{title}</span>}
            </span>
          )}
          {(wrapToggle || downloadName || copy) && (
            <span data-slot="code-block-actions" className="ms-auto flex shrink-0 gap-0.5 text-muted-foreground">
              {wrapToggle && <Button variant="ghost" size="icon-xs" type="button" className={actionClass} aria-label={wrapLabel} title={isWrapped ? t("取消自动换行", "Unwrap lines") : wrapLabel} aria-pressed={isWrapped} onClick={toggleWrap}><WrapTextIcon aria-hidden="true" /></Button>}
              {downloadName && <Button variant="ghost" size="icon-xs" type="button" className={actionClass} aria-label={downloadLabel} title={downloadLabel} disabled={!plainCode} onClick={downloadCode}><DownloadIcon aria-hidden="true" /></Button>}
              {copy && <Button variant="ghost" size="icon-xs" type="button" className={actionClass} aria-label={copyLabel} title={copyLabel} disabled={!plainCode} onClick={copyCode}>{copyResult === "copied" ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}</Button>}
            </span>
          )}
        </figcaption>
      )}
      {copy && (
        <span role="status" className={copyResult === "error" ? "block px-(--code-padding) pb-2 text-xs text-destructive" : "sr-only"}>
          {copyResult === "copied" ? copyLabel : copyResult === "error" ? t("复制失败，请手动选择代码。", "Copy failed. Select the code to copy it manually.") : ""}
        </span>
      )}
      <pre
        ref={viewport}
        id={contentId}
        data-slot="code-block-content"
        data-wrap={isWrapped || undefined}
        data-numbered={showLineNumbers || undefined}
        aria-label={title ?? t("代码", "Code")}
        tabIndex={scrollable ? 0 : undefined}
        className={cn(
          "min-h-10 min-w-0 overflow-auto py-(--code-padding) text-left font-mono text-sm leading-[1.625] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring in-data-[size=sm]:text-xs",
          showHeader && "pt-0",
          shouldCollapse && "overflow-y-hidden",
          variant === "destructive" && "text-destructive"
        )}
        style={{ maxHeight: shouldCollapse ? collapsedHeight : maxHeight }}
        dir="ltr"
      >
        {ansi ? renderLines(ansiLines(code)) : (
          <Highlight code={code} language={grammar} theme={syntaxTheme}>
            {({ tokens, getTokenProps }) => renderLines(tokens.map((line) => line.map((token, i) => {
              const { children, ...tokenProps } = getTokenProps({ token })
              return <span key={i} {...tokenProps}>{token.empty ? null : children}</span>
            })))}
          </Highlight>
        )}
      </pre>
      {canExpand && (
        <div className="flex justify-center border-t border-border px-(--code-padding) py-1.5">
          <Button
            variant="ghost"
            size="xs"
            type="button"
            className="h-8 gap-1.5 rounded-lg px-2 text-xs font-semibold normal-case tracking-normal"
            aria-controls={contentId}
            aria-expanded={expanded}
            onClick={() => {
              if (expanded && viewport.current) viewport.current.scrollTop = 0
              setExpanded(!expanded)
            }}
          >
            {expanded ? t("收起", "Show less") : t("展开更多", "Show more")}
            <ChevronDownIcon className={cn("size-3.5", expanded && "rotate-180")} aria-hidden="true" />
          </Button>
        </div>
      )}
    </figure>
  )
}

export { CodeBlock, type CodeBlockProps, type CodeLineState }
