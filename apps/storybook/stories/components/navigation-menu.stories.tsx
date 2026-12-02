import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { NavigationMenuDemo } from "@/components/docs/demos"

const meta = { title: "Navigation/Navigation Menu" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <NavigationMenuDemo />
  ),
}
