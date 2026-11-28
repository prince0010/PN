"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

// Each token carries its VS Code syntax-highlight role; colours live in globals.css (--tok-*).
const TOKENS: [string, string][] = [
  ["0010", "number"], ["1101", "number"], ["0x1F", "number"], ["404", "number"],
  ["const", "keyword"], ["let", "keyword"], ["async", "keyword"], ["null", "keyword"], ["true", "keyword"],
  ["import", "control"], ["return", "control"], ["await", "control"], ["if", "control"],
  ["useState()", "function"], ["fetch()", "function"], ["map()", "function"],
  ["props", "variable"], ["user", "variable"], ["data", "variable"],
  ['"hello"', "string"], ["'ts'", "string"],
  ["Promise", "type"], ["string", "type"], ["React", "type"],
  ["=>", "punct"], ["{}", "punct"], ["[]", "punct"], ["</>", "punct"], ["===", "punct"],
]
const GAP = 44 // px of pointer travel between tokens
const MAX = 40 // cap live tokens so fast flicks stay cheap

type Token = { id: number; x: number; y: number; text: string; role: string; dx: number; rot: number }

export function CodeTrail() {
  const reduce = useReducedMotion()
  const [tokens, setTokens] = useState<Token[]>([])
  const last = useRef({ x: 0, y: 0, id: 0 })

  useEffect(() => {
    if (reduce) return
    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return
      const l = last.current
      if (Math.hypot(e.clientX - l.x, e.clientY - l.y) < GAP) return
      l.x = e.clientX
      l.y = e.clientY
      const [text, role] = TOKENS[Math.floor(Math.random() * TOKENS.length)]
      const t: Token = {
        id: ++l.id,
        x: e.clientX,
        y: e.clientY,
        text,
        role,
        dx: (Math.random() - 0.5) * 48,
        rot: (Math.random() - 0.5) * 30,
      }
      setTokens((prev) => [...prev.slice(-(MAX - 1)), t])
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [reduce])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {tokens.map((t) => (
        <span key={t.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: t.x, top: t.y }}>
          <motion.span
            className="block font-mono text-sm font-semibold whitespace-nowrap"
            style={{ color: `var(--tok-${t.role})` }}
            initial={{ opacity: 0, scale: 0.3, y: 0, x: 0, rotate: 0, filter: "blur(6px)" }}
            animate={{
              // Pop in fast, hold readable for most of the run, then fade.
              opacity: [0, 0.5, 0.5, 0],
              scale: [0.3, 1.15, 1, 0.85],
              y: [0, -14, -36, -56],
              x: [0, t.dx * 0.3, t.dx * 0.7, t.dx],
              rotate: [0, t.rot * 0.3, t.rot * 0.6, t.rot],
              filter: ["blur(6px)", "blur(0px)", "blur(0px)", "blur(3px)"],
            }}
            transition={{ duration: 2.6, ease: "easeOut", times: [0, 0.12, 0.7, 1] }}
            onAnimationComplete={() => setTokens((prev) => prev.filter((p) => p.id !== t.id))}
          >
            {t.text}
          </motion.span>
        </span>
      ))}
    </div>
  )
}
