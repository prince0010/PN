"use client"

import { CircleCheck, Code2, FlaskConical, Lightbulb, Rocket } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"
import { useIntroDone } from "@/lib/intro-store"
import { cn } from "@/lib/utils"

const STEPS = [
  { icon: Lightbulb, title: "Idea comes in", cmd: "brief.md" },
  { icon: Code2, title: "Build", cmd: "next dev" },
  { icon: FlaskConical, title: "Test", cmd: "tsc && test" },
  { icon: Rocket, title: "Deploy", cmd: "vercel --prod" },
  { icon: CircleCheck, title: "Shipped", cmd: "200 OK" },
]
const START = 1400 // ms: wait for the headline to land
const STEP = 750 // ms per hop
const HOLD = 2600 // ms on "Shipped" before looping

// A pulse runs through the steps one by one. Loops, or calls onDone once after "Shipped".
export function Pipeline({
  onDone,
  stepMs = STEP,
  waitForIntro = false,
  className,
  children,
}: {
  children?: React.ReactNode
  onDone?: () => void
  stepMs?: number
  /** stay hidden and idle until the full-screen intro hands off */
  waitForIntro?: boolean
  className?: string
}) {
  const reduce = useReducedMotion()
  const introDone = useIntroDone()
  const ready = !waitForIntro || introDone
  const [step, setStep] = useState(-1)
  const last = STEPS.length - 1

  useEffect(() => {
    if (reduce || !ready) return
    if (step === last && onDone) {
      const t = setTimeout(onDone, 900)
      return () => clearTimeout(t)
    }
    const t = setTimeout(
      () => setStep((s) => (s >= last ? -1 : s + 1)),
      step === -1 ? (waitForIntro ? 700 : START) : step === last ? HOLD : stepMs
    )
    return () => clearTimeout(t)
  }, [step, last, reduce, ready, onDone, stepMs, waitForIntro])

  const at = reduce ? last : step
  const done = at === last

  return (
    <motion.div
      className={cn("mt-10 rounded-2xl border bg-card p-4 md:p-5", className)}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ delay: waitForIntro ? 0.1 : 0.9, type: "spring", bounce: 0.25, duration: 0.8 }}
    >
      <div className="mb-4 flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>
          <span className="text-signal">●</span> workflow.run
        </span>
        <motion.span key={done ? "done" : "run"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
          {done ? "✓ completed" : at < 0 ? "waiting…" : `running ${at + 1}/${STEPS.length}`}
        </motion.span>
      </div>

      <ol className="flex flex-col md:flex-row md:items-center">
        {STEPS.map((s, i) => {
          const active = i <= at
          const current = i === at
          const final = i === last && active
          return (
            <li key={s.title} className="flex flex-col md:flex-1 md:flex-row md:items-center last:md:flex-none">
              <motion.div
                animate={current ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.45 }}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl border bg-background px-3 py-2.5 transition-colors duration-300 md:flex-col md:gap-2 md:px-2 md:py-3 md:text-center",
                  active && "border-signal/60",
                  final && "border-emerald-500/70 bg-emerald-500/10"
                )}
              >
                {current && !reduce && (
                  <motion.span
                    className={cn("absolute inset-0 rounded-xl border-2", final ? "border-emerald-500" : "border-signal")}
                    initial={{ opacity: 0.8, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.25 }}
                    transition={{ duration: 0.8 }}
                  />
                )}
                <s.icon
                  className={cn(
                    "size-5 shrink-0 transition-colors duration-300",
                    final ? "text-emerald-500" : active ? "text-signal" : "text-muted-foreground/50"
                  )}
                />
                <div className="min-w-0">
                  <p className={cn("text-sm font-semibold transition-opacity", !active && "opacity-50")}>{s.title}</p>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">{s.cmd}</p>
                </div>
              </motion.div>

              {i < last && (
                <div className="relative mx-auto h-5 w-0.5 bg-border md:mx-1 md:h-0.5 md:w-auto md:flex-1">
                  <motion.div
                    className="absolute top-0 left-0 h-(--fill) w-full bg-signal md:h-full md:w-(--fill)"
                    initial={false}
                    animate={{ "--fill": i <= at ? "100%" : "0%" } as Record<string, string>}
                    transition={{ duration: i <= at ? stepMs / 1000 - 0.05 : 0.2, ease: "easeInOut" }}
                  />
                  {i === at && !reduce && (
                    // glowing packet riding the cable
                    <motion.span
                      className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_12px_3px_var(--signal)]"
                      style={{ left: "50%", top: "50%" }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: stepMs / 1000 }}
                    />
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ol>
      {children}
    </motion.div>
  )
}
