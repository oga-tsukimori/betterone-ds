import type { Meta, StoryObj } from "@storybook/nextjs-vite"

type TypeArgs = { text: string; weight: "normal" | "medium" | "semibold" | "bold"; lang: "en" | "my" }
const meta = {
  title: "Foundations/Typography",
  args: { text: "BetterOne", weight: "normal", lang: "en" },
  argTypes: {
    text: { control: "text", description: "Sample text" },
    weight: { control: "inline-radio", options: ["normal", "medium", "semibold", "bold"], description: "Maps to --font-weight-*" },
    lang: { control: "inline-radio", options: ["en", "my"], description: "Sets lang on the sample; Burmese switches font and line height" },
  },
} satisfies Meta<TypeArgs>
export default meta
type Story = StoryObj<TypeArgs>
const weightClass = { normal: "font-normal", medium: "font-medium", semibold: "font-semibold", bold: "font-bold" } as const

const sizes = ["text-6xl", "text-5xl", "text-4xl", "text-3xl", "text-2xl", "text-xl", "text-lg", "text-base", "text-sm", "text-xs"]

export const Scale: Story = {
  render: ({ text, weight, lang }) => (
    <div lang={lang} className="grid gap-3">
      {sizes.map((size) => (
        <p key={size} className={`${size} ${weightClass[weight]}`}>
          {size} · {text}
        </p>
      ))}
    </div>
  ),
}

export const Families: Story = {
  render: ({ text, weight, lang }) => (
    <div lang={lang} className="grid gap-4">
      <p className="font-display text-4xl">Display · Tanker · {text}</p>
      <p className={`font-heading text-2xl ${weightClass[weight]}`}>Heading · Geist · {text}</p>
      <p className={`font-sans ${weightClass[weight]}`}>Body · Inter · {text}</p>
      <p className="font-mono text-sm">Code · Geist Mono · {text}</p>
    </div>
  ),
}

export const Burmese: Story = {
  args: { text: "ကုန်လက်ကျန် စီမံခန့်ခွဲမှု", lang: "my" },
  render: ({ text, weight }) => (
    <div lang="my" className="grid w-96 gap-3">
      <p className={`font-heading text-2xl ${weightClass[weight === "normal" ? "semibold" : weight]}`}>{text}</p>
      <p className="text-base">ရန်ကုန်နှင့် မန္တလေးရှိ ဆိုင်များမှ နေ့စဉ်သုံး ပစ္စည်းများကို ဝယ်ယူပါ။</p>
      <p className="text-sm text-muted-foreground">ပစ္စည်းအုပ်စု ၅ ခု</p>
    </div>
  ),
}
