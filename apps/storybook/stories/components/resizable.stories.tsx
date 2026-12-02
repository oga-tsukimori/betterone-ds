import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

const meta = {
  title: "Layout/Resizable",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ResizablePanelGroup>
export default meta

type Story = StoryObj<ComponentProps<typeof ResizablePanelGroup>>


export const Default: Story = {
  render: (args) => (
    <ResizablePanelGroup {...args} orientation="horizontal" className="h-40! w-96! rounded-lg border">
          <ResizablePanel defaultSize="33%"><div className="flex h-full items-center justify-center text-sm">Sidebar</div></ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="67%"><div className="flex h-full items-center justify-center text-sm">Content</div></ResizablePanel>
        </ResizablePanelGroup>
  ),
}
