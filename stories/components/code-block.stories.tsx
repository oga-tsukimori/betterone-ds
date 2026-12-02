import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block"

const meta = { title: "Display & Data/Code Block" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <CodeBlock className="w-96">
      <CodeBlockHeader><CodeBlockTitle>Install</CodeBlockTitle></CodeBlockHeader>
      <CodeBlockContent>npx betterone-ds add button</CodeBlockContent>
    </CodeBlock>
  ),
}
