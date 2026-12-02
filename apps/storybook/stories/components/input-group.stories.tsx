import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const meta = {
  title: "Forms & Inputs/Input Group",
  component: InputGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof InputGroup>
export default meta

type Story = StoryObj<ComponentProps<typeof InputGroup>>


export const Default: Story = {
  render: (args) => (
    <InputGroup {...args} aria-label="Price" className="w-48">
          <InputGroupAddon>Ks</InputGroupAddon><InputGroupInput aria-label="Price" placeholder="0" />
        </InputGroup>
  ),
  args: { isDisabled: false, isReadOnly: false, isInvalid: false, children: "" },
}
