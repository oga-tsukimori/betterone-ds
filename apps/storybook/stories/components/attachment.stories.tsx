import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { File } from "@phosphor-icons/react"

const meta = { title: "Display & Data/Attachment" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Attachment>
      <AttachmentMedia><File /></AttachmentMedia>
      <AttachmentContent><AttachmentTitle>invoice.pdf</AttachmentTitle><AttachmentDescription>120 KB</AttachmentDescription></AttachmentContent>
    </Attachment>
  ),
}
