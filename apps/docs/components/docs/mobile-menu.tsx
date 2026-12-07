"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FigmaLogo, List } from "@phosphor-icons/react"

import { activeTab, LINKS } from "@/components/landing/nav"
import { Button, LinkButton } from "@/components/ui/button"
import { Sheet, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { docsNav } from "@/lib/docs-nav"
import { cn } from "@/lib/utils"

const itemClass = (active: boolean) =>
  cn(
    "flex min-h-(--size-control-md) items-center rounded-md px-3 text-sm",
    active ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
  )

// Hamburger menu for phones and tablets: the main links, then every docs page.
export function MobileMenu({ className }: { className?: string }) {
  const pathname = usePathname()
  const tab = activeTab(pathname)
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)

  return (
    <SheetTrigger isOpen={open} onOpenChange={setOpen}>
      <Button variant="ghost" size="icon" aria-label="Open menu" className={cn("lg:hidden", className)}>
        <List weight="bold" />
      </Button>
      <Sheet side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-3 pb-6" data-lenis-prevent>
          <nav aria-label="Main" className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link key={link.label} href={link.href} onClick={close} className={itemClass(tab === link.label)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Docs pages" className="flex flex-col gap-4 border-t pt-4">
            {docsNav.map((group) => (
              <div key={group.title} className="flex flex-col gap-1">
                <span className="px-3 text-xs font-medium text-muted-foreground">{group.title}</span>
                {group.items.map((item) =>
                  item.href ? (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={close}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={itemClass(pathname === item.href)}
                    >
                      {item.title}
                    </Link>
                  ) : null
                )}
              </div>
            ))}
          </nav>
          <LinkButton href="https://www.figma.com/design/nQmaPvh4NuFPUl6kmfTYFm/Gaga_DS" target="_blank" variant="outline">
            <FigmaLogo /> Figma file
          </LinkButton>
        </div>
      </Sheet>
    </SheetTrigger>
  )
}
