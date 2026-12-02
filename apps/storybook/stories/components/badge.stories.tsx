import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Badge } from "@/components/ui/badge"

const meta = { title: "Display & Data/Badge" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { children: "Badge", variant: "default" },
  argTypes: {
    children: { control: "text" },
    variant: { control: "select", options: ["default", "secondary", "destructive", "success", "warning", "info", "outline", "ghost", "link"] },
  },
  render: (args) => <Badge {...args} />,
}


export const Variants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>Default</Badge><Badge variant="secondary">Secondary</Badge><Badge variant="outline">Outline</Badge><Badge variant="destructive">Error</Badge><Badge variant="success">Success</Badge>
    </div>
  ),
}
