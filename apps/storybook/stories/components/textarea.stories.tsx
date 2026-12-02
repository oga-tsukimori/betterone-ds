import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { TextareaDemo } from "@/components/docs/demos"
import { Textarea } from "@/components/ui/textarea"

const meta = { title: "Forms & Inputs/Textarea" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { placeholder: "Write something", disabled: false },
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    "aria-invalid": { control: "boolean" },
  },
  render: (args) => <div className="w-72"><Textarea aria-label="Playground textarea" {...args} /></div>,
}


export const Default: Story = {
  render: () => (
    <TextareaDemo />
  ),
}
