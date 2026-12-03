import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { type Placement, placements } from "../_shared"


import { Button } from "@/components/ui/button"
import { Tooltip, TooltipTrigger } from "@/components/ui/tooltip"

const meta = {
  title: "Overlay & Feedback/Tooltip",
  component: TooltipTrigger,
  tags: ["autodocs"],
  // Props of the inner Tooltip part, so they can be changed from Controls too.
  argTypes: {
    placement: { control: "select", options: placements, table: { category: "Tooltip (inner part)" } },
    offset: { control: "number", table: { category: "Tooltip (inner part)" } },
    crossOffset: { control: "number", table: { category: "Tooltip (inner part)" } },
    shouldFlip: { control: "boolean", table: { category: "Tooltip (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof TooltipTrigger> & InnerArgs>
export default meta

type InnerArgs = { placement?: Placement; offset?: number; crossOffset?: number; shouldFlip?: boolean }
type Story = StoryObj<ComponentProps<typeof TooltipTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ placement, offset, crossOffset, shouldFlip, ...args }) => (
    <TooltipTrigger {...args}>
          <Button variant="outline">Hover me</Button>
          <Tooltip placement={placement} offset={offset} crossOffset={crossOffset} shouldFlip={shouldFlip}>Add to cart</Tooltip>
        </TooltipTrigger>
  ),
}
