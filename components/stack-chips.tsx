"use client"

import { Box, Brush, Code2, KeyRound, Radio, Sparkles, type LucideIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import {
  siApollographql,
  siClaude,
  siDocker,
  siExpo,
  siGithub,
  siGraphql,
  siKubernetes,
  siMapbox,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVercel,
  siTanstack,
  siZod,
  type SimpleIcon,
} from "simple-icons"
import { stack, tools } from "@/lib/data"
import { useIntroDone } from "@/lib/intro-store"
import { cn } from "@/lib/utils"

// Brand icon per name in lib/data.ts. Lucide fallback where simple-icons has no logo.
// simple-icons and lucide both dropped LinkedIn's logo; StackIcon only reads path and hex
const siLinkedin = {
  hex: "0A66C2",
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
} as SimpleIcon

const ICONS: Record<string, SimpleIcon | LucideIcon> = {
  LinkedIn: siLinkedin,
  TypeScript: siTypescript,
  "Next.js": siNextdotjs,
  React: siReact,
  "React Native": siReact,
  Expo: siExpo,
  "Expo EAS": siExpo,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  GraphQL: siGraphql,
  Apollo: siApollographql,
  MongoDB: siMongodb,
  "MongoDB Atlas": siMongodb,
  "Node.js": siNodedotjs,
  Zod: siZod,
  Zustand: Box,
  "VS Code": Code2,
  "Claude Code": siClaude,
  GitHub: siGithub,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Vercel: siVercel,
  Mapbox: siMapbox,
  Ably: Radio,
  TanStack: siTanstack,
  NextAuth: KeyRound,
  Reanimated: Sparkles,
  Skia: Brush,
}

// Near-black brand colours vanish on navy; draw those in the text colour instead.
function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b < 70 ? "currentColor" : `#${hex}`
}

export function StackIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const icon = ICONS[name]
  if (!icon) return null
  if ("path" in icon) {
    return (
      <svg viewBox="0 0 24 24" className={cn("shrink-0", className)} fill={brandColor(icon.hex)} aria-hidden>
        <path d={icon.path} />
      </svg>
    )
  }
  const Lucide = icon
  return <Lucide className={cn("shrink-0 text-signal", className)} aria-hidden />
}

function Row({ label, items, reverse }: { label: string; items: string[]; reverse?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-14 shrink-0 font-mono text-xs text-muted-foreground">
        <span className="text-signal">$</span> {label}
      </span>
      <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul
          className="flex w-max animate-marquee gap-2 group-hover:[animation-play-state:paused]"
          style={{ animationDuration: `${items.length * 3}s`, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {/* two copies; the keyframe shifts -50% so the loop is seamless */}
          {[...items, ...items].map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= items.length}
              className="flex items-center gap-2 rounded-md border bg-background px-2.5 py-1.5 font-mono text-xs whitespace-nowrap transition-colors hover:border-signal hover:text-signal"
            >
              <StackIcon name={item} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// Ring of stack icons that fly out from the centre and spin while a `group/orbit` parent is hovered.
const ORBIT = [...new Map(stack.filter((n) => ICONS[n]).map((n) => [ICONS[n], n])).values()] // one per logo
export function StackOrbit({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute size-44", className)}>
      <div className="relative size-full animate-orbit rounded-full border border-dashed border-transparent transition-colors duration-500 group-hover/orbit:border-signal/40">
        {ORBIT.map((name, i) => {
          const a = (i / ORBIT.length) * 360
          return (
            <span
              key={name}
              // --r is the orbit radius: 0 parks every logo behind the centre icon
              // --d holds the pop-out until the centre icon's 0.5s shake ends; no wait when collapsing
              className="absolute top-1/2 left-1/2 -mt-4 -ml-4 size-8 opacity-0 transition-[transform,opacity] duration-700 ease-out [--d:0ms] [--r:0px] group-hover/orbit:opacity-100 group-hover/orbit:[--d:500ms] group-hover/orbit:[--r:88px]"
              style={{
                transform: `rotate(${a}deg) translate(var(--r)) rotate(${-a}deg)`,
                transitionDelay: `calc(var(--d) + ${i * 40}ms)`,
              }}
            >
              {/* counter-spin keeps each logo upright */}
              <span className="grid size-full animate-orbit place-items-center rounded-full border bg-background shadow-sm [animation-direction:reverse]">
                <StackIcon name={name} />
              </span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

// Infinite icon marquees under the workflow card; fade in once the intro hands off.
export function StackChips({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const ready = useIntroDone()
  return (
    <motion.div
      className={cn("mt-5 space-y-3 border-t pt-4", className)}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <Row label="stack" items={stack} />
      <Row label="tools" items={tools} reverse />
    </motion.div>
  )
}
