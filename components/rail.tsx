"use client"

import { FileUser, Mail, MapPin, PanelLeft, type LucideIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { Logo } from "@/components/logo"
import { RailNav } from "@/components/rail-nav"
import { StackIcon } from "@/components/stack-chips"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile } from "@/lib/data"
import { cn, treeRow } from "@/lib/utils"

function SectionHeader({ children }: { children: React.ReactNode }) {
  return <p className="px-5 text-xs font-semibold text-muted-foreground">{children}</p>
}

const linkIcons: Record<string, LucideIcon> = { Resume: FileUser, Email: Mail }

// Icon for a profile link; also used by the home hero, where the links sit on small screens.
export function LinkIcon({ label }: { label: string }) {
  const Icon = linkIcons[label]
  return Icon ? <Icon className="size-4 shrink-0 text-signal" /> : <StackIcon name={label} />
}

// Sidebar styled after Safari's: window controls, identity, page list, links.
// Below lg it collapses to a sticky top bar; the sidebar button drops the rest down as a panel.
export function Rail() {
  const [open, setOpen] = useState(false)
  const links = [...profile.links, { label: "Email", href: `mailto:${profile.email}` }]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <aside className="sticky top-0 z-40 flex flex-col border-b bg-card lg:h-svh lg:border-r lg:border-b-0">
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="rail-panel"
          aria-label={open ? "Close sidebar" : "Open sidebar"}
          className="ml-1 grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
        >
          <PanelLeft className="size-4" />
        </button>
        <PanelLeft aria-hidden className="ml-3 hidden size-4 text-muted-foreground lg:block" />
        <span className="truncate font-heading font-extrabold lg:hidden">{profile.name}</span>
        <ThemeToggle className="ml-auto size-7 shrink-0 rounded-md border-0 bg-transparent shadow-none" />
      </div>

      {/* tap outside the open panel to close it */}
      {open && <div aria-hidden className="fixed inset-0 top-[53px] -z-10 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      <div
        id="rail-panel"
        // following any link inside closes the panel
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        className={cn(
          "absolute inset-x-0 top-full max-h-[calc(100svh-53px)] flex-col overflow-y-auto border-b bg-card pb-4 shadow-lg",
          "lg:static lg:pb-0 lg:flex lg:max-h-none lg:flex-1 lg:overflow-visible lg:border-b-0 lg:shadow-none",
          open ? "flex" : "hidden"
        )}
      >
        <div className="flex items-center gap-3 px-5 pt-4">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-signal text-signal-foreground">
            <Logo className="size-8" accent="var(--primary)" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate font-heading text-lg leading-tight font-extrabold tracking-tight">{profile.name}</h2>
            <p className="truncate text-sm text-muted-foreground">{profile.role}</p>
          </div>
        </div>

        <div className="mt-4 space-y-1.5 px-5 text-sm">
          <p className="flex items-start gap-2">
            <span className="relative mt-1.5 flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            {profile.location}
          </p>
        </div>

        <RailNav header={<SectionHeader>Pages</SectionHeader>} />

        {/* below lg the links sit beside "Let's talk" on the home page instead */}
        <div className="mt-6 mb-6 hidden lg:mt-auto lg:block">
          <SectionHeader>Links</SectionHeader>
          <ul className="mt-1 space-y-0.5">
            {links.map((l) => {
              const external = l.href.startsWith("http")
              const placeholder = l.href === "#"
              return (
                <li key={l.label}>
                  <a
                    href={l.href}
                    // only real web links open a new tab; mailto and "#" would leave a blank one
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    aria-disabled={placeholder || undefined}
                    className={cn(treeRow, placeholder && "pointer-events-none opacity-50")}
                  >
                    <LinkIcon label={l.label} />
                    <span className="truncate">{l.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </aside>
  )
}
