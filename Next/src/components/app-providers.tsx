"use client"

import * as React from "react"
import { AppProvider } from "@NamelessLiberty/eleuthia-lib/react"
import type { AppSettingsLoader } from "@NamelessLiberty/eleuthia-lib/react"

const settingsLoaders: Record<string, AppSettingsLoader> = {
  astra: () => import("@NamelessLiberty/astra-lib/settings"),
}

export function AppProviders({ children, isDev = false }: { children: React.ReactNode; isDev?: boolean }) {
  return <AppProvider settingsLoaders={settingsLoaders} isDev={isDev}>{children}</AppProvider>
}
