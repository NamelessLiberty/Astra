"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconSettings } from "@NamelessLiberty/hephaestus"
import type { AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function AstraGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Astra Settings</CardTitle>
        <CardDescription>Configure preferences for Astra.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Astra-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: AstraGeneralSettings,
  },
]

export default settingsTabs
