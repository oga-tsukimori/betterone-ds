"use client"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function FormDemo() {
  return (
    <FieldGroup className="w-full max-w-sm">
      <Field>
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
  )
}
