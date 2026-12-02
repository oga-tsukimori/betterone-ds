import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { SliderDemo } from "@/components/docs/demos"
import { Slider } from "@/components/ui/slider"

const meta = { title: "Forms & Inputs/Slider" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { defaultValue: 50, minValue: 0, maxValue: 100, step: 1, orientation: "horizontal", isDisabled: false },
  argTypes: { defaultValue: { control: { type: "range", min: 0, max: 100, step: 1 } }, minValue: { control: "number" }, maxValue: { control: "number" }, step: { control: "number" }, orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }, isDisabled: { control: "boolean" } },
  render: ({ orientation, ...args }: PlaygroundArgs) => <div className={orientation === "vertical" ? "h-48" : "w-72"}><Slider key={orientation} orientation={orientation} aria-label="Value" {...args} /></div>,
}

export const Default: Story = {
  render: () => (
    <SliderDemo />
  ),
}
