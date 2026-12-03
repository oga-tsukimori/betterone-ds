"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function AccordionDemo() {
  return (
    <Accordion className="w-full max-w-sm">
      <AccordionItem id="a"><AccordionTrigger>Is it accessible?</AccordionTrigger><AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent></AccordionItem>
      <AccordionItem id="b"><AccordionTrigger>Is it styled?</AccordionTrigger><AccordionContent>Yes. It uses the semantic tokens.</AccordionContent></AccordionItem>
    </Accordion>
  )
}
