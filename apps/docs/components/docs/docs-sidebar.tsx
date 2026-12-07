"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { docsNav } from "@/lib/docs-nav"

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-[65px] hidden h-[calc(100svh-65px)] w-[260px] shrink-0 flex-col gap-6 self-start overflow-y-auto border-r px-4 py-6 pb-12 pl-8 text-sm lg:flex">
      {docsNav.map((group) => (
        <div key={group.title} className="flex flex-col gap-0.5">
          <span className="mb-1 text-xs font-medium text-muted-foreground">{group.title}</span>
          {group.items.map((item) => {
            if (!item.href) {
              return (
                <span key={item.title} className="px-2 py-1 text-muted-foreground/50">
                  {item.title}
                </span>
              )
            }

            // Highlight the page the user is on.
            const active = pathname === item.href
            return (
              <Link
                key={item.title}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-2 py-1",
                  active
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </div>
      ))}
    </aside>
  )
}
