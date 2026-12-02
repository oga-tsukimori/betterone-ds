import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

const meta = { title: "Forms & Inputs/Native Select" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <NativeSelect aria-label="Team">
      <NativeSelectOption value="design">Design</NativeSelectOption><NativeSelectOption value="engineering">Engineering</NativeSelectOption>
    </NativeSelect>
  ),
}
