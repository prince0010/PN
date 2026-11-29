"use client"

import { animate, cancelFrame, frame, motionValue } from "motion"
import { threeEffect } from "motion/three"
import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"
import { LOGO_CURSOR, LOGO_N, LOGO_P } from "@/components/logo"
import { cn } from "@/lib/utils"

const SAMPLE = 200 // px: logo raster size; one particle per STEP px of ink
const STEP = 2
const RADIUS = 1.05

// Particle positions from the PN mark: rasterise the logo paths, keep inked pixels.
function sampleLogo() {
  const c = document.createElement("canvas")
  c.width = c.height = SAMPLE
  const ctx = c.getContext("2d")!
  ctx.scale(SAMPLE / 64, SAMPLE / 64)
  ctx.lineWidth = 6
  ctx.lineCap = ctx.lineJoin = "round"
  ctx.strokeStyle = "#f00" // red channel = letters
  ctx.stroke(new Path2D(LOGO_P))
  ctx.stroke(new Path2D(LOGO_N))
  ctx.fillStyle = "#0f0" // green channel = cursor bar
  const { x, y, width, height, rx } = LOGO_CURSOR
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, rx)
  ctx.fill()

  const data = ctx.getImageData(0, 0, SAMPLE, SAMPLE).data
  const points: { x: number; y: number; accent: boolean }[] = []
  for (let py = 0; py < SAMPLE; py += STEP)
    for (let px = 0; px < SAMPLE; px += STEP) {
      const i = (py * SAMPLE + px) * 4
      if (data[i + 3] < 128) continue
      // centre on the mark (viewBox content spans ~5..59 x, 10..58 y)
      points.push({ x: (px / SAMPLE) * 2 - 1, y: -((py / SAMPLE) * 2 - 1) + 0.06, accent: data[i + 1] > data[i] })
    }
  return points
}

// A spinning particle globe.
export function ParticleMorph({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()
  const recolourRef = useRef<(() => void) | null>(null)
  const themeReady = !!resolvedTheme

  // Theme change: fade the dots to the new palette instead of rebuilding the scene.
  useEffect(() => {
    recolourRef.current?.()
  }, [resolvedTheme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !themeReady) return
    let cancelled = false
    const cleanups: (() => void)[] = []

    async function start() {
      const THREE = await import("three/webgpu")
      const { attribute, cos, float, mix, positionGeometry, positionLocal, sin, smoothstep, time, uniform, vec3 } = await import(
        "three/tsl"
      )
      if (cancelled || !canvas) return

      const renderer = new THREE.WebGPURenderer({ canvas, antialias: true, alpha: true })
      await renderer.init()
      if (cancelled) return renderer.dispose()
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      renderer.outputColorSpace = THREE.SRGBColorSpace

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20)
      camera.position.z = 4

      const points = sampleLogo()
      const n = points.length
      const logoPos = new Float32Array(n * 3)
      const globePos = new Float32Array(n * 3)
      const phase = new Float32Array(n)
      const shade = Array.from({ length: n }, () => [Math.random(), Math.random(), Math.random()]) // per-dot randomness, kept across themes
      const golden = Math.PI * (3 - Math.sqrt(5))
      points.forEach((p, i) => {
        const jitter = () => (Math.random() - 0.5) * 0.012 // breaks up the raster grid look
        logoPos.set([p.x + jitter(), p.y + jitter(), 0], i * 3)
        // Fibonacci sphere: even spread, no clumping at the poles
        const y = 1 - (i / (n - 1)) * 2
        const r = Math.sqrt(1 - y * y)
        globePos.set([Math.cos(golden * i) * r * RADIUS, y * RADIUS, Math.sin(golden * i) * r * RADIUS], i * 3)
        phase[i] = Math.random() * Math.PI * 2
      })

      // Palette for the theme on <html> right now. colour = logo ink, code = globe dots.
      // dark: orange dots, each a slightly different shade; light: VS Code Light+ syntax colours.
      const lightCode = ["#0000ff", "#af00db", "#267f99", "#001080", "#0070c1"]
      const palette = (colour: Float32Array, code: Float32Array) => {
        const css = getComputedStyle(document.documentElement)
        const ink = new THREE.Color(css.getPropertyValue("--foreground").trim())
        const signal = new THREE.Color(css.getPropertyValue("--signal").trim())
        const dark = document.documentElement.classList.contains("dark")
        points.forEach((p, i) => {
          const [a, b, c] = shade[i]
          const ic = (p.accent ? signal : ink).clone().lerp(signal, a * 0.35)
          colour.set([ic.r, ic.g, ic.b], i * 3)
          const s = dark
            ? new THREE.Color().setHSL(0.05 + b * 0.05, 0.95, 0.45 + c * 0.2)
            : new THREE.Color(lightCode[Math.floor(b * lightCode.length)])
          code.set([s.r, s.g, s.b], i * 3)
        })
      }
      // from -> to, blended by `tint`; at rest tint is 1 and only `to` shows
      const colourFrom = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)
      const codeFrom = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)
      const colourTo = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)
      const codeTo = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)
      palette(colourTo.array as Float32Array, codeTo.array as Float32Array)

      const plane = new THREE.PlaneGeometry(1, 1)
      const geometry = new THREE.InstancedBufferGeometry()
      geometry.setIndex(plane.index)
      // no uv attribute: WebGPU guarantees only 8 vertex buffers and this geometry already uses 8
      geometry.setAttribute("position", plane.getAttribute("position"))
      geometry.instanceCount = n
      geometry.setAttribute("logoPos", new THREE.InstancedBufferAttribute(logoPos, 3))
      geometry.setAttribute("globePos", new THREE.InstancedBufferAttribute(globePos, 3))
      geometry.setAttribute("colourFrom", colourFrom)
      geometry.setAttribute("codeFrom", codeFrom)
      geometry.setAttribute("colourTo", colourTo)
      geometry.setAttribute("codeTo", codeTo)
      geometry.setAttribute("phase", new THREE.InstancedBufferAttribute(phase, 1))

      // One uniform drives the morph for every particle: 0 = logo, 1 = globe.
      const globe = uniform(1)
      const tint = uniform(1) // 0 = old theme's palette, 1 = current
      const ph = attribute("phase", "float")
      const g = attribute("globePos", "vec3")
      const spin = time.mul(0.35)
      const spun = vec3(g.x.mul(cos(spin)).sub(g.z.mul(sin(spin))), g.y, g.x.mul(sin(spin)).add(g.z.mul(cos(spin))))
      const drift = vec3(sin(time.add(ph)), cos(time.mul(0.8).add(ph)), sin(time.mul(0.6).add(ph))).mul(0.03)

      const material = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, toneMapped: false })
      // orange on the globe, fading to logo ink as it gathers into PN
      const colour = mix(attribute("colourFrom", "vec3"), attribute("colourTo", "vec3"), tint)
      const code = mix(attribute("codeFrom", "vec3"), attribute("codeTo", "vec3"), tint)
      material.colorNode = mix(colour, code, globe)
      material.positionNode = positionLocal
        .mul(0.022)
        .add(mix(attribute("logoPos", "vec3"), spun.add(drift), globe))
      material.opacityNode = float(1).sub(smoothstep(0.35, 0.5, positionGeometry.xy.length()))
      scene.add(new THREE.Mesh(geometry, material))

      const resize = () => {
        const { width, height } = canvas.getBoundingClientRect()
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }
      resize()
      const observer = new ResizeObserver(resize)
      observer.observe(canvas)

      const progress = motionValue(1)
      threeEffect(globe, { value: progress })
      const render = () => renderer.render(scene, camera)
      frame.render(render, true)

      render() // first frame now, not on the next tick

      const tintValue = motionValue(1)
      threeEffect(tint, { value: tintValue })
      recolourRef.current = () => {
        // next frame: ThemeProvider's effect (runs after ours) has put the new class on <html> by then
        requestAnimationFrame(() => {
          ;(colourFrom.array as Float32Array).set(colourTo.array)
          ;(codeFrom.array as Float32Array).set(codeTo.array)
          palette(colourTo.array as Float32Array, codeTo.array as Float32Array)
          for (const a of [colourFrom, codeFrom, colourTo, codeTo]) a.needsUpdate = true
          // start when the theme goo reaches the globe (theme-toggle.tsx sets --goo-delay on every element)
          const delay = parseFloat(canvas.style.getPropertyValue("--goo-delay")) || 0
          tintValue.jump(0)
          animate(tintValue, 1, { duration: 0.5, delay: delay / 1000, ease: "easeOut" })
        })
      }

      cleanups.push(() => {
        recolourRef.current = null
        tintValue.stop()
        progress.stop()
        cancelFrame(render)
        observer.disconnect()
        geometry.dispose()
        material.dispose()
        renderer.dispose()
      })
    }

    start().catch((err) => console.error("ParticleMorph failed to start", err))
    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
    }
  }, [themeReady])

  return (
    <figure className={cn("relative", className)}>
      <canvas ref={canvasRef} aria-hidden className="size-full rounded-3xl" />
    </figure>
  )
}
