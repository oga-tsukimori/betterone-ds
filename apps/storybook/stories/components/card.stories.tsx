import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const meta = { title: "Display & Data/Card" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { size: "default", title: "Component", description: "A short summary.", body: "Card body content goes here.", action: "Action" },
  argTypes: { size: { control: "select", options: ["default", "sm"] }, title: { control: "text" }, description: { control: "text" }, body: { control: "text" }, action: { control: "text" } },
  render: ({ title, description, body, action, size }: PlaygroundArgs) => (
    <Card className="w-80" size={size}>
      <CardHeader><CardTitle>{title}</CardTitle><CardDescription>{description}</CardDescription></CardHeader>
      <CardContent>{body}</CardContent>
      <CardFooter><Button variant="outline" size="sm">{action}</Button></CardFooter>
    </Card>
  ),
}

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader><CardTitle>Component</CardTitle><CardDescription>A short summary.</CardDescription></CardHeader>
      <CardContent>Card body content goes here.</CardContent>
      <CardFooter><Button variant="outline" size="sm">Action</Button></CardFooter>
    </Card>
  ),
}
