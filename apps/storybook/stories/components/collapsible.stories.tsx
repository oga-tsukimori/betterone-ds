import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const meta = {
  title: "Display & Data/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
} satisfies Meta<typeof Collapsible>
export default meta

type Story = StoryObj<ComponentProps<typeof Collapsible>>


export const Default: Story = {
  render: (args) => (
    <Collapsible {...args} className="w-64">
          <CollapsibleTrigger>Show details</CollapsibleTrigger>
          <CollapsibleContent><p className="pt-2 text-sm">Hidden details.</p></CollapsibleContent>
        </Collapsible>
  ),
}
