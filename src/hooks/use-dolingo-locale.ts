"use client"

import { createContext, useContext } from "react"

export type DolingoLocale = "en" | "zh-CN"

const LocaleContext = createContext<DolingoLocale>("en")
export const DolingoLocaleProvider = LocaleContext.Provider

export function useDolingoLocale() {
  return useContext(LocaleContext)
}

export function useText() {
  return useDolingoLocale() === "zh-CN"
    ? (zh: string, _en: string) => zh
    : (_zh: string, en: string) => en
}
