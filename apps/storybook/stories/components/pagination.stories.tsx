import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { PaginationDemo } from "@/components/docs/demos"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

const meta = { title: "Navigation/Pagination" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { pages: 5, current: 2 },
  argTypes: { pages: { control: { type: "range", min: 2, max: 9, step: 1 } }, current: { control: { type: "range", min: 1, max: 9, step: 1 } } },
  render: ({ pages, current }: PlaygroundArgs) => (
    <Pagination><PaginationContent>
      <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
      {Array.from({ length: pages }, (_, i) => <PaginationItem key={i}><PaginationLink href="#" isActive={i + 1 === current}>{i + 1}</PaginationLink></PaginationItem>)}
      <PaginationItem><PaginationNext href="#" /></PaginationItem>
    </PaginationContent></Pagination>
  ),
}

export const Default: Story = {
  render: () => (
    <PaginationDemo />
  ),
}
