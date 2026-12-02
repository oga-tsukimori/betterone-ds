import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { type Placement, placements } from "../_shared"


import { Button } from "@/components/ui/button"
import { ContextMenu, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"

const meta = {
  title: "Overlay & Feedback/Context Menu",
  component: ContextMenuTrigger,
  tags: ["autodocs"],
  // Props of the inner ContextMenu part, so they can be changed from Controls too.
  argTypes: {
    placement: { control: "select", options: placements, table: { category: "ContextMenu (inner part)" } },
    selectionMode: { control: "inline-radio", options: ["none", "single", "multiple"], table: { category: "ContextMenu (inner part)" } },
    shouldCloseOnSelect: { control: "boolean", table: { category: "ContextMenu (inner part)" } },
  },
} satisfies Meta<ComponentProps<typeof ContextMenuTrigger> & InnerArgs>
export default meta

type InnerArgs = { placement?: Placement; selectionMode?: "none" | "single" | "multiple"; shouldCloseOnSelect?: boolean }
type Story = StoryObj<ComponentProps<typeof ContextMenuTrigger> & InnerArgs>


export const Default: Story = {
  render: ({ placement, selectionMode, shouldCloseOnSelect, ...args }) => (
    <ContextMenuTrigger {...args}>
          <Button variant="outline">Right-click me</Button>
          <ContextMenu placement={placement} selectionMode={selectionMode} shouldCloseOnSelect={shouldCloseOnSelect} aria-label="Actions"><ContextMenuItem>Back</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem variant="destructive">Delete</ContextMenuItem></ContextMenu>
        </ContextMenuTrigger>
  ),
}
