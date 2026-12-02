import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { DirectionProvider } from "@/components/ui/direction"
import { Button } from "@/components/ui/button"

const meta = { title: "Layout/Direction" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { direction: "rtl" },
  argTypes: { direction: { control: "inline-radio", options: ["ltr", "rtl"] } },
  render: ({ direction }: PlaygroundArgs) => (
    <DirectionProvider direction={direction}>
      <div dir={direction} className="flex w-64 gap-2"><Button>First</Button><Button variant="outline">Second</Button></div>
    </DirectionProvider>
  ),
}

export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex w-64 gap-2"><Button>First</Button><Button variant="outline">Second</Button></div>
    </DirectionProvider>
  ),
}
