import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const meta = { title: "Forms & Inputs/Combobox" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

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
