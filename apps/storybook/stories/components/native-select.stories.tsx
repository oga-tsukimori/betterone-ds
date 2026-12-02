import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

const meta = { title: "Forms & Inputs/Native Select" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { size: "default", options: "Design, Engineering, Support", disabled: false },
  argTypes: { size: { control: "select", options: ["default", "sm"] }, options: { control: "text", description: "Comma separated options" }, disabled: { control: "boolean" } },
  render: ({ options, ...args }: PlaygroundArgs) => (
    <NativeSelect aria-label="Team" {...args}>
      {String(options).split(",").map((o) => o.trim()).filter(Boolean).map((o) => <NativeSelectOption key={o} value={o.toLowerCase()}>{o}</NativeSelectOption>)}
    </NativeSelect>
  ),
}

export const Default: Story = {
  render: () => (
    <NativeSelect aria-label="Team">
      <NativeSelectOption value="design">Design</NativeSelectOption><NativeSelectOption value="engineering">Engineering</NativeSelectOption>
    </NativeSelect>
  ),
}
