import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import * as React from "react"

import registry from "../../../../packages/ui/registry.json"

// Token names come from the registry (what products install). Values are read live,
// so they follow the theme toolbar and the viewport.
const theme = registry.items[0]
const colors = Object.keys(theme.cssVars!.light!).filter((n) => n !== "radius")
const shared = Object.keys((theme.css as unknown as Record<string, Record<string, string>>)[":root"])
const radii = Object.keys(theme.cssVars!.theme!)

function useTokenValues(names: string[]) {
  const [values, setValues] = React.useState<Record<string, string>>({})
  React.useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement)
      setValues(Object.fromEntries(names.map((n) => [n, style.getPropertyValue(n).trim()])))
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "lang"] })
    window.addEventListener("resize", read)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", read)
    }
  }, [names])
  return values
}

function TokenList({ names, preview }: { names: string[]; preview?: (name: string) => React.ReactNode }) {
  const values = useTokenValues(names)
  return (
    <div className="grid w-full gap-x-8 gap-y-3 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {names.map((name) => (
        <div key={name} className="flex items-center gap-3">
          {preview?.(name)}
          <div className="min-w-0">
            <p className="font-mono text-xs">{name}</p>
            <p className="font-mono text-xs text-muted-foreground">{values[name]}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

const colorNames = colors.map((n) => `--${n}`)
const radiusNames = radii.map((n) => `--${n}`)
const group = (prefix: string) => shared.filter((n) => n.startsWith(prefix))
const spacing = group("--spacing-")
const sizes = [...group("--size-"), ...group("--icon-"), ...group("--stroke-")]
const layout = [...group("--layout-"), ...group("--z-"), ...group("--font-weight-")]

const meta = { title: "Foundations/Tokens", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Colors: Story = {
  render: () => <TokenList names={colorNames} preview={(n) => <span className="size-10 shrink-0 rounded-md border" style={{ background: `var(${n})` }} />} />,
}

export const Spacing: Story = {
  render: () => <TokenList names={spacing} preview={(n) => <span className="flex w-24 shrink-0"><span className="h-4 bg-primary" style={{ width: `var(${n})` }} /></span>} />,
}

export const Radius: Story = {
  render: () => <TokenList names={radiusNames} preview={(n) => <span className="size-12 shrink-0 border border-input bg-muted" style={{ borderRadius: `var(${n})` }} />} />,
}

export const Sizes: Story = { render: () => <TokenList names={sizes} /> }

export const LayoutAndLayers: Story = { render: () => <TokenList names={layout} /> }
