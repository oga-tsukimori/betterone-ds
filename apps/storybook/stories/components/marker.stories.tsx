import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Marker, MarkerContent } from "@/components/ui/marker"

const meta = { title: "Display & Data/Marker" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Marker variant="separator" className="w-80"><MarkerContent>Today</MarkerContent></Marker>
  ),
}
