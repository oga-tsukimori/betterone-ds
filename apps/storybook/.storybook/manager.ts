import { addons } from "storybook/manager-api"

import { dark, light } from "./theme"

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)")

addons.setConfig({
  theme: prefersDark.matches ? dark : light,
  sidebar: { showRoots: true },
})
