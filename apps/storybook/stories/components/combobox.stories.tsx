import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const meta = { title: "Forms & Inputs/Combobox" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { placeholder: "Search products", items: "Coffee, Tea, Juice, Milk", isDisabled: false },
  argTypes: { placeholder: { control: "text" }, items: { control: "text", description: "Comma separated options" }, isDisabled: { control: "boolean" } },
  render: ({ placeholder, items, isDisabled }: PlaygroundArgs) => (
    <Combobox aria-label="Product" className="w-56" isDisabled={isDisabled}>
      <ComboboxInput placeholder={placeholder} />
      <ComboboxContent><ComboboxList>
        {String(items).split(",").map((i) => i.trim()).filter(Boolean).map((i) => <ComboboxItem key={i} id={i.toLowerCase()}>{i}</ComboboxItem>)}
      </ComboboxList></ComboboxContent>
    </Combobox>
  ),
}

export const Default: Story = {
  render: () => (
    <Combobox aria-label="Product" className="w-56">
      <ComboboxInput placeholder="Search products" />
      <ComboboxContent><ComboboxList>
        <ComboboxItem id="coffee">Coffee</ComboboxItem><ComboboxItem id="tea">Tea</ComboboxItem><ComboboxItem id="juice">Juice</ComboboxItem>
      </ComboboxList></ComboboxContent>
    </Combobox>
  ),
}
