import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const meta = {
  title: "Forms & Inputs/Radio Group",
  component: RadioGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof RadioGroup>
export default meta

type Story = StoryObj<ComponentProps<typeof RadioGroup>>


export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args} defaultValue="card" aria-label="Payment method" className="gap-4">
          <RadioGroupItem value="card">Card</RadioGroupItem>
          <RadioGroupItem value="cash">Cash</RadioGroupItem>
          <RadioGroupItem value="transfer">Bank transfer</RadioGroupItem>
        </RadioGroup>
  ),
}
