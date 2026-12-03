import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { type Placement, placements } from "../_shared"


import { Button } from "@/components/ui/button"
import { HoverCard, HoverCardTrigger } from "@/components/ui/hover-card"

const meta = {
  title: "Overlay & Feedback/Hover Card",
  component: HoverCardTrigger,
  tags: ["autodocs"],
  // Props of the inner HoverCard part, so they can be changed from Controls too.
  argTypes: {
    placement: { control: "select", options: placements, table: { category: "HoverCard (inner part)" } },
    offset: { control: "number", table: { category: "HoverCard (inner part)" } },
    crossOffset: { control: "number", table: { category: "HoverCard (inner part)" } },
    shouldFlip: { control: "boolean", table: { category: "HoverCard (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof HoverCardTrigger> & InnerArgs>
export default meta

type InnerArgs = { placement?: Placement; offset?: number; crossOffset?: number; shouldFlip?: boolean }
type Story = StoryObj<ComponentProps<typeof HoverCardTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ placement, offset, crossOffset, shouldFlip, ...args }) => (
    <HoverCardTrigger {...args}>
          <Button variant="link">@betterone</Button>
          <HoverCard placement={placement} offset={offset} crossOffset={crossOffset} shouldFlip={shouldFlip} className="w-64 p-4 text-sm">
            BetterOne is the design system behind POS, Inventory and Store.
          </HoverCard>
        </HoverCardTrigger>
  ),
}
