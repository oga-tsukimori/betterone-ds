import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { MenubarDemo } from "@/components/docs/demos"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar"

const meta = { title: "Navigation/Menubar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { menus: "File, Edit, View", items: "New order, Print receipt, Close shift" },
  argTypes: { menus: { control: "text", description: "Comma separated menu names" }, items: { control: "text", description: "Comma separated items shown in every menu" } },
  render: ({ menus, items }: PlaygroundArgs) => (
    <Menubar>
      {String(menus).split(",").map((x) => x.trim()).filter(Boolean).map((m) => (
        <MenubarMenu key={m}>
          <MenubarTrigger>{m}</MenubarTrigger>
          <MenubarContent aria-label={m}>{String(items).split(",").map((x) => x.trim()).filter(Boolean).map((i) => <MenubarItem key={i} id={i}>{i}</MenubarItem>)}<MenubarSeparator /><MenubarItem id="more">More…</MenubarItem></MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  ),
}

export const Default: Story = {
  render: () => (
    <MenubarDemo />
  ),
}
