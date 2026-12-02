import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

const meta = { title: "Forms & Inputs/Button Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Day</Button><Button variant="outline">Week</Button><Button variant="outline">Month</Button>
    </ButtonGroup>
  ),
}
