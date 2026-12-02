import type { Preview } from "@storybook/nextjs-vite"
import { Geist, Geist_Mono, Inter, Noto_Sans_Myanmar } from "next/font/google"
import * as React from "react"

import { ThemeProvider, useTheme } from "@/components/theme-provider"

import "./storybook.css"

const heading = Geist({ subsets: ["latin"], variable: "--font-heading" })
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const myanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-myanmar",
  preload: false,
})

const fontClasses = [heading, sans, mono, myanmar].map((f) => f.variable)

// Theme and language live on <html>, so portals (dialogs, popovers) follow them too.
function Root({ theme, lang, density, children }: { theme: "light" | "dark"; lang: string; density: string; children: React.ReactNode }) {
  const { setTheme } = useTheme()
  React.useEffect(() => setTheme(theme), [theme, setTheme])
  React.useEffect(() => {
    const root = document.documentElement
    root.classList.add("antialiased", "font-sans", ...fontClasses.flatMap((c) => c.split(" ")))
    root.lang = lang
  }, [lang])
  React.useEffect(() => {
    const root = document.documentElement
    if (density === "default") root.removeAttribute("data-density")
    else root.setAttribute("data-density", density)
  }, [density])
  return <>{children}</>
}

const preview: Preview = {
  parameters: {
    layout: "centered",
    nextjs: { appDirectory: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    options: { storySort: { order: ["Foundations", "Forms & Inputs", "Display & Data", "Navigation", "Overlay & Feedback", "Chat", "Layout"] } },
  },
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: { title: "Theme", icon: "contrast", items: [{ value: "light", title: "Light" }, { value: "dark", title: "Dark" }], dynamicTitle: true },
    },
    lang: {
      description: "Language",
      toolbar: { title: "Language", icon: "globe", items: [{ value: "en", title: "English" }, { value: "my", title: "မြန်မာ" }], dynamicTitle: true },
    },
    density: {
      description: "Density",
      toolbar: { title: "Density", icon: "component", items: [{ value: "compact", title: "Compact" }, { value: "default", title: "Default (by width)" }, { value: "touch", title: "Touch" }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: "light", lang: "en", density: "default" },
  decorators: [
    (Story, { globals }) => (
      <ThemeProvider>
        <Root theme={globals.theme} lang={globals.lang} density={globals.density}>
          <Story />
        </Root>
      </ThemeProvider>
    ),
  ],
}

export default preview
