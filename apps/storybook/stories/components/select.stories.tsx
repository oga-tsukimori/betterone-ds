import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Select, SelectItem, SelectList, SelectPopover, SelectTrigger, SelectValue } from "@/components/ui/select"

const meta = { title: "Forms & Inputs/Select" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { placeholder: "Select a team", options: "Design, Engineering, Support", isDisabled: false, isInvalid: false },
  argTypes: { placeholder: { control: "text" }, options: { control: "text", description: "Comma separated options" }, isDisabled: { control: "boolean" }, isInvalid: { control: "boolean" } },
  render: ({ placeholder, options, isDisabled, isInvalid }: PlaygroundArgs) => (
    <Select aria-label="Team" placeholder={placeholder} className="w-64" isDisabled={isDisabled} isInvalid={isInvalid}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectPopover><SelectList>
        {String(options).split(",").map((o) => o.trim()).filter(Boolean).map((o) => <SelectItem key={o} id={o.toLowerCase()}>{o}</SelectItem>)}
      </SelectList></SelectPopover>
    </Select>
  ),
}

export const Default: Story = {
  render: () => (
    <Select aria-label="Team" className="w-64">
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectPopover><SelectList>
        <SelectItem id="design">Design</SelectItem><SelectItem id="engineering">Engineering</SelectItem>
      </SelectList></SelectPopover>
    </Select>
  ),
}
