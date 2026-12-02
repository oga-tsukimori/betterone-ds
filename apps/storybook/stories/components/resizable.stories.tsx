import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

const meta = { title: "Layout/Resizable" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { orientation: "horizontal", withHandle: true, first: 33 },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }, withHandle: { control: "boolean" }, first: { control: { type: "range", min: 10, max: 90, step: 1 }, description: "First panel size (%)" } },
  render: ({ orientation, withHandle, first }: PlaygroundArgs) => (
    <ResizablePanelGroup key={`${orientation}-${first}`} orientation={orientation} className="h-40! w-96! rounded-lg border">
      <ResizablePanel defaultSize={`${first}%`}><div className="flex h-full items-center justify-center text-sm">One</div></ResizablePanel>
      <ResizableHandle withHandle={withHandle} />
      <ResizablePanel defaultSize={`${100 - first}%`}><div className="flex h-full items-center justify-center text-sm">Two</div></ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup orientation="horizontal" className="h-40! w-96! rounded-lg border">
      <ResizablePanel defaultSize="33%"><div className="flex h-full items-center justify-center text-sm">Sidebar</div></ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="67%"><div className="flex h-full items-center justify-center text-sm">Content</div></ResizablePanel>
    </ResizablePanelGroup>
  ),
}
