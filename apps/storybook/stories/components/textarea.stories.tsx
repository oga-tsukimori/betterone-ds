import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { TextareaDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Textarea" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <TextareaDemo />
  ),
}
