import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const meta = { title: "Forms & Inputs/Input Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { addon: "Ks", placeholder: "0", align: "inline-start", isDisabled: false },
  argTypes: { addon: { control: "text" }, placeholder: { control: "text" }, align: { control: "select", options: ["inline-start", "inline-end"] }, isDisabled: { control: "boolean" } },
  render: ({ addon, placeholder, align, isDisabled }: PlaygroundArgs) => (
    <InputGroup aria-label="Price" className="w-56">
      {align === "inline-end" ? null : <InputGroupAddon>{addon}</InputGroupAddon>}
      <InputGroupInput aria-label="Price" placeholder={placeholder} disabled={isDisabled} />
      {align === "inline-end" ? <InputGroupAddon align="inline-end">{addon}</InputGroupAddon> : null}
    </InputGroup>
  ),
}

export const Default: Story = {
  render: () => (
    <InputGroup aria-label="Price" className="w-48">
      <InputGroupAddon>Ks</InputGroupAddon><InputGroupInput aria-label="Price" placeholder="0" />
    </InputGroup>
  ),
}
