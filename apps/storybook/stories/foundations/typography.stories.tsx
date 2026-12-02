import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = { title: "Foundations/Typography" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const sizes = ["text-6xl", "text-5xl", "text-4xl", "text-3xl", "text-2xl", "text-xl", "text-lg", "text-base", "text-sm", "text-xs"]

export const Scale: Story = {
  render: () => (
    <div className="grid gap-3">
      {sizes.map((size) => (
        <p key={size} className={size}>
          {size} · BetterOne
        </p>
      ))}
    </div>
  ),
}

export const Families: Story = {
  render: () => (
    <div className="grid gap-4">
      <p className="font-display text-4xl">Display · Tanker</p>
      <p className="font-heading text-2xl font-semibold">Heading · Geist</p>
      <p className="font-sans">Body · Inter</p>
      <p className="font-mono text-sm">Code · Geist Mono</p>
    </div>
  ),
}

export const Burmese: Story = {
  render: () => (
    <div lang="my" className="grid w-96 gap-3">
      <p className="font-heading text-2xl font-semibold">ကုန်လက်ကျန် စီမံခန့်ခွဲမှု</p>
      <p className="text-base">ရန်ကုန်နှင့် မန္တလေးရှိ ဆိုင်များမှ နေ့စဉ်သုံး ပစ္စည်းများကို ဝယ်ယူပါ။</p>
      <p className="text-sm text-muted-foreground">ပစ္စည်းအုပ်စု ၅ ခု</p>
    </div>
  ),
}
