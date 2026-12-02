import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { type Placement, placements } from "../_shared"


import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger } from "@/components/ui/popover"

const meta = {
  title: "Forms & Inputs/Date Picker",
  component: PopoverTrigger,
  tags: ["autodocs"],
  // Props of the inner Popover part, so they can be changed from Controls too.
  argTypes: {
    placement: { control: "select", options: placements, table: { category: "Popover (inner part)" } },
    offset: { control: "number", table: { category: "Popover (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof PopoverTrigger> & InnerArgs>
export default meta

type InnerArgs = { placement?: Placement; offset?: number }
type Story = StoryObj<ComponentProps<typeof PopoverTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ placement, offset, ...args }) => (
    <PopoverTrigger {...args}>
          <Button variant="outline">Pick a date</Button>
          <Popover placement={placement} offset={offset} className="w-auto p-0">
            <Calendar aria-label="Pick a date" />
          </Popover>
        </PopoverTrigger>
  ),
}
