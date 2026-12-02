import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { InputOtpDemo } from "@/components/docs/demos"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

const meta = { title: "Forms & Inputs/Input OTP" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { maxLength: 6, separator: true, disabled: false },
  argTypes: { maxLength: { control: { type: "range", min: 4, max: 8, step: 1 } }, separator: { control: "boolean" }, disabled: { control: "boolean" } },
  render: ({ maxLength, separator, disabled }: PlaygroundArgs) => {
    const half = Math.ceil(maxLength / 2)
    const slots = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => <InputOTPSlot key={from + i} index={from + i} />)
    return (
      <InputOTP key={`${maxLength}-${separator}`} maxLength={maxLength} disabled={disabled} aria-label="One-time code">
        {separator ? <><InputOTPGroup>{slots(0, half)}</InputOTPGroup><InputOTPSeparator /><InputOTPGroup>{slots(half, maxLength)}</InputOTPGroup></> : <InputOTPGroup>{slots(0, maxLength)}</InputOTPGroup>}
      </InputOTP>
    )
  },
}

export const Default: Story = {
  render: () => (
    <InputOtpDemo />
  ),
}
