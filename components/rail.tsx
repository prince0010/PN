import { BriefcaseBusiness, FileUser, Mail, MapPin, PanelLeft, type LucideIcon } from "lucide-react"
import { Logo } from "@/components/logo"
import { RailNav } from "@/components/rail-nav"
import { StackIcon } from "@/components/stack-chips"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile } from "@/lib/data"
import { cn, treeRow } from "@/lib/utils"

function SectionHeader({ children }: { children: React.ReactNode }) {
  return <p className="px-5 text-xs font-semibold text-muted-foreground">{children}</p>
}

const linkIcons: Record<string, LucideIcon> = { LinkedIn: BriefcaseBusiness, Resume: FileUser, Email: Mail }

// Sidebar styled after Safari's: window controls, identity, page list, links.
export function Rail() {
  const links = [...profile.links, { label: "Email", href: `mailto:${profile.email}` }]
  return (
    <aside className="flex flex-col border-b bg-card lg:sticky lg:top-0 lg:h-svh lg:border-r lg:border-b-0">
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <PanelLeft aria-hidden className="ml-3 size-4 text-muted-foreground" />
        <ThemeToggle className="ml-auto size-7 rounded-md border-0 bg-transparent shadow-none" />
      </div>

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

      <div className="mt-6 mb-6 lg:mt-auto">
        <SectionHeader>Links</SectionHeader>
        <ul className="mt-1 space-y-0.5">
          {links.map((l) => {
            const external = l.href.startsWith("http")
            const placeholder = l.href === "#"
            const Icon = linkIcons[l.label]
            return (
              <li key={l.label}>
                <a
                  href={l.href}
                  // only real web links open a new tab; mailto and "#" would leave a blank one
                  {...(external && { target: "_blank", rel: "noreferrer" })}
                  aria-disabled={placeholder || undefined}
                  className={cn(treeRow, placeholder && "pointer-events-none opacity-50")}
                >
                  {Icon ? <Icon className="size-4 shrink-0 text-signal" /> : <StackIcon name={l.label} />}
                  <span className="truncate">{l.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
