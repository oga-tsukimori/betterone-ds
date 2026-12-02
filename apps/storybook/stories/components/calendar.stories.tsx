import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { CalendarDemo } from "@/components/docs/demos"
import { Calendar } from "@/components/ui/calendar"

const meta = { title: "Forms & Inputs/Calendar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { numberOfMonths: 1, isDisabled: false, isReadOnly: false, captionLayout: "label" },
  argTypes: { numberOfMonths: { control: { type: "range", min: 1, max: 3, step: 1 } }, isDisabled: { control: "boolean" }, isReadOnly: { control: "boolean" }, captionLayout: { control: "inline-radio", options: ["label", "dropdown"] } },
  render: (args: PlaygroundArgs) => <Calendar aria-label="Pick a date" className="rounded-lg border" {...args} />,
}

export const Default: Story = {
  render: () => (
    <CalendarDemo />
  ),
}
