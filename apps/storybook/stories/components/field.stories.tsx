import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { FormDemo } from "@/components/docs/demos"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const meta = { title: "Forms & Inputs/Field" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { label: "Store name", description: "Shown on receipts and the storefront.", placeholder: "BetterOne Coffee", isInvalid: false, isDisabled: false },
  argTypes: { label: { control: "text" }, description: { control: "text" }, placeholder: { control: "text" }, isInvalid: { control: "boolean" }, isDisabled: { control: "boolean" } },
  render: ({ label, description, placeholder, isInvalid, isDisabled }: PlaygroundArgs) => (
    <FieldGroup className="w-80">
      <Field>
        <FieldLabel htmlFor="pg-field">{label}</FieldLabel>
        <Input id="pg-field" placeholder={placeholder} aria-invalid={isInvalid} disabled={isDisabled} />
        <FieldDescription>{description}</FieldDescription>
      </Field>
      <Button className="self-start">Save changes</Button>
    </FieldGroup>
  ),
}

export const Default: Story = {
  render: () => (
    <FormDemo />
  ),
}
