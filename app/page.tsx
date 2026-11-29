import { ArrowUpRight, FileCode2 } from "lucide-react"
import { Cube, Emoji, Folder, Laptop, Mail, Map as MapIcon, Message, type JiggiconComponent } from "jiggicons-react"
import Link from "next/link"
import { HeroHeadline } from "@/components/hero-headline"
import { ParticleMorph } from "@/components/particle-morph"
import { Pipeline } from "@/components/pipeline"
import { LinkIcon } from "@/components/rail"
import { StackChips, StackOrbit } from "@/components/stack-chips"
import { TileIcon } from "@/components/tile-icon"
import { buttonVariants } from "@/components/ui/button"
import { journey, profile, projects, stackGroups } from "@/lib/data"
import { cn } from "@/lib/utils"

function Tile({ className, href, children }: { className?: string; href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)]",
        className
      )}
    >
      {children}
    </Link>
  )
}

function TileHead({ icon, title, desc }: { icon: JiggiconComponent; title: string; desc: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-lg bg-signal text-signal-foreground">
          <TileIcon icon={icon} className="size-4.5" />
        </span>
        <h3 className="font-heading text-lg font-extrabold">{title}</h3>
        <ArrowUpRight className="ml-auto size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  )
}

// One-screen overview: header, tools strip, and a bento of cards that jump to the detail sections.
function Overview() {
  return (
    <section className="space-y-6 pt-2 lg:pt-6">
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-semibold">
            <span className="size-2 rounded-full bg-signal" />
            {profile.experience}
          </p>
          <HeroHeadline
            handoff
            lines={profile.headline}
            className="mt-0 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] tracking-[-0.035em]"
          />
          <p className="mt-4 font-heading text-xl font-bold sm:text-2xl">{profile.title}</p>
          <p className="mt-4 max-w-2xl text-muted-foreground">{profile.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Message size={18} /> Let&apos;s talk
            </a>
            {/* sidebar links move here below lg; "#" placeholders stay out until they're real */}
            {[...profile.links, { label: "Email", href: `mailto:${profile.email}` }]
              .filter((l) => l.href !== "#")
              .map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  aria-label={l.label}
                  title={l.label}
                  // only web links open a new tab; mailto would leave a blank one
                  {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="grid size-11 place-items-center rounded-full border bg-card transition-colors hover:border-signal lg:hidden"
                >
                  <LinkIcon label={l.label} />
                </a>
              ))}
          </div>
        </div>
        <ParticleMorph className="mx-auto size-64 lg:size-72" />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-card/80 p-3 sm:flex-row sm:items-center sm:gap-5 sm:pl-5">
        <div className="shrink-0">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-signal uppercase">Daily drivers</p>
          <p className="text-sm font-semibold">Tools I work with</p>
        </div>
        <StackChips className="mt-0 min-w-0 flex-1 space-y-2 border-t-0 pt-0 sm:border-l sm:pl-5" />
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-3xl border bg-gradient-to-br from-card/60 via-card/30 to-signal/15 p-3 sm:grid-cols-2">
        <Tile href="/about" className="sm:col-span-2">
          <TileHead icon={Emoji} title="About me" desc={profile.title} />
          <p className="text-sm leading-relaxed">
            {profile.about[0]} <span className="font-semibold text-signal">Read more →</span>
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {profile.focus.map((f) => (
              <li key={f} className="rounded-full border bg-background px-3 py-1 text-xs font-semibold">
                {f}
              </li>
            ))}
          </ul>
        </Tile>

        <Tile href="/stack" className="items-center text-center">
          <h3 className="font-heading text-lg font-extrabold">Focus in React Native and Web Development</h3>
          {/* min-h fits the ring (176px) plus its 32px logo badges */}
          <div className="group/orbit relative grid min-h-56 w-full flex-1 place-items-center">
            <StackOrbit className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <span className="relative grid size-14 place-items-center rounded-2xl border border-white/70 bg-card text-foreground shadow-[0_0_10px_rgb(255_255_255/0.6),0_0_28px_rgb(255_255_255/0.3)] transition-transform duration-500 group-hover/orbit:scale-110 group-hover/orbit:animate-shake">
              <Laptop size={28} />
            </span>
          </div>
        </Tile>

        <Tile href="/projects">
          <TileHead icon={Folder} title="Projects" desc="Web and mobile apps built end to end." />
          <ul className="space-y-2">
            {projects.map((p) => (
              <li key={p.slug} className="flex items-center gap-3 rounded-xl border bg-background px-3 py-2.5">
                <FileCode2 className="size-4 shrink-0 text-signal" />
                <span className="truncate font-mono text-sm font-semibold">{p.file}</span>
                <span className="hidden truncate text-sm text-muted-foreground sm:inline">{p.title}</span>
                <span className="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">
                  {p.kind} · {p.year}
                </span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile href="/stack">
          <TileHead icon={Cube} title="Stack" desc="What I build with, by layer." />
          <ol className="divide-y text-sm">
            {stackGroups.map((g, i) => (
              <li key={g.title} className="flex items-center gap-2 py-1.5">
                <span className="font-semibold">{g.title}</span>
                <span className="truncate text-muted-foreground">{g.items.slice(0, 2).join(", ")}</span>
                <span className="ml-auto font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
              </li>
            ))}
          </ol>
        </Tile>

        <Tile href="/journey">
          <TileHead icon={MapIcon} title="Journey" desc="Where I've worked and studied." />
          {/* mini tracker: line through every stop, newest (filled) on top */}
          <ol className="relative space-y-3">
            <span aria-hidden className="absolute top-1.5 bottom-1.5 left-[5px] w-0.5 rounded-full bg-border" />
            {journey.map((j, i) => (
              <li key={`${j.title}-${j.place}`} className="relative pl-5">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1 left-0 size-3 rounded-full border-2 border-signal bg-card",
                    i === 0 && "bg-signal"
                  )}
                />
                <p className="truncate text-sm leading-tight font-semibold">{j.title}</p>
                <p className="truncate font-mono text-[11px] text-muted-foreground">
                  {j.place} · {j.period}
                </p>
              </li>
            ))}
          </ol>
        </Tile>

        <Pipeline waitForIntro className="mt-0 sm:col-span-2" />
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-8 overflow-hidden rounded-2xl bg-primary p-8 text-primary-foreground md:p-12"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-signal/30 blur-3xl" />
      <p className="font-mono text-xs tracking-widest uppercase opacity-60">
        <span className="text-signal">{"//"}</span> Contact
      </p>
      <h2 className="mt-4 max-w-2xl font-heading text-[clamp(2rem,5vw,3.75rem)] leading-[0.95] font-extrabold tracking-[-0.03em]">
        Got something to build? <span className="text-signal">Let&apos;s talk.</span>
      </h2>
      <a
        href={`mailto:${profile.email}`}
        className={cn(
          buttonVariants({ size: "lg" }),
          "relative mt-8 h-12 bg-signal px-6 text-base text-signal-foreground hover:bg-signal/85"
        )}
      >
        <Mail size={18} /> {profile.email}
      </a>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Overview />
      {/* hidden for now; restore with the Contact nav entry in lib/data.ts */}
      {/* <Contact /> */}
    </>
  )
}
