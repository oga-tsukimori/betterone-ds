import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const meta = { title: "Display & Data/Table" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { rows: 4, selectionMode: "none" },
  argTypes: { rows: { control: { type: "range", min: 1, max: 8, step: 1 } }, selectionMode: { control: "inline-radio", options: ["none", "single", "multiple"] } },
  render: ({ rows, selectionMode }: PlaygroundArgs) => (
    <Table aria-label="Stock" selectionMode={selectionMode} key={selectionMode}>
      <TableHeader><TableHead id="p" isRowHeader>Product</TableHead><TableHead id="s">SKU</TableHead><TableHead id="n">Stock</TableHead></TableHeader>
      <TableBody>
        {Array.from({ length: rows }, (_, i) => (
          <TableRow key={i} id={String(i)}><TableCell>Item {i + 1}</TableCell><TableCell>BV-{1040 + i}</TableCell><TableCell>{48 - i * 7}</TableCell></TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

export const Default: Story = {
  render: () => (
    <Table aria-label="Stock">
      <TableHeader><TableHead id="p" isRowHeader>Product</TableHead><TableHead id="s">SKU</TableHead><TableHead id="n">Stock</TableHead></TableHeader>
      <TableBody>
        <TableRow id="1"><TableCell>Oat latte</TableCell><TableCell>BV-1042</TableCell><TableCell>48</TableCell></TableRow>
        <TableRow id="2"><TableCell>Flat white</TableCell><TableCell>BV-1043</TableCell><TableCell>12</TableCell></TableRow>
      </TableBody>
    </Table>
  ),
}
