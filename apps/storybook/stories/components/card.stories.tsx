import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const meta = { title: "Display & Data/Card" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader><CardTitle>Component</CardTitle><CardDescription>A short summary.</CardDescription></CardHeader>
      <CardContent>Card body content goes here.</CardContent>
      <CardFooter><Button variant="outline" size="sm">Action</Button></CardFooter>
    </Card>
  ),
}
