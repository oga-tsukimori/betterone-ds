import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const meta = { title: "Display & Data/Table" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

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
