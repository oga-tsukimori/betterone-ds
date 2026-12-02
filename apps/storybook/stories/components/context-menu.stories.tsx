import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { ContextMenu, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"

const meta = { title: "Overlay & Feedback/Context Menu" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ContextMenuTrigger>
      <Button variant="outline">Right-click me</Button>
      <ContextMenu aria-label="Actions"><ContextMenuItem>Back</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem variant="destructive">Delete</ContextMenuItem></ContextMenu>
    </ContextMenuTrigger>
  ),
}
