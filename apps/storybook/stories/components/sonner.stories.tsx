import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { SonnerDemo } from "@/components/docs/demos"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

const meta = { title: "Overlay & Feedback/Sonner" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { type: "default", message: "Order saved", description: "Order #1042 was saved.", position: "bottom-right" },
  argTypes: { type: { control: "select", options: ["default", "success", "info", "warning", "error"] }, message: { control: "text" }, description: { control: "text" }, position: { control: "select", options: ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] } },
  render: ({ type, message, description, position }: PlaygroundArgs) => (
    <>
      <Toaster position={position} />
      <Button variant="outline" onPress={() => (type === "default" ? toast(message, { description }) : toast[type as "success" | "info" | "warning" | "error"](message, { description }))}>Show toast</Button>
    </>
  ),
}

export const Default: Story = {
  render: () => (
    <SonnerDemo />
  ),
}
