import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { LabelDemo } from "@/components/docs/demos"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = { title: "Forms & Inputs/Label" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { text: "Email", placeholder: "you@store.com" },
  argTypes: { text: { control: "text" }, placeholder: { control: "text" } },
  render: ({ text, placeholder }: PlaygroundArgs) => (
    <div className="flex w-72 flex-col gap-2"><Label htmlFor="pg-input">{text}</Label><Input id="pg-input" placeholder={placeholder} /></div>
  ),
}

export const Default: Story = {
  render: () => (
    <LabelDemo />
  ),
}
