import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Marker, MarkerContent } from "@/components/ui/marker"

const meta = { title: "Display & Data/Marker" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { variant: "separator", text: "Today" },
  argTypes: { variant: { control: "select", options: ["default", "separator", "border"] }, text: { control: "text" } },
  render: ({ text, ...args }: PlaygroundArgs) => (
    <Marker className="w-80" {...args}><MarkerContent>{text}</MarkerContent></Marker>
  ),
}

export const Default: Story = {
  render: () => (
    <Marker variant="separator" className="w-80"><MarkerContent>Today</MarkerContent></Marker>
  ),
}
