import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = { title: "Navigation/Tabs" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { variant: "default", orientation: "horizontal", tabs: "Account, Team, Billing" },
  argTypes: { variant: { control: "inline-radio", options: ["default", "line"] }, orientation: { control: "inline-radio", options: ["horizontal", "vertical"] }, tabs: { control: "text", description: "Comma separated tab names" } },
  render: ({ variant, orientation, tabs }: PlaygroundArgs) => {
    const list = String(tabs).split(",").map((t) => t.trim()).filter(Boolean)
    return (
      <Tabs key={list.join()} defaultSelectedKey={list[0]} orientation={orientation} className="w-96">
        <TabsList aria-label="Settings" variant={variant}>{list.map((t) => <TabsTrigger key={t} id={t}>{t}</TabsTrigger>)}</TabsList>
        {list.map((t) => <TabsContent key={t} id={t} className="p-3">{t} content.</TabsContent>)}
      </Tabs>
    )
  },
}

export const Default: Story = {
  render: () => (
    <Tabs defaultSelectedKey="account" className="w-96">
      <TabsList aria-label="Settings"><TabsTrigger id="account">Account</TabsTrigger><TabsTrigger id="team">Team</TabsTrigger></TabsList>
      <TabsContent id="account" className="pt-3">Account settings.</TabsContent>
      <TabsContent id="team" className="pt-3">Manage your team.</TabsContent>
    </Tabs>
  ),
}
