import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Kbd, KbdGroup } from "@/components/ui/kbd"

const meta = { title: "Display & Data/Kbd" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { keys: "⌘, K" },
  argTypes: { keys: { control: "text", description: "Comma separated keys" } },
  render: ({ keys }: PlaygroundArgs) => (
    <KbdGroup>{String(keys).split(",").map((k) => k.trim()).filter(Boolean).map((k) => <Kbd key={k}>{k}</Kbd>)}</KbdGroup>
  ),
}

export const Default: Story = {
  render: () => (
    <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
  ),
}
