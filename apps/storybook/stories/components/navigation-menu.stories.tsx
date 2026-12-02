import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { NavigationMenuDemo } from "@/components/docs/demos"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"

const meta = { title: "Navigation/Navigation Menu" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { links: "Foundations, Components, Patterns, Playground", active: "Components" },
  argTypes: { links: { control: "text", description: "Comma separated links" }, active: { control: "text" } },
  render: ({ links, active }: PlaygroundArgs) => (
    <NavigationMenu aria-label="Main"><NavigationMenuList>{String(links).split(",").map((x) => x.trim()).filter(Boolean).map((l) => <NavigationMenuItem key={l}><NavigationMenuLink href="#" isActive={l === active}>{l}</NavigationMenuLink></NavigationMenuItem>)}</NavigationMenuList></NavigationMenu>
  ),
}

export const Default: Story = {
  render: () => (
    <NavigationMenuDemo />
  ),
}
