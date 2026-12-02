import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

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

const mist = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"].map((n) => `--color-mist-${n}`)
const charts = [1, 2, 3, 4, 5].map((n) => `--chart-${n}`)
const breakpoints = ["sm", "md", "lg", "xl", "2xl"].map((n) => `--breakpoint-${n}`)
const swatch = (n: string) => <span className="size-10 shrink-0 rounded-md border" style={{ background: `var(${n})` }} />

export const Palette: Story = { render: () => <TokenList names={mist} preview={swatch} /> }

export const ChartColors: Story = { render: () => <TokenList names={charts} preview={swatch} /> }

export const Breakpoints: Story = {
  render: () => <TokenList names={breakpoints} preview={(n) => <span className="flex w-32 shrink-0"><span className="h-3 bg-primary" style={{ width: `calc(var(${n}) / 12)` }} /></span>} />,
}

const densities = [
  { id: "compact", label: "Compact", note: "Desktop back office: Store & CMS, Inventory" },
  { id: undefined, label: "Default", note: "Follows screen width: 32/36/40 on desktop, 40/44/48 below 1280px" },
  { id: "touch", label: "Touch", note: "POS on a tablet or phone" },
] as const

export const Density: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="grid gap-6 p-6 lg:grid-cols-3">
      {densities.map((d) => (
        <section key={d.label} data-density={d.id} className="grid content-start gap-4 rounded-lg border p-4">
          <header>
            <h3 className="font-heading text-lg">{d.label}</h3>
            <p className="text-sm text-muted-foreground">{d.note}</p>
          </header>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button>
          </div>
          <Input aria-label={`${d.label} input`} placeholder="Input" />
          <div className="flex items-center gap-2"><Checkbox aria-label={`${d.label} checkbox`} defaultSelected /> <span className="text-sm">Checkbox</span></div>
          <Table aria-label={`${d.label} table`}>
            <TableHeader><TableHead id="a" isRowHeader>Product</TableHead><TableHead id="b">Stock</TableHead></TableHeader>
            <TableBody><TableRow id="1"><TableCell>Oat latte</TableCell><TableCell>48</TableCell></TableRow></TableBody>
          </Table>
        </section>
      ))}
    </div>
  ),
}
