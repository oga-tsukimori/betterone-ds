import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { RadioGroupDemo } from "@/components/docs/demos"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const meta = { title: "Forms & Inputs/Radio Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { options: "Card, Cash, Bank transfer", orientation: "vertical", isDisabled: false },
  argTypes: { options: { control: "text", description: "Comma separated options" }, orientation: { control: "inline-radio", options: ["vertical", "horizontal"] }, isDisabled: { control: "boolean" } },
  render: ({ options, orientation, isDisabled }: PlaygroundArgs) => {
    const list = String(options).split(",").map((x) => x.trim()).filter(Boolean)
    return <RadioGroup key={list.join()} defaultValue={list[0]} aria-label="Payment method" orientation={orientation} isDisabled={isDisabled} className="gap-4">{list.map((o) => <RadioGroupItem key={o} value={o}>{o}</RadioGroupItem>)}</RadioGroup>
  },
}

export const Default: Story = {
  render: () => (
    <RadioGroupDemo />
  ),
}
