import type { Meta, StoryObj } from "@storybook/nextjs-vite"

// Controls are free-form here, so the args are loosely typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PlaygroundArgs = Record<string, any>

import { AvatarDemo } from "@/components/docs/demos"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"

const meta = { title: "Display & Data/Avatar" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Playground: StoryObj = {
  args: { size: "default", initials: "AB", group: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "default", "lg"] }, initials: { control: "text" }, group: { control: "boolean", description: "Show as a group of three" } },
  render: ({ size, initials, group }: PlaygroundArgs) =>
    group ? (
      <AvatarGroup>{[initials, "CD", "EF"].map((i) => <Avatar key={i} size={size}><AvatarFallback>{i}</AvatarFallback></Avatar>)}</AvatarGroup>
    ) : (
      <Avatar size={size}><AvatarFallback>{initials}</AvatarFallback></Avatar>
    ),
}

export const Default: Story = {
  render: () => (
    <AvatarDemo />
  ),
}
