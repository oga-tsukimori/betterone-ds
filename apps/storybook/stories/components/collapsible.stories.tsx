import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const meta = { title: "Display & Data/Collapsible" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trigger: "Show details", content: "Hidden details.", defaultOpen: false },
  argTypes: { trigger: { control: "text" }, content: { control: "text" }, defaultOpen: { control: "boolean", name: "defaultExpanded" } },
  render: ({ trigger, content, defaultOpen }: PlaygroundArgs) => (
    <Collapsible className="w-64" defaultExpanded={defaultOpen} key={String(defaultOpen)}>
      <CollapsibleTrigger>{trigger}</CollapsibleTrigger>
      <CollapsibleContent><p className="pt-2 text-sm">{content}</p></CollapsibleContent>
    </Collapsible>
  ),
}

export const Default: Story = {
  render: () => (
    <Collapsible className="w-64">
      <CollapsibleTrigger>Show details</CollapsibleTrigger>
      <CollapsibleContent><p className="pt-2 text-sm">Hidden details.</p></CollapsibleContent>
    </Collapsible>
  ),
}
