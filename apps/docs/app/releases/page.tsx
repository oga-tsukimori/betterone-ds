import type { Metadata } from "next"

import { DocsHeader } from "@/components/docs/docs-header"
import { Badge } from "@/components/ui/badge"
import { LinkButton } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "New releases — BetterOne",
  description: "What is new in the BetterOne design system.",
}

const RELEASES = [
  {
    version: "v2.0",
    date: "December 2026",
    title: "Now ready for mobile",
    intro: "BetterOne now works comfortably on phones and tablets, not only on desktop screens.",
    updates: [
      {
        title: "Mobile tokens updated",
        text: "On screens narrower than a large desktop, controls grow from 32, 36 and 40px to 40, 44 and 48px, so they are easier to tap. You don't need to change your code.",
      },
      {
        title: "Three densities",
        text: "Choose compact for data-heavy screens, default for everyday work, or touch for POS terminals and tablets. Set data-density on a page or on one section.",
      },
      {
        title: "Mobile and tablet layouts",
        text: "This site now adapts to small screens, with a hamburger menu. Long file names scroll by themselves instead of being cut off.",
      },
      {
        title: "Storybook",
        text: "Try components and tokens in the browser, change their settings with Controls, and watch events in Actions.",
      },
      {
        title: "Burmese typography",
        text: "Shared type settings give Burmese text the right font and spacing.",
      },
      {
        title: "Easier to share",
        text: "Components, docs and Storybook now live in one repository. Installing a component also installs the BetterOne versions of the components it depends on.",
      },
    ],
  },
  {
    version: "v1.0",
    date: "November 2026",
    title: "The foundation",
    intro: "The first version of the shared design language.",
    updates: [
      { title: "Tokens matched to Figma", text: "Colors, sizes and spacing in light and dark themes." },
      { title: "Component library", text: "Core building blocks with Phosphor icons." },
      { title: "Documentation and playground", text: "Searchable docs, and a place to try themes." },
      { title: "Registry", text: "Copy components into your own project and adapt them." },
    ],
  },
]

export default function ReleasesPage() {
  return (
    <>
      <DocsHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 md:py-16">
        <h1 className="font-display text-4xl md:text-5xl">New releases</h1>
        <p className="mt-3 text-muted-foreground">What changed in the BetterOne design system, in plain words.</p>

        {RELEASES.map((release) => (
          <section key={release.version} className="mt-12" aria-labelledby={release.version}>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>{release.version}</Badge>
              <span className="text-sm text-muted-foreground">{release.date}</span>
            </div>
            <h2 id={release.version} className="mt-3 text-2xl font-semibold">{release.title}</h2>
            <p className="mt-2 text-muted-foreground">{release.intro}</p>
            <div className="mt-6 grid gap-3">
              {release.updates.map((update) => (
                <Card key={update.title}>
                  <CardHeader>
                    <CardTitle>{update.title}</CardTitle>
                    <CardDescription>{update.text}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <Card className="mt-12">
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <span>See the new sizes and themes for yourself.</span>
            <LinkButton href="/playground">Open playground</LinkButton>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
