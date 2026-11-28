"use client"

import { animate, motion, useReducedMotion } from "motion/react"
import { useCallback, useEffect, useRef, useState } from "react"
import { HeroHeadline } from "@/components/hero-headline"
import { Pipeline } from "@/components/pipeline"
import { profile } from "@/lib/data"
import { markIntroDone } from "@/lib/intro-store"

const EASE = [0.76, 0, 0.24, 1] as const

// Full-screen opening on every load: headline + one workflow run. On finish the
// workflow fades, the background dissolves, and the headline flies into its spot on the page.
export function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(true)
  const [leaving, setLeaving] = useState(false)
  const headline = useRef<HTMLElement>(null)
  const started = useRef(false)

  const finish = useCallback(async () => {
    if (started.current) return
    started.current = true
    setLeaving(true)
    const from = headline.current
    const to = document.getElementById("hero-headline")
    if (from && to && !reduce) {
      const a = from.getBoundingClientRect()
      const b = to.getBoundingClientRect()
      await animate(
        from,
        { x: b.left - a.left, y: b.top - a.top, scale: b.height / a.height },
        { duration: 0.9, ease: EASE, delay: 0.25 }
      )
    } else {
      await new Promise((r) => setTimeout(r, 300))
    }
    // Same commit: page headline appears exactly where the flying one landed.
    markIntroDone()
    setShow(false)
  }, [reduce])

  useEffect(() => {
    if (!show) return
    const root = document.documentElement
    history.scrollRestoration = "manual"
    window.scrollTo(0, 0)
    root.style.overflow = "hidden"
    const t = reduce ? setTimeout(finish, 800) : undefined
    window.addEventListener("keydown", finish)
    window.addEventListener("pointerdown", finish)
    return () => {
      clearTimeout(t)
      root.style.overflow = ""
      window.removeEventListener("keydown", finish)
      window.removeEventListener("pointerdown", finish)
    }
  }, [show, reduce, finish])

  if (!show) return null

  const fade = { opacity: leaving ? 0 : 1 }
  return (
    <div role="status" aria-label={`Loading ${profile.name}'s portfolio`} className="fixed inset-0 z-[100]">
      {/* background dissolves to reveal the page underneath */}
      <motion.div
        className="absolute inset-0 bg-background"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--signal) 14%, transparent), transparent 60%), linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        }}
        animate={fade}
        transition={{ duration: 0.7, delay: 0.35, ease: "easeInOut" }}
      />
      <div className="relative flex h-full flex-col justify-center overflow-hidden px-6">
        <div className="mx-auto w-full max-w-5xl">
          <motion.p
            className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
            initial={{ opacity: 0 }}
            animate={fade}
            transition={{ duration: 0.3 }}
          >
            {profile.title}
          </motion.p>
          <HeroHeadline ref={headline} as="p" lines={profile.headline} className="mt-6 origin-top-left" />
          {/* workflow hides first, then reappears on the page */}
          <motion.div animate={leaving ? { opacity: 0, y: 16, filter: "blur(6px)" } : {}} transition={{ duration: 0.3 }}>
            <Pipeline onDone={finish} stepMs={560} />
          </motion.div>
        </div>
        <motion.p
          className="absolute inset-x-0 bottom-6 text-center font-mono text-[11px] tracking-widest text-muted-foreground uppercase"
          animate={fade}
          transition={{ duration: 0.3 }}
        >
          Click or press any key to skip
        </motion.p>
      </div>
    </div>
  )
}
