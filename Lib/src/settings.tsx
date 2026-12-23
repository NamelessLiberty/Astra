"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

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

function AstraNotificationsSettings() {
  return <AppNotificationsSettings appId="astra" appName="Astra" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: AstraGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: AstraNotificationsSettings,
  },
]

export default settingsTabs
