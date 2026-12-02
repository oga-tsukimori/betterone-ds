import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { DatePickerDemo } from "@/components/docs/demos"

const meta = { title: "Forms & Inputs/Date Picker" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <DatePickerDemo />
  ),
}
