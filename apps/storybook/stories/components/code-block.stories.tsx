import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block"

const meta = { title: "Display & Data/Code Block" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { size: "default", title: "Install", code: "npx betterone-ds add button" },
  argTypes: { size: { control: "select", options: ["default", "sm"] }, title: { control: "text" }, code: { control: "text" } },
  render: ({ title, code, size }: PlaygroundArgs) => (
    <CodeBlock className="w-96" size={size}>
      <CodeBlockHeader><CodeBlockTitle>{title}</CodeBlockTitle></CodeBlockHeader>
      <CodeBlockContent>{code}</CodeBlockContent>
    </CodeBlock>
  ),
}

export const Default: Story = {
  render: () => (
    <CodeBlock className="w-96">
      <CodeBlockHeader><CodeBlockTitle>Install</CodeBlockTitle></CodeBlockHeader>
      <CodeBlockContent>npx betterone-ds add button</CodeBlockContent>
    </CodeBlock>
  ),
}
