import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const meta = { title: "Display & Data/Collapsible" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Collapsible className="w-64">
      <CollapsibleTrigger>Show details</CollapsibleTrigger>
      <CollapsibleContent><p className="pt-2 text-sm">Hidden details.</p></CollapsibleContent>
    </Collapsible>
  ),
}
