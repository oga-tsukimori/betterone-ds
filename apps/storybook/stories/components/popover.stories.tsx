import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { type Placement, placements } from "../_shared"


import { Button } from "@/components/ui/button"
import { Popover, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

const meta = {
  title: "Overlay & Feedback/Popover",
  component: PopoverTrigger,
  tags: ["autodocs"],
  // Props of the inner Popover part, so they can be changed from Controls too.
  argTypes: {
    placement: { control: "select", options: placements, table: { category: "Popover (inner part)" } },
    offset: { control: "number", table: { category: "Popover (inner part)" } },
    crossOffset: { control: "number", table: { category: "Popover (inner part)" } },
    shouldFlip: { control: "boolean", table: { category: "Popover (inner part)" } },
    isNonModal: { control: "boolean", table: { category: "Popover (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof PopoverTrigger> & InnerArgs>
export default meta

type InnerArgs = { placement?: Placement; offset?: number; crossOffset?: number; shouldFlip?: boolean; isNonModal?: boolean }
type Story = StoryObj<ComponentProps<typeof PopoverTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ placement, offset, crossOffset, shouldFlip, isNonModal, ...args }) => (
    <PopoverTrigger {...args}>
          <Button variant="outline">Open popover</Button>
          <Popover placement={placement} offset={offset} crossOffset={crossOffset} shouldFlip={shouldFlip} isNonModal={isNonModal}>
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>Set the size of the label.</PopoverDescription>
            </PopoverHeader>
          </Popover>
        </PopoverTrigger>
  ),
}
