import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const meta = { title: "Overlay & Feedback/Alert" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Variants: Story = {
  render: () => (
    <div className="grid w-96 gap-3">
      <Alert><AlertTitle>Heads up</AlertTitle><AlertDescription>Color is only used when it carries meaning.</AlertDescription></Alert>
      <Alert variant="destructive"><AlertTitle>Something went wrong</AlertTitle><AlertDescription>Check the form and try again.</AlertDescription></Alert>
    </div>
  ),
}
