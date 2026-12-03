import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const meta = {
  title: "Forms & Inputs/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  // Combobox is a re-export of the React Aria ComboBox, so its props are listed here by hand.
  argTypes: {
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    isRequired: { control: "boolean" },
    isInvalid: { control: "boolean" },
    allowsCustomValue: { control: "boolean" },
    allowsEmptyCollection: { control: "boolean" },
    menuTrigger: { control: "inline-radio", options: ["focus", "input", "manual"] },
    defaultInputValue: { control: "text" },
    // Event handlers; they log to the Actions tab.
    onSelectionChange: { control: false },
    onInputChange: { control: false },
    onOpenChange: { control: false },
    onFocus: { control: false },
    onBlur: { control: false },
    onFocusChange: { control: false },
  },
} satisfies Meta<ComponentProps<typeof Combobox>>
export default meta

type Story = StoryObj<ComponentProps<typeof Combobox>>


export const Default: Story = {
  render: (args) => (
    <Combobox {...args} aria-label="Product" className="w-56">
          <ComboboxInput placeholder="Search products" />
          <ComboboxContent><ComboboxList>
            <ComboboxItem id="coffee">Coffee</ComboboxItem><ComboboxItem id="tea">Tea</ComboboxItem><ComboboxItem id="juice">Juice</ComboboxItem>
          </ComboboxList></ComboboxContent>
        </Combobox>
  ),
}
