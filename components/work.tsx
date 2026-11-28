import { Globe, Hourglass, Monitor, Smartphone, type LucideIcon } from "lucide-react"
import { Kicker } from "@/components/kicker"
import { Phone } from "@/components/phone"
import { ScreenshotPreview } from "@/components/screenshot-preview"
import { Badge } from "@/components/ui/badge"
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
      {p.points && (
        <ul className="space-y-2">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-sm">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
              {pt}
            </li>
          ))}
        </ul>
      )}
      {p.stack && (
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Badge key={s} variant="secondary" className="font-mono">
              {s}
            </Badge>
          ))}
        </div>
      )}
      {p.href && (
        <a
          href={p.href}
          target="_blank"
          rel="noreferrer"
          className="inline-block font-mono text-sm text-signal hover:underline"
        >
          {p.href.includes("github.com") ? "View source" : "Visit site"} ↗
        </a>
      )}
    </div>
  )
}

function ProjectCard({ p }: { p: CardProject }) {
  const KindIcon = kindIcons[p.kind] ?? Hourglass
  // with phones, the phone stack is the thumbnail and `images` only fills the preview
  const cover = p.image ?? (p.phones ? undefined : p.images?.[0])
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
  const preview = !!cover || !!(phoneStack && p.images)
  return (
    <article
      id={p.slug}
      className="group scroll-mt-8 overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)]"
    >
      <div className="flex items-center gap-2 border-b bg-muted/50 px-4 py-2.5 font-mono text-xs text-muted-foreground">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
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
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-mono text-sm text-signal hover:underline"
            >
              {p.href.includes("github.com") ? "View source" : "Visit site"} ↗
            </a>
          )}
        </div>
        <div className="flex flex-col justify-between gap-6">
          {cover && (
            <ScreenshotPreview
              id={`shot-${p.slug}`}
              src={cover}
              gallery={p.images}
              alt={`${p.title} screenshot`}
              details={<ProjectDetails p={p} />}
            />
          )}
          {phoneStack &&
            (p.images ? (
              <ScreenshotPreview
                id={`shot-${p.slug}`}
                src={p.images[0]}
                gallery={p.images}
                alt={`${p.title} screenshot`}
                details={<ProjectDetails p={p} />}
                trigger={phoneStack}
              />
            ) : (
              phoneStack
            ))}
          {/* points and stack live in the preview modal when there is a screenshot */}
          {!preview && p.points && (
            <ul className="space-y-3">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
                  {pt}
                </li>
              ))}
            </ul>
          )}
          {!preview && p.stack && (
            <div className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <Badge key={s} variant="secondary" className="font-mono">
                  {s}
                </Badge>
              ))}
            </div>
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
