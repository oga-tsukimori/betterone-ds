import type { Meta, StoryObj } from "@storybook/nextjs-vite"


import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

const meta = {
  title: "Forms & Inputs/Input OTP",
  component: InputOTP,
  tags: ["autodocs"],
} satisfies Meta<typeof InputOTP>
export default meta

// InputOTP's props are a union, so the story declares the one arg it uses.
type Story = StoryObj<{ maxLength: number; disabled: boolean }>


export const Default: Story = {
  render: ({ maxLength = 6, disabled }) => (
    <InputOTP maxLength={maxLength} disabled={disabled} aria-label="One-time code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
  ),
}
