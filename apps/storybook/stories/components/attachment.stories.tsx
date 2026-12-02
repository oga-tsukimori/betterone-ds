import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { File } from "@phosphor-icons/react"

const meta = { title: "Display & Data/Attachment" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { title: "invoice.pdf", description: "120 KB", size: "default", orientation: "horizontal" },
  argTypes: { title: { control: "text" }, description: { control: "text" }, size: { control: "select", options: ["default", "sm", "xs"] }, orientation: { control: "select", options: ["horizontal", "vertical"] } },
  render: ({ title, description, ...args }: PlaygroundArgs) => (
    <Attachment {...args}>
      <AttachmentMedia><File /></AttachmentMedia>
      <AttachmentContent><AttachmentTitle>{title}</AttachmentTitle><AttachmentDescription>{description}</AttachmentDescription></AttachmentContent>
    </Attachment>
  ),
}

export const Default: Story = {
  render: () => (
    <Attachment>
      <AttachmentMedia><File /></AttachmentMedia>
      <AttachmentContent><AttachmentTitle>invoice.pdf</AttachmentTitle><AttachmentDescription>120 KB</AttachmentDescription></AttachmentContent>
    </Attachment>
  ),
}
