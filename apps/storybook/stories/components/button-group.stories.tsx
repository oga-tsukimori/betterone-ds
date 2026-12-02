import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

const meta = { title: "Forms & Inputs/Button Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { orientation: "horizontal", variant: "outline", size: "default", labels: "Day, Week, Month" },
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    variant: { control: "select", options: ["default", "secondary", "outline", "ghost", "destructive"] },
    size: { control: "select", options: ["default", "xs", "sm", "lg"] },
    labels: { control: "text", description: "Comma separated button labels" },
  },
  render: ({ labels, variant, size, ...args }: PlaygroundArgs) => (
    <ButtonGroup {...args}>
      {String(labels).split(",").map((l) => l.trim()).filter(Boolean).map((l) => <Button key={l} variant={variant} size={size}>{l}</Button>)}
    </ButtonGroup>
  ),
}

export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Day</Button><Button variant="outline">Week</Button><Button variant="outline">Month</Button>
    </ButtonGroup>
  ),
}
