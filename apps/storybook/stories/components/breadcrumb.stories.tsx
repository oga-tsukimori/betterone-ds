import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { BreadcrumbDemo } from "@/components/docs/demos"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"

const meta = { title: "Navigation/Breadcrumb" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { trail: "Docs, Components, Breadcrumb" },
  argTypes: { trail: { control: "text", description: "Comma separated, last one is the current page" } },
  render: ({ trail }: PlaygroundArgs) => {
    const parts = String(trail).split(",").map((x) => x.trim()).filter(Boolean)
    return (
      <Breadcrumb>
        <BreadcrumbList>
          {parts.map((p, i) => (
            <BreadcrumbItem key={p}>{i === parts.length - 1 ? <BreadcrumbPage>{p}</BreadcrumbPage> : <BreadcrumbLink href="#">{p}</BreadcrumbLink>}</BreadcrumbItem>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    )
  },
}

export const Default: Story = {
  render: () => (
    <BreadcrumbDemo />
  ),
}
