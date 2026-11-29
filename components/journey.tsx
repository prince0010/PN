import { ArrowUpRight } from "lucide-react"
import { Kicker } from "@/components/kicker"
import { ScreenshotPreview } from "@/components/screenshot-preview"
import { certs, isCurrent, journeyStops, type Role } from "@/lib/data"
import { cn } from "@/lib/utils"

function RoleEntry({ role }: { role: Role }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-signal/10 px-2.5 py-0.5 font-mono text-[11px] text-signal">{role.period}</span>
        {isCurrent(role) && (
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
            current
          </span>
        )}
      </div>
      <h3 className="mt-3 font-heading text-xl leading-tight font-extrabold">{role.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{role.detail}</p>
    </div>
  )
}

// Order-tracking style timeline: one line down the middle (left edge on mobile), a dot per stop,
// cards alternating sides with a short connector into their dot. The current stop pulses.
function Timeline() {
  return (
    <ol className="relative">
      <span
        aria-hidden
        className="absolute top-2 bottom-2 left-4 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-signal via-signal/40 to-border md:left-1/2"
      />
      {journeyStops.map((s, i) => {
        const left = i % 2 === 0
        const now = s.roles.some(isCurrent)
        return (
          <li
            key={`${s.place}-${s.roles[0].title}`}
            className={cn("relative pb-8 pl-12 last:pb-0 md:w-1/2 md:pl-0", left ? "md:pr-12" : "md:ml-auto md:pl-12")}
          >
            {/* connector from the line to the card */}
            <span
              aria-hidden
              className={cn(
                "absolute top-7 left-4 h-0.5 w-8 bg-border",
                left ? "md:right-0 md:left-auto md:w-12" : "md:left-0 md:w-12"
              )}
            />
            <span
              aria-hidden
              className={cn(
                "absolute top-7 left-4 grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-signal bg-background",
                left ? "md:left-full" : "md:left-0",
                now && "bg-signal"
              )}
            >
              {now && <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60" />}
            </span>

            <div className="rounded-2xl border bg-card p-5 transition-shadow hover:shadow-lift">
              <p className="mb-3 text-sm font-semibold text-muted-foreground">{s.place}</p>
              <div className="divide-y">
                {s.roles.map((r) => (
                  <RoleEntry key={r.title} role={r} />
                ))}
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-8 space-y-6">
      <Kicker>Journey</Kicker>
      <Timeline />

      <div className="space-y-6 pt-12">
        <Kicker>Certifications</Kicker>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {certs.map((c, i) => (
            <li key={c.title} className="flex flex-col gap-3 rounded-2xl border bg-card p-3">
              <ScreenshotPreview id={`cert-${i}`} src={c.image} alt={c.title} contain />
              <div className="px-1 pb-1">
                <h3 className="line-clamp-2 text-sm font-semibold">{c.title}</h3>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  {c.issuer} · {c.issued}
                </p>
                {c.href && (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-signal hover:underline"
                  >
                    Verify <ArrowUpRight className="size-3" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
