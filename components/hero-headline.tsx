"use client"

import { motion, useReducedMotion } from "motion/react"
import { forwardRef } from "react"
import { useIntroDone } from "@/lib/intro-store"
import { cn } from "@/lib/utils"

type Props = {
  lines: string[]
  as?: "h1" | "p"
  className?: string
  /** page copy: no word reveal; hidden until the intro's flying headline lands on it */
  handoff?: boolean
}

// Headline reveals word by word; second line in the signal colour.
export const HeroHeadline = forwardRef<HTMLElement, Props>(function HeroHeadline(
  { lines, as: Tag = "h1", className = "mt-6", handoff = false },
  ref
) {
  const reduce = useReducedMotion()
  const introDone = useIntroDone()
  let n = 0
  return (
    <Tag
      ref={ref as React.Ref<HTMLHeadingElement>}
      id={handoff ? "hero-headline" : undefined}
      style={handoff && !introDone ? { opacity: 0 } : undefined}
      className={cn("w-fit font-heading text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.04em]", className)}
    >
      {lines.map((line, li) => (
        <span key={line} className={li === 1 ? "block text-signal" : "block"}>
          {line.split(" ").map((word) => {
            const i = n++
            return (
              <motion.span
                key={word + i}
                className="mr-[0.22em] inline-block"
                initial={reduce || handoff ? false : { opacity: 0, y: "0.6em", rotate: 4, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.1 + i * 0.12, type: "spring", bounce: 0.3, duration: 0.8 }}
              >
                {word}
              </motion.span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
})
