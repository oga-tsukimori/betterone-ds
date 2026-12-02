import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Button } from "@/components/ui/button"
import { ContextMenu, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"

const meta = { title: "Overlay & Feedback/Context Menu" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Right-click me", items: "Back, Forward, Reload", destructive: "Delete" },
  argTypes: { trigger: { control: "text" }, items: { control: "text", description: "Comma separated items" }, destructive: { control: "text" } },
  render: ({ trigger, items, destructive }: PlaygroundArgs) => (
    <ContextMenuTrigger>
      <Button variant="outline">{trigger}</Button>
      <ContextMenu aria-label="Actions">
        {String(items).split(",").map((i) => i.trim()).filter(Boolean).map((i) => <ContextMenuItem key={i}>{i}</ContextMenuItem>)}
        <ContextMenuSeparator /><ContextMenuItem variant="destructive">{destructive}</ContextMenuItem>
      </ContextMenu>
    </ContextMenuTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <ContextMenuTrigger>
      <Button variant="outline">Right-click me</Button>
      <ContextMenu aria-label="Actions"><ContextMenuItem>Back</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem variant="destructive">Delete</ContextMenuItem></ContextMenu>
    </ContextMenuTrigger>
  ),
}
