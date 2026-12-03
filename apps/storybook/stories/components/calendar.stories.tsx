import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Calendar } from "@/components/ui/calendar"

const meta = {
  title: "Forms & Inputs/Calendar",
  component: Calendar,
  tags: ["autodocs"],
} satisfies Meta<typeof Calendar>
export default meta

type Story = StoryObj<ComponentProps<typeof Calendar>>


export const Default: Story = {
  render: (args) => (
    <Calendar {...args} aria-label="Pick a date" className="rounded-lg border" />
  ),
}
