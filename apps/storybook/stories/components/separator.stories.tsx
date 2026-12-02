import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { SeparatorDemo } from "@/components/docs/demos"
import { Separator } from "@/components/ui/separator"

const meta = { title: "Display & Data/Separator" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { orientation: "horizontal" },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] } },
  render: ({ orientation }: PlaygroundArgs) => (
    <div className={orientation === "vertical" ? "flex h-10 items-center gap-3 text-sm" : "flex w-72 flex-col gap-3 text-sm"}>
      <span>One</span><Separator orientation={orientation} /><span>Two</span>
    </div>
  ),
}

export const Default: Story = {
  render: () => (
    <SeparatorDemo />
  ),
}
