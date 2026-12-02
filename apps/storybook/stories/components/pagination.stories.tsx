import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { PaginationDemo } from "@/components/docs/demos"

const meta = { title: "Navigation/Pagination" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <PaginationDemo />
  ),
}
