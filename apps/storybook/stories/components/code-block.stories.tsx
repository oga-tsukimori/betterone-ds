import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block"

const meta = {
  title: "Display & Data/Code Block",
  component: CodeBlock,
  tags: ["autodocs"],
} satisfies Meta<typeof CodeBlock>
export default meta

type Story = StoryObj<ComponentProps<typeof CodeBlock>>


export const Default: Story = {
  render: (args) => (
    <CodeBlock {...args} className="w-96">
          <CodeBlockHeader><CodeBlockTitle>Install</CodeBlockTitle></CodeBlockHeader>
          <CodeBlockContent>npx betterone-ds add button</CodeBlockContent>
        </CodeBlock>
  ),
}
