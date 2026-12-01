import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { DirectionProvider } from "@/components/ui/direction"
import { Button } from "@/components/ui/button"

const meta = { title: "Layout/Direction" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex w-64 gap-2"><Button>First</Button><Button variant="outline">Second</Button></div>
    </DirectionProvider>
  ),
}
