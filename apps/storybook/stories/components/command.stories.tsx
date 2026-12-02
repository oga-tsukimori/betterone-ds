import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { CommandDemo } from "@/components/docs/demos"
import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

const meta = { title: "Navigation/Command" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { placeholder: "Type a command or search…", items: "New order, Check stock, Daily report, Close shift" },
  argTypes: { placeholder: { control: "text" }, items: { control: "text", description: "Comma separated commands" } },
  render: ({ placeholder, items }: PlaygroundArgs) => (
    <Command className="w-80 rounded-lg border">
      <CommandInput placeholder={placeholder} />
      <CommandList aria-label="Commands">{String(items).split(",").map((x) => x.trim()).filter(Boolean).map((i) => <CommandItem key={i} id={i}>{i}</CommandItem>)}</CommandList>
    </Command>
  ),
}

export const Default: Story = {
  render: () => (
    <CommandDemo />
  ),
}
