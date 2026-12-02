import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { AccordionDemo } from "@/components/docs/demos"

const meta = { title: "Display & Data/Accordion" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AccordionDemo />
  ),
}
