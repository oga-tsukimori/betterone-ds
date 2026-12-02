import type { Preview } from "@storybook/nextjs-vite"
import { Geist, Geist_Mono, Inter, Noto_Sans_Myanmar } from "next/font/google"
import * as React from "react"
import { fn } from "storybook/test"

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
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/ } },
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
  // React nodes and "value or function" props are shown as text inputs. Storybook's default is an
  // object editor, which hands the component a plain object that React cannot render.
  argTypesEnhancers: [
    ({ argTypes }) => {
      const entries = Object.entries(argTypes).map(([name, argType]) => {
        const type = String((argType.type as { value?: unknown } | undefined)?.value ?? "")
        return /ReactNode|ReactElement|ChildrenOrFunction|ClassNameOrFunction|StyleOrFunction/.test(type)
          ? ([name, { ...argType, control: { type: "text" } }] as const)
          : ([name, argType] as const)
      })
      // Order: the component's own props first (variant, size, isDisabled...), then plain DOM and ARIA
      // attributes, then event handlers, so the design system props are at the top of Controls.
      const lead = ["variant", "size", "orientation", "side", "placement", "isDisabled", "isReadOnly", "isRequired", "isInvalid", "isSelected", "isIndeterminate", "isOpen", "defaultOpen", "children"]
      const rank = (name: string) => (lead.includes(name) ? -1 : /^on[A-Z]/.test(name) ? 2 : /^(aria-|data-)|^(form|slot|style|suppressHydrationWarning|autoFocus|dir|hidden|id|lang|translate|inert|className)$/.test(name) ? 1 : 0)
      return Object.fromEntries(entries.sort((a, b) => rank(a[0]) - rank(b[0]) || (lead.includes(a[0]) ? lead.indexOf(a[0]) - lead.indexOf(b[0]) : 0)))
    },
  ],
  // Every on* prop (onPress, onChange, onOpenChange...) logs to the Actions tab.
  argsEnhancers: [
    ({ argTypes, initialArgs }) => {
      const actions: Record<string, unknown> = {}
      for (const name of Object.keys(argTypes)) {
        if (/^on[A-Z]/.test(name) && initialArgs[name] === undefined) actions[name] = fn().mockName(name)
      }
      return { ...initialArgs, ...actions }
    },
  ],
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
