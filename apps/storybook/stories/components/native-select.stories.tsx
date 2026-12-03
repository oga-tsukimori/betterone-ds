import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

const meta = {
  title: "Forms & Inputs/Native Select",
  component: NativeSelect,
  tags: ["autodocs"],
} satisfies Meta<typeof NativeSelect>
export default meta

type Story = StoryObj<ComponentProps<typeof NativeSelect>>


export const Default: Story = {
  render: (args) => (
    <NativeSelect {...args} aria-label="Team">
          <NativeSelectOption value="design">Design</NativeSelectOption><NativeSelectOption value="engineering">Engineering</NativeSelectOption>
        </NativeSelect>
  ),
}
