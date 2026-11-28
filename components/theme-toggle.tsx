"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

const POINTS = 160 // polygon vertices; every frame keeps the same count so the browser can interpolate
const FRAMES = 24
const DURATION = 1400 // ms for the goo to cover the screen
const FADE = 150 // ms each element takes to recolour once the goo reaches it (keep in sync with app/globals.css)

type Tendril = { angle: number; width: number; length: number; delay: number }

// Distance from the click the goo front has reached at progress p (0..1) in direction a.
function front(a: number, p: number, reach: number, tendrils: Tendril[], seed: number) {
  const body = reach * 1.15 * p ** 1.8 // slow start, then floods
  let r = body * (1 + 0.08 * Math.sin(a * 5 + seed + p * 9) + 0.05 * Math.sin(a * 11 - seed - p * 14))
  for (const t of tendrils) {
    const d = Math.atan2(Math.sin(a - t.angle), Math.cos(a - t.angle))
    const grow = Math.max(0, Math.min(1, (p - t.delay) / 0.35)) // tendril shoots out, then the body catches up
    r += reach * t.length * grow * (1 - p) * Math.exp(-((d / t.width) ** 2))
  }
  return r
}

// Symbiote-style spread from the toggle. The page stays live: a goo layer carries the new background
// behind the content, and each element recolours itself the moment the goo front reaches it.
function gooSwitch(x: number, y: number, apply: () => void) {
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const seed = Math.random() * 100
  const tendrils: Tendril[] = Array.from({ length: 7 + Math.floor(Math.random() * 4) }, () => ({
    angle: Math.random() * Math.PI * 2,
    width: 0.06 + Math.random() * 0.1,
    length: 0.5 + Math.random() * 0.6,
    delay: Math.random() * 0.25,
  }))

  const els = Array.from(document.body.querySelectorAll<HTMLElement | SVGElement>("*"))
  for (const el of els) {
    const b = el.getBoundingClientRect()
    // nearest point of the box: text recolours as soon as the goo touches it, not when it reaches the middle
    const dx = Math.max(b.left, Math.min(x, b.right)) - x
    const dy = Math.max(b.top, Math.min(y, b.bottom)) - y
    const a = Math.atan2(dy, dx)
    const dist = Math.hypot(dx, dy)
    let p = 1
    for (let f = 1; f <= FRAMES; f++) {
      if (front(a, f / FRAMES, reach, tendrils, seed) >= dist) {
        p = f / FRAMES
        break
      }
    }
    el.style.setProperty("--goo-delay", `${Math.round(p * DURATION)}ms`)
  }

  // goo outline per frame, in viewport px
  const outline = Array.from({ length: FRAMES + 1 }, (_, f) =>
    Array.from({ length: POINTS }, (_, i) => {
      const a = (i / POINTS) * Math.PI * 2
      const r = f === FRAMES ? reach * 1.5 : front(a, f / FRAMES, reach, tendrils, seed) // last frame: no gaps at corners
      return [x + Math.cos(a) * r, y + Math.sin(a) * r]
    })
  )
  const frames = outline.map((pts) => ({
    clipPath: `polygon(${pts.map(([px, py]) => `${px.toFixed(1)}px ${py.toFixed(1)}px`).join(",")})`,
  }))

  // Big visible panels (cards, sidebar) would flip their whole background at once. Instead each keeps
  // its old background (pinned inline), and a fill layer inside it with the panel's own classes, so it
  // picks up the new theme, grows with the goo behind the panel's content.
  const panels: { el: HTMLElement; fill: HTMLElement; position: string }[] = []
  const fills: [HTMLElement, Keyframe[]][] = []
  for (const el of els) {
    if (!(el instanceof HTMLElement)) continue
    const b = el.getBoundingClientRect()
    if (b.width * b.height < 40000 || b.bottom < 0 || b.top > innerHeight) continue
    const s = getComputedStyle(el)
    const clear = /^(transparent|rgba\(0, 0, 0, 0\))$/.test(s.backgroundColor)
    if (s.backgroundImage === "none" && clear) continue
    const fill = document.createElement("div")
    fill.className = el.className
    fill.setAttribute("aria-hidden", "true")
    fill.style.cssText =
      "position:absolute;inset:0;z-index:-1;margin:0;pointer-events:none;border-color:transparent;box-shadow:none;transform:none;translate:none;animation:none;opacity:1"
    fill.classList.add("goo-fill")
    panels.push({ el, fill, position: el.style.position })
    if (s.position === "static") el.style.position = "relative"
    el.style.backgroundColor = s.backgroundColor
    el.style.backgroundImage = s.backgroundImage
    el.classList.add("goo-panel")
    el.prepend(fill)
    fills.push([
      fill,
      outline.map((pts) => ({
        clipPath: `polygon(${pts.map(([px, py]) => `${(px - b.left).toFixed(1)}px ${(py - b.top).toFixed(1)}px`).join(",")})`,
      })),
    ])
    fill.style.clipPath = "polygon(0 0, 0 0, 0 0)"
  }

  // sits above the body background, below the z-10 content wrapper in app/layout.tsx
  const goo = document.createElement("div")
  goo.setAttribute("aria-hidden", "true")
  goo.style.cssText = `position:fixed;inset:0;z-index:5;pointer-events:none;background:var(--background);clip-path:${frames[0].clipPath}`
  document.body.append(goo)

  const root = document.documentElement
  root.style.setProperty("--goo-end", `${DURATION}ms`)
  root.classList.add("theme-goo")
  apply()
  goo.animate(frames, { duration: DURATION, fill: "forwards" })
  for (const [fill, kf] of fills) fill.animate(kf, { duration: DURATION, fill: "forwards" })

  setTimeout(() => {
    // pin panels to the new background first, so unpinning next frame can't fade from the old one
    for (const { el, fill } of panels) {
      const f = getComputedStyle(fill)
      el.style.backgroundColor = f.backgroundColor
      el.style.backgroundImage = f.backgroundImage
    }
    goo.remove()
    root.classList.remove("theme-goo")
    for (const el of els) el.style.removeProperty("--goo-delay")
    requestAnimationFrame(() => {
      for (const { el, fill, position } of panels) {
        fill.remove()
        el.classList.remove("goo-panel")
        el.style.removeProperty("background-color")
        el.style.removeProperty("background-image")
        el.style.position = position
      }
    })
  }, DURATION + FADE + 100)
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setTheme(next)
    if (document.documentElement.classList.contains("theme-goo")) return // one spread at a time
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    gooSwitch(left + width / 2, top + height / 2, () => setTheme(next))
  }

  return (
    <Button variant="outline" size="icon" aria-label="Toggle theme" className={className} onClick={toggle}>
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  )
}
