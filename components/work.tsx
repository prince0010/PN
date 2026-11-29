import { Globe, Hourglass, Monitor, Smartphone, type LucideIcon } from "lucide-react"
import { Kicker } from "@/components/kicker"
import { Phone } from "@/components/phone"
import { ScreenshotPreview } from "@/components/screenshot-preview"
import { Badge } from "@/components/ui/badge"
import { WindowDots } from "@/components/window-dots"
import { cn } from "@/lib/utils"
import { archive, projectOrder, projects } from "@/lib/data"

type CardProject = {
  slug: string
  title: string
  kind: string
  summary: string
  year?: string
  points?: string[]
  stack?: string[]
  image?: string
  phones?: string[]
  href?: string
  images?: string[]
}

// Icon by project kind, in place of a list number.
const kindIcons: Record<string, LucideIcon> = { "Web app": Globe, "Mobile app": Smartphone, "Desktop app": Monitor }

function Points({ points, className }: { points: string[]; className: string }) {
  return (
    <ul className={className}>
      {points.map((pt) => (
        <li key={pt} className="flex gap-3 text-sm">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
          {pt}
        </li>
      ))}
    </ul>
  )
}

function StackBadges({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((s) => (
        <Badge key={s} variant="secondary" className="font-mono">
          {s}
        </Badge>
      ))}
    </div>
  )
}

function ProjectLink({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn("inline-block font-mono text-sm text-signal hover:underline", className)}
    >
      {href.includes("github.com") ? "View source" : "Visit site"} ↗
    </a>
  )
}

// Right-hand side of the screenshot modal.
function ProjectDetails({ p }: { p: CardProject }) {
  return (
    <div className="space-y-4 pr-8">
      <div>
        <p className="font-mono text-xs text-muted-foreground">
          ~/projects/{p.slug}
          {p.year && ` · ${p.year}`}
        </p>
        <h3 className="mt-1 font-heading text-2xl font-extrabold tracking-tight">{p.title}</h3>
        <Badge variant="outline" className="mt-2 font-mono">
          {p.kind}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">{p.summary}</p>
      {p.points && <Points points={p.points} className="space-y-2" />}
      {p.stack && <StackBadges stack={p.stack} />}
      {p.href && <ProjectLink href={p.href} />}
    </div>
  )
}

function ProjectCard({ p }: { p: CardProject }) {
  const KindIcon = kindIcons[p.kind] ?? Hourglass
  const phoneStack = p.phones && (
    // first screenshot in front, the rest tucked behind it to the right; they fan out on card hover
    <div className="flex items-start justify-center py-4">
      {p.phones.map((src, i) => (
        <Phone
          key={src}
          src={src}
          alt={`${p.title} screen ${i + 1}`}
          className={cn(
            "w-36 sm:w-44",
            i === 0
              ? "z-10 -rotate-3 group-hover:-translate-x-3 group-hover:-rotate-6"
              : "mt-6 -ml-24 rotate-6 group-hover:translate-x-3 group-hover:rotate-12"
          )}
        />
      ))}
    </div>
  )
  // with phones, the phone stack is the thumbnail and `images` only fills the preview
  const shot = p.image ?? p.images?.[0]
  return (
    <article
      id={p.slug}
      className="group scroll-mt-8 overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex items-center gap-2 border-b bg-muted/50 px-4 py-2.5 font-mono text-xs text-muted-foreground">
        <WindowDots />
        <span className="ml-2">~/projects/{p.slug}</span>
        {p.year && <span className="ml-auto">{p.year}</span>}
      </div>
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_1.1fr] md:p-8">
        <div>
          <span className="grid size-14 place-items-center rounded-2xl border bg-muted/50 text-muted-foreground transition-all duration-300 group-hover:-rotate-6 group-hover:border-signal group-hover:text-signal">
            <KindIcon className="size-7" />
          </span>
          <h3 className="mt-2 font-heading text-3xl font-extrabold tracking-tight">{p.title}</h3>
          <Badge variant="outline" className="mt-3 font-mono">
            {p.kind}
          </Badge>
          <p className="mt-4 text-muted-foreground">{p.summary}</p>
          {p.href && <ProjectLink href={p.href} className="mt-4" />}
        </div>
        <div className="flex flex-col justify-between gap-6">
          {/* points and stack live in the preview modal when there is a screenshot */}
          {shot ? (
            <ScreenshotPreview
              id={`shot-${p.slug}`}
              src={shot}
              gallery={p.images}
              alt={`${p.title} screenshot`}
              details={<ProjectDetails p={p} />}
              trigger={phoneStack}
            />
          ) : (
            <>
              {phoneStack}
              {p.points && <Points points={p.points} className="space-y-3" />}
              {p.stack && <StackBadges stack={p.stack} />}
            </>
          )}
        </div>
      </div>
    </article>
  )
}

const all: CardProject[] = [...projects, ...archive]
const ordered = projectOrder.flatMap((slug) => all.filter((p) => p.slug === slug))
// a project missing from projectOrder would silently vanish from the page
const unlisted = all.filter((p) => !projectOrder.includes(p.slug))
if (unlisted.length) throw new Error(`Add to projectOrder: ${unlisted.map((p) => p.slug).join(", ")}`)

export function Work() {
  return (
    <section id="work" className="scroll-mt-8 space-y-6">
      <Kicker>Projects</Kicker>
      <div className="grid gap-6">
        {ordered.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  )
}
