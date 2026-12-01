import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { BreadcrumbDemo } from "@/components/docs/demos"

const meta = { title: "Navigation/Breadcrumb" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <BreadcrumbDemo />
  ),
}
