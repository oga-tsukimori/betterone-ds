import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { AccordionDemo } from "@/components/docs/demos"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const meta = { title: "Display & Data/Accordion" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { items: "Is it accessible?, Is it styled?, Is it themeable?", allowsMultipleExpanded: false, isDisabled: false },
  argTypes: { items: { control: "text", description: "Comma separated headings" }, allowsMultipleExpanded: { control: "boolean" }, isDisabled: { control: "boolean" } },
  render: ({ items, allowsMultipleExpanded, isDisabled }: PlaygroundArgs) => (
    <Accordion className="w-96" allowsMultipleExpanded={allowsMultipleExpanded} isDisabled={isDisabled}>
      {String(items).split(",").map((x) => x.trim()).filter(Boolean).map((t, i) => (
        <AccordionItem key={t} id={String(i)}><AccordionTrigger>{t}</AccordionTrigger><AccordionContent>Answer for "{t}".</AccordionContent></AccordionItem>
      ))}
    </Accordion>
  ),
}

export const Default: Story = {
  render: () => (
    <AccordionDemo />
  ),
}
