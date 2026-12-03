import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { type Placement, placements } from "../_shared"


import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const meta = {
  title: "Overlay & Feedback/Dropdown Menu",
  component: DropdownMenuTrigger,
  tags: ["autodocs"],
  // Props of the inner DropdownMenu part, so they can be changed from Controls too.
  argTypes: {
    placement: { control: "select", options: placements, table: { category: "DropdownMenu (inner part)" } },
    offset: { control: "number", table: { category: "DropdownMenu (inner part)" } },
    selectionMode: { control: "inline-radio", options: ["none", "single", "multiple"], table: { category: "DropdownMenu (inner part)" } },
    shouldCloseOnSelect: { control: "boolean", table: { category: "DropdownMenu (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof DropdownMenuTrigger> & InnerArgs>
export default meta

type InnerArgs = { placement?: Placement; offset?: number; selectionMode?: "none" | "single" | "multiple"; shouldCloseOnSelect?: boolean }
type Story = StoryObj<ComponentProps<typeof DropdownMenuTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ placement, offset, selectionMode, shouldCloseOnSelect, ...args }) => (
    <DropdownMenuTrigger {...args}>
          <Button variant="outline">Open menu</Button>
          <DropdownMenu placement={placement} offset={offset} selectionMode={selectionMode} shouldCloseOnSelect={shouldCloseOnSelect} aria-label="Account">
            <DropdownMenuItem id="profile">Profile</DropdownMenuItem>
            <DropdownMenuItem id="billing">Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem id="logout" variant="destructive">Log out</DropdownMenuItem>
          </DropdownMenu>
        </DropdownMenuTrigger>
  ),
}
