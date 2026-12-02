import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Spinner } from "@/components/ui/spinner"

const meta = { title: "Overlay & Feedback/Spinner" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { size: 24 },
  argTypes: { size: { control: { type: "range", min: 12, max: 64, step: 4 }, description: "Size in px" } },
  render: ({ size }: PlaygroundArgs) => <Spinner style={{ width: size, height: size }} />,
}

export const Default: Story = {
  render: () => (
    <Spinner />
  ),
}
