import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ComponentProps } from "react"


import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const meta = {
  title: "Display & Data/Carousel",
  component: Carousel,
  tags: ["autodocs"],
} satisfies Meta<typeof Carousel>
export default meta

type Story = StoryObj<ComponentProps<typeof Carousel>>


export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-xs px-10">
          <Carousel {...args}>
            <CarouselContent>
              {[1, 2, 3].map((n) => (
                <CarouselItem key={n}>
                  <div className="flex aspect-square items-center justify-center rounded-lg border bg-muted text-3xl font-semibold">{n}</div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
  ),
}
