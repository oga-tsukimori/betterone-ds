import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { CarouselDemo } from "@/components/docs/demos"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const meta = { title: "Display & Data/Carousel" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { orientation: "horizontal", slides: 4 },
  argTypes: { orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }, slides: { control: { type: "range", min: 2, max: 8, step: 1 } } },
  render: ({ orientation, slides }: PlaygroundArgs) => (
    <div className="w-64 px-10 py-10">
      <Carousel key={orientation} orientation={orientation}>
        <CarouselContent className={orientation === "vertical" ? "h-48" : undefined}>
          {Array.from({ length: slides }, (_, i) => (
            <CarouselItem key={i}><div className="flex aspect-square items-center justify-center rounded-lg border bg-muted text-3xl font-semibold">{i + 1}</div></CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious /><CarouselNext />
      </Carousel>
    </div>
  ),
}

export const Default: Story = {
  render: () => (
    <CarouselDemo />
  ),
}
