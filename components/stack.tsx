"use client"

import { Laptop } from "jiggicons-react"
import { X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { Kicker } from "@/components/kicker"
import { StackIcon } from "@/components/stack-chips"
import { now, stackGroups, techInfo, tools } from "@/lib/data"
import { cn } from "@/lib/utils"

type Ring = { title: string; items: string[]; depth: number; r: number; duration: number; reverse: boolean }

// Inner to outer. r = ring radius as % of the stage width, so the whole system scales with the screen.
const rings: Ring[] = [...stackGroups, { title: "Tools", items: tools }].map((g, i) => ({
  ...g,
  depth: i,
  r: 17 + i * 10.5,
  duration: 40 + i * 15, // outer rings drift slower
  reverse: i % 2 === 1, // alternate directions
}))

const spring = { type: "spring", bounce: 0.2, duration: 0.55 } as const

// Pausing must hit both the ring and its counter-spinning badges, or the logos tilt.
const pausable = "group-hover/stage:[animation-play-state:paused]"

// Laptop in the middle, one spinning ring of logos per entry in `rings`. `big` = single focused ring.
function Orbit({ rings, big }: { rings: Ring[]; big?: boolean }) {
  return (
    <div className="group/stage relative mx-auto aspect-square w-full max-w-[620px]">
      {rings.map((ring) => (
        <div
          key={ring.title}
          // each spinning ring is its own stacking layer; lift the hovered one so its card covers outer rings.
          // pointer-events-none: outer ring boxes cover the inner rings and would swallow their hovers
          className={cn(
            "pointer-events-none absolute animate-orbit rounded-full border border-dashed hover:z-20 focus-within:z-20",
            big ? "border-signal/50" : "border-signal/30",
            pausable
          )}
          style={{
            inset: `${50 - ring.r}%`,
            animationDuration: `${ring.duration}s`,
            animationDirection: ring.reverse ? "reverse" : "normal",
          }}
        >
          {ring.items.map((item, i) => {
            // offset each ring so logos don't line up spoke-like
            const a = ((i / ring.items.length) * 360 + ring.depth * 23) * (Math.PI / 180)
            return (
              <span
                key={item}
                // lift the hovered badge: siblings later in the ring would otherwise paint over its card
                className="group/badge absolute -translate-x-1/2 -translate-y-1/2 hover:z-20 focus-within:z-20"
                // toFixed: server and browser round long floats differently, which breaks hydration
                style={{ left: `${(50 + 50 * Math.cos(a)).toFixed(3)}%`, top: `${(50 + 50 * Math.sin(a)).toFixed(3)}%` }}
              >
                <span
                  className={cn("relative block animate-orbit", pausable)}
                  style={{
                    animationDuration: `${ring.duration}s`,
                    animationDirection: ring.reverse ? "normal" : "reverse",
                  }}
                >
                  <span
                    tabIndex={0}
                    aria-label={item}
                    className={cn(
                      "pointer-events-auto grid place-items-center rounded-full border bg-background shadow-sm transition-transform duration-300 outline-none group-hover/badge:scale-125 group-hover/badge:border-signal focus-visible:ring-2 focus-visible:ring-ring",
                      big ? "size-11 sm:size-14" : "size-8 sm:size-10"
                    )}
                  >
                    <StackIcon name={item} className={big ? "size-5 sm:size-7" : "size-4 sm:size-5"} />
                  </span>
                  {/* hover card: sits inside the counter-spin so it stays upright */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 origin-bottom -translate-x-1/2 scale-90 rounded-xl border bg-popover p-3 text-left text-popover-foreground opacity-0 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.45)] transition duration-200 group-hover/badge:scale-100 group-hover/badge:opacity-100 group-focus-within/badge:scale-100 group-focus-within/badge:opacity-100"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted">
                        <StackIcon name={item} className="size-6" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{item}</span>
                        <span className="font-mono text-[10px] text-signal uppercase">{ring.title}</span>
                      </span>
                    </span>
                    {techInfo[item] && (
                      <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
                        {techInfo[item]}
                      </span>
                    )}
                  </span>
                </span>
              </span>
            )
          })}
        </div>
      ))}

      <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/70 bg-card text-foreground shadow-[0_0_14px_rgb(255_255_255/0.6),0_0_36px_rgb(255_255_255/0.3)] sm:size-20">
        <Laptop size={36} title="Prince's stack" />
      </span>
    </div>
  )
}

function ringLabel(depth: number) {
  return depth === 0 ? "inner" : depth === rings.length - 1 ? "outer" : `ring ${depth + 1}`
}

// Tech stack as a solar system. Clicking a layer card expands it into the panel's header (shared layoutId),
// the orbit below narrows to that layer alone, and the other layer cards stay in the side column.
export function Stack() {
  const [active, setActive] = useState<string | null>(null)
  const current = rings.find((r) => r.title === active)

  return (
    <section id="stack" className="scroll-mt-8 space-y-6">
      <Kicker>Stack</Kicker>

      <div className="relative overflow-hidden rounded-2xl bg-signal p-6 text-signal-foreground md:p-8">
        <div className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-white/10 blur-2xl" />
        <p className="font-mono text-xs tracking-widest uppercase opacity-80">Right now</p>
        <p className="mt-3 max-w-2xl font-heading text-2xl leading-snug font-extrabold">{now}</p>
      </div>

      <div className="grid items-start gap-6 rounded-2xl border bg-card p-4 sm:p-6 lg:grid-cols-[1fr_260px]">
        <div className="relative min-w-0 space-y-6">
          {/* popLayout: the outgoing header leaves the flow at once, so the incoming one flies straight to the top
              instead of landing below it and jumping up after the exit finishes */}
          <AnimatePresence initial={false} mode="popLayout">
            {current && (
              <motion.div
                key={current.title}
                layoutId={`layer-${current.title}`}
                transition={spring}
                className="rounded-xl border border-signal bg-signal/10 p-5"
                style={{ borderRadius: 12 }}
              >
                <div className="flex items-start gap-3">
                  <span aria-hidden className="mt-2 size-3 shrink-0 rounded-full border-2 border-signal bg-signal" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-3xl font-extrabold">{current.title}</h3>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {current.items.length} technologies · {ringLabel(current.depth)} ring
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Show all layers"
                    className="grid size-8 place-items-center rounded-full border bg-background transition-colors hover:border-signal hover:text-signal"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {current.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 font-mono text-xs font-semibold"
                    >
                      <StackIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* key swaps the orbit between all layers and the focused one, with a quick fade/zoom */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active ?? "all"}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Orbit rings={current ? [{ ...current, r: 38, duration: 45 }] : rings} big={!!current} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <p className="mb-3 font-mono text-[11px] text-muted-foreground">
            {active ? "Other layers" : "Click a layer to focus it"}
          </p>
          <ol className="space-y-2">
            {rings
              .filter((r) => r.title !== active)
              .map((ring) => (
                <motion.li key={ring.title} layout transition={spring}>
                  <motion.button
                    type="button"
                    layoutId={`layer-${ring.title}`}
                    transition={spring}
                    onClick={() => setActive(ring.title)}
                    className="w-full rounded-xl border border-transparent p-3 text-left transition-colors hover:border-border hover:bg-muted"
                    style={{ borderRadius: 12 }}
                  >
                    <span className="flex items-baseline gap-2">
                      <span aria-hidden className="size-2.5 shrink-0 rounded-full border-2 border-signal" />
                      <span className="font-heading text-lg font-extrabold">{ring.title}</span>
                      <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                        {ringLabel(ring.depth)}
                      </span>
                    </span>
                    <span className="mt-1 block pl-[18px] text-sm text-muted-foreground">
                      {ring.items.join(", ")}
                    </span>
                  </motion.button>
                </motion.li>
              ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
