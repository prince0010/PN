"use client"

import { FileCode2 } from "lucide-react"
import { animate, AnimatePresence, motion, type Variants } from "motion/react"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { projects, type Project } from "@/lib/data"

const W = 300
const H = 190
const maxMb = Math.max(...projects.map((p) => p.sizeMb))

const card: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 14, rotate: -6, filter: "blur(10px)" },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    filter: "blur(0px)",
    transition: { type: "spring", bounce: 0.4, duration: 0.55, staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: { opacity: 0, scale: 0.9, y: 6, filter: "blur(6px)", transition: { duration: 0.15 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3, duration: 0.45 } },
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const c = animate(0, to, {
      duration: 0.9,
      delay: 0.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = v.toFixed(1)),
    })
    return () => c.stop()
  }, [to])
  return <span ref={ref}>0.0</span>
}

type Open = { id: number; x: number; y: number; project: Project }

// Right-click anywhere pops one random project as a file card.
export function ProjectMenu() {
  const router = useRouter()
  const [open, setOpen] = useState<Open | null>(null)
  const panel = useRef<HTMLDivElement>(null)
  const last = useRef({ id: 0, index: -1 })

  useEffect(() => {
    function onContext(e: MouseEvent) {
      e.preventDefault()
      const l = last.current
      // Never repeat the previous pick when there is a choice.
      let i = Math.floor(Math.random() * projects.length)
      if (projects.length > 1 && i === l.index) i = (i + 1) % projects.length
      l.index = i
      setOpen({
        id: ++l.id,
        x: Math.max(8, Math.min(e.clientX, window.innerWidth - W - 8)),
        y: Math.max(8, Math.min(e.clientY, window.innerHeight - H - 8)),
        project: projects[i],
      })
    }
    const close = () => setOpen(null)
    const onDown = (e: PointerEvent) => {
      if (e.button !== 2 && !panel.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    window.addEventListener("contextmenu", onContext)
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("keydown", onKey)
    window.addEventListener("scroll", close, { passive: true })
    window.addEventListener("resize", close)
    return () => {
      window.removeEventListener("contextmenu", onContext)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("scroll", close)
      window.removeEventListener("resize", close)
    }
  }, [])

  return (
    <AnimatePresence mode="popLayout">
      {open && (
        <motion.div
          key={open.id}
          ref={panel}
          role="dialog"
          aria-label={`${open.project.file} — ${open.project.title}`}
          className="fixed z-[70] overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)]"
          style={{ left: open.x, top: open.y, width: W, transformOrigin: "top left" }}
          variants={card}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          <motion.div
            variants={item}
            className="flex items-center gap-1.5 border-b bg-muted/60 px-3 py-2 font-mono text-xs text-muted-foreground"
          >
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2">~/projects</span>
            <span className="ml-auto">{open.project.year}</span>
          </motion.div>

          <motion.button
            type="button"
            variants={item}
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              // project cards live on /projects; navigate there first when on another route
              const el = document.getElementById(open.project.slug)
              if (el) el.scrollIntoView({ behavior: "smooth" })
              else router.push(`/projects#${open.project.slug}`)
              setOpen(null)
            }}
            className="block w-full px-4 py-4 text-left transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
          >
            <div className="flex items-center gap-3">
              <motion.span
                className="grid size-10 place-items-center rounded-lg bg-signal/15 text-signal"
                variants={{ hover: { rotate: [0, -12, 10, -6, 0], scale: 1.1, transition: { duration: 0.5 } } }}
              >
                <FileCode2 className="size-5" />
              </motion.span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-mono text-base font-semibold">{open.project.file}</p>
                <p className="truncate text-sm text-muted-foreground">{open.project.title}</p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                <CountUp to={open.project.sizeMb} /> MB
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-signal"
                initial={{ width: 0 }}
                animate={{ width: `${(open.project.sizeMb / maxMb) * 100}%` }}
                transition={{ type: "spring", bounce: 0.25, duration: 0.9, delay: 0.25 }}
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[11px] text-muted-foreground">
              <span>{open.project.kind}</span>
              <span>Open ↵</span>
            </div>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
