"use client"

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { useText } from "@/hooks/use-dolingo-locale"

type QuestionnaireOption = {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

type QuestionnaireQuestion = {
  id: string
  title: string
  description?: string
  options: readonly QuestionnaireOption[]
  multiple?: boolean
  optional?: boolean
  other?: {
    label: string
    placeholder?: string
    maxLength?: number
  }
}

type QuestionnaireAnswer = { questionId: string } & (
  | { type: "single"; value: string }
  | { type: "multiple"; value: readonly string[] }
  | { type: "text"; value: string }
  | { type: "skipped" }
)

type ShortcutKeys = "letters" | "numbers" | "none"

type QuestionnaireProps = {
  questions: readonly QuestionnaireQuestion[]
  onComplete?: (answers: readonly QuestionnaireAnswer[]) => void
  variant?: "standalone" | "card"
  shortcutKeys?: ShortcutKeys
  showProgress?: boolean
  disabled?: boolean
  className?: string
}

function validateAnswer(question: QuestionnaireQuestion, answer?: QuestionnaireAnswer): QuestionnaireAnswer | undefined {
  if (!answer) return undefined

  switch (answer.type) {
    case "text": {
      const value = answer.value.trim()
      return question.other && value ? { ...answer, value } : undefined
    }
    case "single":
      return !question.multiple && question.options.some((option) => option.value === answer.value && !option.disabled)
        ? answer
        : undefined
    case "multiple": {
      const value = question.options
        .filter((option) => !option.disabled && answer.value.includes(option.value))
        .map((option) => option.value)
      return question.multiple && value.length > 0 ? { ...answer, value } : undefined
    }
    case "skipped":
      return question.optional ? answer : undefined
  }
}

function getShortcut(index: number, keys: ShortcutKeys) {
  if (keys === "letters" && index < 26) return String.fromCharCode(65 + index)
  if (keys === "numbers" && index < 9) return String(index + 1)
  return undefined
}

function QuestionnaireChoices({
  question,
  answer,
  id,
  shortcutKeys,
  disabled,
  onChange,
}: {
  question: QuestionnaireQuestion
  answer?: QuestionnaireAnswer
  id: string
  shortcutKeys: ShortcutKeys
  disabled: boolean
  onChange: (answer: QuestionnaireAnswer) => void
}) {
  const selected = answer?.type === "multiple" ? answer.value : answer?.type === "single" ? [answer.value] : []

  function choose(value: string) {
    if (question.multiple) {
      onChange({
        questionId: question.id,
        type: "multiple",
        value: selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value],
      })
    } else {
      onChange({ questionId: question.id, type: "single", value })
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled || event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
    const index = question.options.findIndex((_, index) => getShortcut(index, shortcutKeys) === event.key.toUpperCase())
    const option = question.options[index]
    if (!option || option.disabled) return

    event.preventDefault()
    event.currentTarget.querySelectorAll<HTMLInputElement>("input")[index]?.focus()
    choose(option.value)
  }

  return (
    <div data-slot="questionnaire-choices" className="grid gap-3" onKeyDown={handleKeyDown}>
      {question.options.map((option, index) => {
        const checked = selected.includes(option.value)
        const unavailable = disabled || option.disabled
        const shortcut = getShortcut(index, shortcutKeys)
        const optionId = id + "-option-" + index

        return (
          <label
            key={option.value}
            data-slot="questionnaire-choice"
            data-selected={checked || undefined}
            data-disabled={unavailable ? "" : undefined}
            className={cn(
              "relative flex min-h-12 min-w-0 cursor-pointer items-center gap-3 rounded-[26px] border border-border px-4 py-3.5",
              "transition-colors hover:not-data-disabled:not-data-selected:bg-muted/70 data-disabled:cursor-not-allowed data-disabled:opacity-50",
              "data-selected:border-[color:var(--dolingo-selection-border,var(--ring))] data-selected:bg-secondary",
              "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring motion-reduce:transition-none"
            )}
          >
            <input
              data-slot="questionnaire-choice-input"
              type={question.multiple ? "checkbox" : "radio"}
              name={id + "-choice"}
              value={option.value}
              checked={checked}
              disabled={unavailable}
              aria-labelledby={optionId}
              aria-describedby={option.description ? optionId + "-description" : undefined}
              aria-keyshortcuts={unavailable ? undefined : shortcut}
              className="peer absolute start-4 top-1/2 size-4 -translate-y-1/2 cursor-inherit opacity-0"
              onChange={() => {
                if (!unavailable) choose(option.value)
              }}
            />
            <span
              data-slot="questionnaire-choice-indicator"
              aria-hidden="true"
              className={cn(
                "pointer-events-none grid size-4 shrink-0 place-items-center border border-input bg-card text-primary-foreground peer-checked:border-primary peer-checked:bg-primary",
                question.multiple ? "rounded-[5px]" : "rounded-full"
              )}
            >
              {checked && (question.multiple ? <CheckIcon className="size-3" strokeWidth={2.5} /> : <span className="size-2 rounded-full bg-current" />)}
            </span>
            <span data-slot="questionnaire-choice-label" className="min-w-0 flex-1 space-y-1 wrap-anywhere">
              <span id={optionId} className="block text-sm leading-5 font-bold">{option.label}</span>
              {option.description && <span id={optionId + "-description"} className="block text-sm leading-5 text-muted-foreground">{option.description}</span>}
            </span>
            {shortcut && !unavailable && (
              <Kbd aria-hidden="true" className="shrink-0 rounded-full border border-border bg-card text-[10px]">{shortcut}</Kbd>
            )}
          </label>
        )
      })}
    </div>
  )
}

function Questionnaire({
  questions,
  onComplete,
  variant = "standalone",
  shortcutKeys = variant === "card" ? "numbers" : "letters",
  showProgress = true,
  disabled = false,
  className,
}: QuestionnaireProps) {
  const t = useText()
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const focusHeading = useRef(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(() => new Map<string, QuestionnaireAnswer>())
  const [error, setError] = useState(false)
  const [completed, setCompleted] = useState<readonly QuestionnaireAnswer[] | null>(null)

  const index = Math.min(step, questions.length - 1)
  const question = questions[index]
  const answer = question ? answers.get(question.id) : undefined
  const last = index === questions.length - 1
  const titleId = id + "-title"
  const descriptionId = id + "-description"
  const errorId = id + "-error"

  useEffect(() => {
    if (focusHeading.current) {
      focusHeading.current = false
      heading.current?.focus()
    }
  }, [index, completed])

  if (!question) return null

  function setAnswer(answer: QuestionnaireAnswer) {
    setAnswers((current) => new Map(current).set(answer.questionId, answer))
    setError(false)
  }

  function goTo(index: number) {
    focusHeading.current = true
    setStep(index)
    setError(false)
  }

  function advance(answer: QuestionnaireAnswer) {
    const updated = new Map(answers).set(answer.questionId, answer)
    setAnswers(updated)
    if (!last) {
      goTo(index + 1)
      return
    }

    const submitted: QuestionnaireAnswer[] = []
    for (const [index, question] of questions.entries()) {
      const response = validateAnswer(question, updated.get(question.id))
      if (!response) {
        goTo(index)
        setError(true)
        return
      }
      submitted.push(response)
    }

    focusHeading.current = true
    setCompleted(submitted)
    onComplete?.(submitted)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (disabled || completed || !question) return

    if (answer && validateAnswer(question, answer)) advance(answer)
    else setError(true)
  }

  const stepText = t(`第 ${index + 1} 题，共 ${questions.length} 题`, `Question ${index + 1} of ${questions.length}`)
  const progress = showProgress && (
    <div
      data-slot="questionnaire-progress"
      role="progressbar"
      aria-label={t("问卷进度", "Questionnaire progress")}
      aria-valuemin={0}
      aria-valuemax={questions.length}
      aria-valuenow={index + 1}
      aria-valuetext={stepText}
      className={cn(
        "w-fit shrink-0 self-start text-xs leading-4 font-medium text-muted-foreground tabular-nums",
        variant === "card" && "order-first sm:order-none"
      )}
    >
      {stepText}
    </div>
  )
  const descriptionIds = [question.description ? descriptionId : "", error ? errorId : ""].filter(Boolean).join(" ")

  const form = (
    <form data-slot="questionnaire" data-variant={variant} className="grid w-full min-w-0 gap-5" onSubmit={submit}>
      {completed ? (
        <div data-slot="questionnaire-result" className="grid gap-4">
          <h3 ref={heading} tabIndex={-1} className="text-lg leading-6 font-extrabold outline-none">
            {t("问卷已完成", "Questionnaire complete")}
          </h3>
          <dl className="grid divide-y rounded-[18px] border border-border">
            {questions.map((question) => {
              const answer = completed.find((answer) => answer.questionId === question.id)
              const values = answer?.type === "multiple" ? answer.value : answer?.type === "single" ? [answer.value] : []
              const display = answer?.type === "skipped" ? t("已跳过", "Skipped") : answer?.type === "text"
                ? answer.value
                : question.options.filter((option) => values.includes(option.value)).map((option) => option.label).join(t("、", ", "))

              return (
                <div key={question.id} className="grid gap-1 px-4 py-3 text-sm wrap-anywhere">
                  <dt className="font-bold">{question.title}</dt>
                  <dd className="text-muted-foreground">{display}</dd>
                </div>
              )
            })}
          </dl>
          <Button type="button" variant="outline" size="sm" className="w-fit" disabled={disabled} onClick={() => {
            setAnswers(new Map())
            goTo(0)
            setCompleted(null)
          }}>{t("重新开始", "Start over")}</Button>
        </div>
      ) : (
        <>
          <fieldset
            data-slot="questionnaire-item"
            aria-labelledby={titleId}
            aria-describedby={descriptionIds || undefined}
            aria-invalid={error || undefined}
            disabled={disabled}
            className="grid min-w-0 gap-4 border-0 p-0"
          >
            <div className={cn("grid gap-2", variant === "card" && "sm:flex sm:flex-wrap sm:items-start sm:justify-between sm:gap-x-3")}>
              {variant === "standalone" && progress}
              <div className="grid min-w-0 flex-1 gap-1">
                <h3
                  ref={heading}
                  tabIndex={-1}
                  id={titleId}
                  data-slot="questionnaire-title"
                  className={cn("text-base leading-6 font-bold wrap-anywhere outline-none", variant === "card" && "text-xl font-extrabold sm:text-2xl")}
                >
                  {question.title}
                </h3>
                {question.description && <p id={descriptionId} data-slot="questionnaire-description" className="text-sm text-muted-foreground">{question.description}</p>}
              </div>
              {variant === "card" && progress}
            </div>
            {question.options.length > 0 && (
              <QuestionnaireChoices key={question.id} id={id} question={question} answer={answer} shortcutKeys={shortcutKeys} disabled={disabled} onChange={setAnswer} />
            )}
            {question.other && (
              <Input
                data-slot="questionnaire-input"
                aria-label={question.other.label}
                placeholder={question.other.placeholder}
                maxLength={question.other.maxLength}
                value={answer?.type === "text" ? answer.value : ""}
                className="h-9 rounded-full border border-input bg-muted/70 px-3 text-sm font-medium shadow-none md:text-sm"
                onChange={(event) => setAnswer({ questionId: question.id, type: "text", value: event.currentTarget.value })}
              />
            )}
            {error && (
              <p id={errorId} data-slot="questionnaire-error" role="alert" className="text-sm font-bold text-destructive">
                {question.optional
                  ? t("请选择答案，或跳过这道题。", "Choose an answer or skip this question.")
                  : t("请先作答再继续。", "Choose an answer to continue.")}
              </p>
            )}
          </fieldset>
          <div data-slot="questionnaire-actions" className="flex flex-wrap justify-end gap-2">
            {index > 0 && <Button type="button" variant="ghost" size="sm" className="me-auto" disabled={disabled} onClick={() => goTo(index - 1)}>{t("上一题", "Previous")}</Button>}
            {question.optional && <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => advance({ questionId: question.id, type: "skipped" })}>{t("跳过", "Skip")}</Button>}
            <Button type="submit" size="sm" disabled={disabled}>{last ? t("保存答案", "Save answers") : t("下一题", "Next")}</Button>
          </div>
        </>
      )}
    </form>
  )

  return variant === "card"
    ? <Card className={cn("w-full max-w-lg p-4 sm:p-6", className)}>{form}</Card>
    : <div className={cn("w-full min-w-0 max-w-lg", className)}>{form}</div>
}

export { Questionnaire }
export type { QuestionnaireAnswer, QuestionnaireOption, QuestionnaireProps, QuestionnaireQuestion }
