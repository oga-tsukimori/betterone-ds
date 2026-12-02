import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { CalendarDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Calendar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <CalendarDemo />
  ),
}
