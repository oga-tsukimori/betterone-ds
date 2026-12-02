import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { DropdownMenuDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const meta = { title: "Overlay & Feedback/Dropdown Menu" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Open menu", items: "Profile, Billing, Settings", destructive: "Log out" },
  argTypes: { trigger: { control: "text" }, items: { control: "text", description: "Comma separated items" }, destructive: { control: "text" } },
  render: ({ trigger, items, destructive }: PlaygroundArgs) => (
    <DropdownMenuTrigger>
      <Button variant="outline">{trigger}</Button>
      <DropdownMenu aria-label="Account">
        {String(items).split(",").map((x) => x.trim()).filter(Boolean).map((i) => <DropdownMenuItem key={i} id={i}>{i}</DropdownMenuItem>)}
        <DropdownMenuSeparator /><DropdownMenuItem id="destructive" variant="destructive">{destructive}</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <DropdownMenuDemo />
  ),
}
