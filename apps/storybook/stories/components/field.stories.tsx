import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const meta = {
  title: "Forms & Inputs/Field",
  component: Field,
  tags: ["autodocs"],
} satisfies Meta<typeof Field>
export default meta

type Story = StoryObj<ComponentProps<typeof Field>>


export const Default: Story = {
  render: (args) => (
    <FieldGroup className="w-full max-w-sm">
          <Field {...args}>
            <FieldLabel htmlFor="form-name">Store name</FieldLabel>
            <Input id="form-name" placeholder="BetterOne Coffee" />
            <FieldDescription>Shown on receipts and the storefront.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">Contact email</FieldLabel>
            <Input id="form-email" type="email" placeholder="hello@store.com" />
          </Field>
          <Button className="self-start">Save changes</Button>
        </FieldGroup>
  ),
}
