import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Hero } from "@/components/landing/hero"
import { Nav } from "@/components/landing/nav"
import { Cta, Footer, GetStarted, Marquee, Products } from "@/components/landing/sections"

// The landing page of design.betterone.work, built from the same components as apps/docs.
// Use the toolbar to check it in Light/Dark, English/Burmese and each density.
const meta = {
  title: "Pages/Landing",
  tags: ["autodocs"],
  // design.betterone.work opens in dark mode; switch the toolbar to Light to compare.
  globals: { theme: "dark" },
  parameters: {
    layout: "fullscreen",
    // Nav highlights the current section from the route.
    nextjs: { navigation: { pathname: "/" } },
    controls: { disable: true },
  },
} satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

const Page = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-svh flex-1 flex-col bg-background text-foreground">{children}</div>
)

export const FullPage: Story = {
  name: "Full page",
  render: () => (
    <Page>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Products />
        <GetStarted />
        <Cta />
      </main>
      <Footer />
    </Page>
  ),
}

export const Navigation: Story = { render: () => <Page><Nav /></Page> }
export const HeroSection: Story = { name: "Hero", render: () => <Page><Hero /></Page> }
export const MarqueeSection: Story = { name: "Marquee", render: () => <Page><Marquee /></Page> }
export const ProductsSection: Story = { name: "Products", render: () => <Page><Products /></Page> }
export const GetStartedSection: Story = { name: "Get started", render: () => <Page><GetStarted /></Page> }
export const CtaSection: Story = { name: "Call to action", render: () => <Page><Cta /></Page> }
export const FooterSection: Story = { name: "Footer", render: () => <Page><Footer /></Page> }
