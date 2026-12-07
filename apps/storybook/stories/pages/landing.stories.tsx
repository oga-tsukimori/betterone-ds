import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Hero } from "@/components/landing/hero"
import { Nav } from "@/components/landing/nav"
import { Cta, Footer, GetStarted, Marquee, Products } from "@/components/landing/sections"

// The landing page of design.betterone.work, built from the same components as apps/docs.
// Edit the copy and show or hide sections from Controls. Use the toolbar for Light/Dark,
// English/Burmese and density.
type PageArgs = {
  showNav: boolean
  showHero: boolean
  showMarquee: boolean
  showProducts: boolean
  showGetStarted: boolean
  showCta: boolean
  showFooter: boolean
  heroBadge: string
  heroBadgeNote: string
  heroTitle: string
  heroDescription: string
  marqueeItems: string
  productsEyebrow: string
  productsTitle: string
  productsSub: string
  getStartedTitle: string
  ctaTitleBefore: string
  ctaHighlight: string
  ctaTitleAfter: string
  ctaDescription: string
  ctaPrimaryLabel: string
  ctaSecondaryLabel: string
  footerSlogan: string
  footerCopyright: string
  footerAuthor: string
}

const section = (category: string) => ({ table: { category } })

const meta = {
  title: "Pages/Landing",
  tags: ["autodocs"],
  // design.betterone.work opens in dark mode; switch the toolbar to Light to compare.
  globals: { theme: "dark" },
  parameters: {
    layout: "fullscreen",
    // Nav highlights the current section from the route.
    nextjs: { navigation: { pathname: "/" } },
  },
  args: {
    showNav: true,
    showHero: true,
    showMarquee: true,
    showProducts: true,
    showGetStarted: true,
    showCta: true,
    showFooter: true,
    heroBadge: "v2.0",
    heroBadgeNote: "Mobile tokens updated ✨",
    heroTitle: "Built for today. Designed for what’s next.",
    heroDescription:
      "BetterOne brings together design tokens, reusable components, and scalable UI patterns for products across industries.",
    marqueeItems: "Atoms, Molecules, Organisms, Light & Dark, WCAG AA, shadcn tokens, Phosphor icons, Tanker + Inter, 44px touch targets, Figma variables",
    productsEyebrow: "Three products",
    productsTitle: "One system, three real products",
    productsSub: "Every screen below is assembled only from BetterOne components and semantic tokens.",
    getStartedTitle: "Need help getting started?",
    ctaTitleBefore: "Make it",
    ctaHighlight: "better",
    ctaTitleAfter: ", once.",
    ctaDescription: "Start with the tokens, copy a component, ship a screen.",
    ctaPrimaryLabel: "Get started",
    ctaSecondaryLabel: "Open playground",
    footerSlogan: "You deserve a better solution",
    footerCopyright: "© 2026 BetterOne. All rights reserved.",
    footerAuthor: "Gaga",
  },
  argTypes: {
    showNav: { control: "boolean", ...section("Page sections") },
    showHero: { control: "boolean", ...section("Page sections") },
    showMarquee: { control: "boolean", ...section("Page sections") },
    showProducts: { control: "boolean", ...section("Page sections") },
    showGetStarted: { control: "boolean", ...section("Page sections") },
    showCta: { control: "boolean", ...section("Page sections") },
    showFooter: { control: "boolean", ...section("Page sections") },
    heroBadge: { control: "text", ...section("Hero") },
    heroBadgeNote: { control: "text", ...section("Hero") },
    heroTitle: { control: "text", ...section("Hero") },
    heroDescription: { control: "text", ...section("Hero") },
    marqueeItems: { control: "text", description: "Comma separated", ...section("Marquee") },
    productsEyebrow: { control: "text", ...section("Products") },
    productsTitle: { control: "text", ...section("Products") },
    productsSub: { control: "text", ...section("Products") },
    getStartedTitle: { control: "text", ...section("Get started") },
    ctaTitleBefore: { control: "text", ...section("Call to action") },
    ctaHighlight: { control: "text", description: "Shown in the brand mint color", ...section("Call to action") },
    ctaTitleAfter: { control: "text", ...section("Call to action") },
    ctaDescription: { control: "text", ...section("Call to action") },
    ctaPrimaryLabel: { control: "text", ...section("Call to action") },
    ctaSecondaryLabel: { control: "text", ...section("Call to action") },
    footerSlogan: { control: "text", ...section("Footer") },
    footerCopyright: { control: "text", ...section("Footer") },
    footerAuthor: { control: "text", ...section("Footer") },
  },
} satisfies Meta<PageArgs>
export default meta

type Story = StoryObj<PageArgs>

const Page = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-svh flex-1 flex-col bg-background text-foreground">{children}</div>
)

const list = (value: string) => value.split(",").map((x) => x.trim()).filter(Boolean)

// Remount a section when its copy changes, so the entrance animations replay.
const hero = (a: PageArgs) => <Hero key={`${a.heroBadge}${a.heroBadgeNote}${a.heroTitle}${a.heroDescription}`} badge={a.heroBadge} badgeNote={a.heroBadgeNote} title={a.heroTitle} description={a.heroDescription} />
const marquee = (a: PageArgs) => <Marquee key={a.marqueeItems} items={list(a.marqueeItems)} />
const products = (a: PageArgs) => <Products eyebrow={a.productsEyebrow} title={a.productsTitle} sub={a.productsSub} />
const getStarted = (a: PageArgs) => <GetStarted title={a.getStartedTitle} />
const cta = (a: PageArgs) => (
  <Cta
    titleBefore={a.ctaTitleBefore}
    highlight={a.ctaHighlight}
    titleAfter={a.ctaTitleAfter}
    description={a.ctaDescription}
    primaryLabel={a.ctaPrimaryLabel}
    secondaryLabel={a.ctaSecondaryLabel}
  />
)
const footer = (a: PageArgs) => <Footer slogan={a.footerSlogan} copyright={a.footerCopyright} author={a.footerAuthor} />

// The full page shows every control; each section story below shows only its own.
export const FullPage: Story = {
  name: "Full page",
  render: (a) => (
    <Page>
      {a.showNav ? <Nav /> : null}
      <main>
        {a.showHero ? hero(a) : null}
        {a.showMarquee ? marquee(a) : null}
        {a.showProducts ? products(a) : null}
        {a.showGetStarted ? getStarted(a) : null}
        {a.showCta ? cta(a) : null}
      </main>
      {a.showFooter ? footer(a) : null}
    </Page>
  ),
}

// The navigation has no editable content, so it shows no controls.
export const Navigation: Story = { parameters: { controls: { include: [] } }, render: () => <Page><Nav /></Page> }
export const HeroSection: Story = { name: "Hero", parameters: { controls: { include: /^hero/ } }, render: (a) => <Page>{hero(a)}</Page> }
export const MarqueeSection: Story = { name: "Marquee", parameters: { controls: { include: /^marquee/ } }, render: (a) => <Page>{marquee(a)}</Page> }
export const ProductsSection: Story = { name: "Products", parameters: { controls: { include: /^products/ } }, render: (a) => <Page>{products(a)}</Page> }
export const GetStartedSection: Story = { name: "Get started", parameters: { controls: { include: /^getStarted/ } }, render: (a) => <Page>{getStarted(a)}</Page> }
export const CtaSection: Story = { name: "Call to action", parameters: { controls: { include: /^cta/ } }, render: (a) => <Page>{cta(a)}</Page> }
export const FooterSection: Story = { name: "Footer", parameters: { controls: { include: /^footer/ } }, render: (a) => <Page>{footer(a)}</Page> }
