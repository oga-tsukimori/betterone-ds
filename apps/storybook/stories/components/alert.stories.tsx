import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const meta = {
  title: "Overlay & Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
} satisfies Meta<typeof Alert>
export default meta

type Story = StoryObj<ComponentProps<typeof Alert>>

export const Default: Story = {
  render: (args) => (
    <Alert {...args}><AlertTitle>Heads up</AlertTitle><AlertDescription>You can change this alert from the Controls panel.</AlertDescription></Alert>
  ),
}

export const Playground: StoryObj<{ variant: "default" | "destructive" | "success" | "warning" | "info"; title: string; description: string }> = {
  args: { variant: "default", title: "Heads up", description: "You can change this alert from the Controls panel." },
  argTypes: {
    variant: { control: "select", options: ["default", "destructive", "success", "warning", "info"] },
    title: { control: "text" },
    description: { control: "text" },
  },
  render: ({ title, description, ...args }) => (
    <Alert {...args} className="w-96">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  ),
}


export const Variants: Story = {
  render: () => (
    <div className="grid w-96 gap-3">
      <Alert><AlertTitle>Heads up</AlertTitle><AlertDescription>Color is only used when it carries meaning.</AlertDescription></Alert>
      <Alert variant="destructive"><AlertTitle>Something went wrong</AlertTitle><AlertDescription>Check the form and try again.</AlertDescription></Alert>
    </div>
  ),
}
