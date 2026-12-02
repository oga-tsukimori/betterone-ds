import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

const meta = {
  title: "Forms & Inputs/Button Group",
  component: ButtonGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ButtonGroup>
export default meta

type Story = StoryObj<ComponentProps<typeof ButtonGroup>>


export const Default: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
          <Button variant="outline">Day</Button><Button variant="outline">Week</Button><Button variant="outline">Month</Button>
        </ButtonGroup>
  ),
}
