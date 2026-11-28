"use client"

import { FolderKanban, House, Layers, Route, Send, UserRound, type LucideIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { nav } from "@/lib/data"
import { cn, treeRow } from "@/lib/utils"

const pageIcons: Record<string, LucideIcon> = {
  "/": House,
  "/about": UserRound,
  "/projects": FolderKanban,
  "/stack": Layers,
  "/journey": Route,
  "/#contact": Send,
}

// Page list in the style of Safari's sidebar; highlights the current route.
export function RailNav({ header }: { header: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <nav className="mt-6 hidden lg:block">
      {header}
      <ul className="mt-1 space-y-0.5">
        {nav.map((item) => {
          const Icon = pageIcons[item.href] ?? House
          const current = item.href === pathname
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(treeRow, current && "bg-muted font-medium text-foreground")}
              >
                <Icon className="size-4 shrink-0 text-signal" /> {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
