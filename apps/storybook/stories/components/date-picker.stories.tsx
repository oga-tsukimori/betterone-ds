import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { DatePickerDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger } from "@/components/ui/popover"

const meta = { title: "Forms & Inputs/Date Picker" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { label: "Pick a date", placement: "bottom", isDisabled: false },
  argTypes: { label: { control: "text" }, placement: { control: "select", options: ["bottom", "top", "left", "right"] }, isDisabled: { control: "boolean" } },
  render: ({ label, placement, isDisabled }: PlaygroundArgs) => (
    <PopoverTrigger>
      <Button variant="outline" isDisabled={isDisabled}>{label}</Button>
      <Popover className="w-auto p-0" placement={placement}><Calendar aria-label="Pick a date" /></Popover>
    </PopoverTrigger>
  ),
}

export const Default: Story = {
  render: () => (
    <DatePickerDemo />
  ),
}
