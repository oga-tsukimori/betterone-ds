import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const meta = {
  title: "Display & Data/Accordion",
  component: Accordion,
  tags: ["autodocs"],
} satisfies Meta<typeof Accordion>
export default meta

type Story = StoryObj<ComponentProps<typeof Accordion>>


export const Default: Story = {
  render: (args) => (
    <Accordion {...args} className="w-full max-w-sm">
          <AccordionItem id="a"><AccordionTrigger>Is it accessible?</AccordionTrigger><AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent></AccordionItem>
          <AccordionItem id="b"><AccordionTrigger>Is it styled?</AccordionTrigger><AccordionContent>Yes. It uses the semantic tokens.</AccordionContent></AccordionItem>
        </Accordion>
  ),
}
