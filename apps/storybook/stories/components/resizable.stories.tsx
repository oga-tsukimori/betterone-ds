import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

const meta = { title: "Layout/Resizable" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup orientation="horizontal" className="h-40! w-96! rounded-lg border">
      <ResizablePanel defaultSize="33%"><div className="flex h-full items-center justify-center text-sm">Sidebar</div></ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="67%"><div className="flex h-full items-center justify-center text-sm">Content</div></ResizablePanel>
    </ResizablePanelGroup>
  ),
}
