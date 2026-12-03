import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const meta = {
  title: "Display & Data/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>
export default meta

type Story = StoryObj<ComponentProps<typeof Card>>


export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
          <CardHeader><CardTitle>Component</CardTitle><CardDescription>A short summary.</CardDescription></CardHeader>
          <CardContent>Card body content goes here.</CardContent>
          <CardFooter><Button variant="outline" size="sm">Action</Button></CardFooter>
        </Card>
  ),
}
