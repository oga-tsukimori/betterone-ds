import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { ToggleGroupDemo } from "@/components/docs/demos"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const meta = { title: "Forms & Inputs/Toggle Group" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { options: "Left, Center, Right", selectionMode: "single", variant: "outline", size: "default", orientation: "horizontal", isDisabled: false },
  argTypes: { options: { control: "text", description: "Comma separated options" }, selectionMode: { control: "inline-radio", options: ["single", "multiple"] }, variant: { control: "inline-radio", options: ["default", "outline"] }, size: { control: "inline-radio", options: ["sm", "default", "lg"] }, orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }, isDisabled: { control: "boolean" } },
  render: ({ options, ...args }: PlaygroundArgs) => {
    const list = String(options).split(",").map((x) => x.trim()).filter(Boolean)
    return <ToggleGroup key={list.join() + args.selectionMode} aria-label="Alignment" defaultSelectedKeys={[list[0]]} {...args}>{list.map((o) => <ToggleGroupItem key={o} id={o}>{o}</ToggleGroupItem>)}</ToggleGroup>
  },
}

export const Default: Story = {
  render: () => (
    <ToggleGroupDemo />
  ),
}
