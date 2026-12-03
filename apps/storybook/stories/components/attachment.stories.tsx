import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { File } from "@phosphor-icons/react"

const meta = {
  title: "Display & Data/Attachment",
  component: Attachment,
  tags: ["autodocs"],
} satisfies Meta<typeof Attachment>
export default meta

type Story = StoryObj<ComponentProps<typeof Attachment>>


export const Default: Story = {
  render: (args) => (
    <Attachment {...args}>
          <AttachmentMedia><File /></AttachmentMedia>
          <AttachmentContent><AttachmentTitle>invoice.pdf</AttachmentTitle><AttachmentDescription>120 KB</AttachmentDescription></AttachmentContent>
        </Attachment>
  ),
}
