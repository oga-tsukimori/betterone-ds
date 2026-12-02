import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const meta = { title: "Forms & Inputs/Input Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <InputGroup aria-label="Price" className="w-48">
      <InputGroupAddon>Ks</InputGroupAddon><InputGroupInput aria-label="Price" placeholder="0" />
    </InputGroup>
  ),
}
