"use client"

import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import Image from "next/image"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { Phone } from "@/components/phone"
import { cn } from "@/lib/utils"

// Thumbnail and details modal share one `sizes`, so opening reuses the already-loaded image
// instead of fetching a bigger one mid-animation.
const SIZES = "(min-width: 1024px) 720px, 100vw"

// Thumbnail that expands into a full-screen preview via a shared layoutId (motion's "Modal: Shared layout" pattern).
// `contain` shows the whole image (certificates of mixed shapes) instead of cropping to fill.
// `details` turns the modal into image-left, details-right; `gallery` adds thumbnails there to flip between shots.
// `trigger` replaces the card thumbnail (a phone stack) and shows the gallery as phone screens.
export function ScreenshotPreview({
  id,
  src,
  alt,
  contain,
  details,
  gallery,
  trigger,
}: {
  id: string
  src: string
  alt: string
  contain?: boolean
  details?: ReactNode
  gallery?: string[]
  trigger?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [used, setUsed] = useState(false)
  const [idx, setIdx] = useState(0)
  const [zoom, setZoom] = useState(false)
  const list = gallery ?? [src]
  const portrait = !!trigger

  useEffect(() => {
    if (!open) return
    // Escape backs out one level: full-size image first, then the modal
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      if (zoom) setZoom(false)
      else setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, zoom])

  const shot = (sizes: string, img = src, fit = contain) => (
    <Image src={img} alt={alt} fill sizes={sizes} className={fit ? "object-contain" : "object-cover object-top"} />
  )

  // only one element owns the layoutId at a time; the spacer holds the card's height while open
  const thumb = open ? (
    portrait ? (
      <div aria-hidden className="invisible">
        {trigger}
      </div>
    ) : (
      <div className="aspect-video w-full" />
    )
  ) : (
    <motion.button
      type="button"
      layoutId={id}
      onClick={() => {
        setUsed(true)
        setIdx(0)
        setZoom(false)
        setOpen(true)
      }}
      aria-label={`Preview ${alt}`}
      className={cn(
        "group/shot relative block w-full cursor-zoom-in overflow-hidden rounded-xl",
        !portrait && "aspect-video border bg-muted"
      )}
      style={{ borderRadius: 12 }}
    >
      {trigger ?? shot(SIZES)}
      <span className="absolute inset-0 grid place-items-center bg-black/0 font-mono text-xs text-white opacity-0 transition group-hover/shot:bg-black/40 group-hover/shot:opacity-100">
        click to preview
      </span>
    </motion.button>
  )

  return (
    <>
      {thumb}

      {/* portal: the card's hover transform would otherwise trap `fixed` inside the card */}
      {/* mounted on first open so SSR never touches document; stays mounted so the close animation can play */}
      {used &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  className="fixed inset-0 z-[80] bg-black/80"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                />
                <div className="pointer-events-none fixed inset-0 z-[81] grid place-items-center p-4 sm:p-10">
                  {details ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      role="dialog"
                      aria-modal
                      aria-label={alt}
                      className="pointer-events-auto relative grid max-h-full w-full max-w-6xl gap-6 overflow-y-auto rounded-2xl border bg-card p-4 shadow-2xl sm:p-6 lg:grid-cols-[1.6fr_1fr] lg:items-center"
                    >
                      <div className="min-w-0 space-y-3">
                        <motion.div
                          layoutId={id}
                          onClick={() => setZoom(true)}
                          className={cn(
                            "group/main relative w-full cursor-zoom-in overflow-hidden border bg-muted",
                            portrait ? "h-[460px]" : "aspect-video"
                          )}
                          style={{ borderRadius: 12 }}
                        >
                          {list.length > 1 ? (
                            // every screenshot slides past in an endless loop (two copies, keyframe shifts -50%);
                            // hover pauses it so one can be clicked open full size
                            <div className="absolute inset-0 flex items-center">
                              <div
                                className={cn(
                                  "flex w-max animate-marquee items-center group-hover/main:[animation-play-state:paused]",
                                  portrait ? "h-full" : "h-4/5"
                                )}
                                style={{ animationDuration: `${list.length * 4}s` }}
                              >
                                {[...list, ...list].map((img, i) => (
                                  <button
                                    key={i}
                                    type="button"
                                    tabIndex={-1}
                                    aria-hidden
                                    onClick={() => setIdx(i % list.length)}
                                    className={cn("shrink-0", portrait ? "pr-5" : "h-full pr-3")}
                                  >
                                    {portrait ? (
                                      <Phone src={img} alt="" className="w-48" sizes="192px" />
                                    ) : (
                                      <span className="relative block aspect-video h-full overflow-hidden rounded-lg border bg-background shadow-lg">
                                        <Image
                                          src={img}
                                          alt=""
                                          fill
                                          sizes="480px"
                                          className="object-cover object-top"
                                        />
                                      </span>
                                    )}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ) : // whole screenshot here; only the card thumbnail crops to fill
                          portrait ? (
                            <div className="grid h-full place-items-center">
                              <Phone src={list[idx]} alt={alt} className="w-48" sizes="192px" />
                            </div>
                          ) : (
                            shot(SIZES, list[idx], true)
                          )}
                        </motion.div>
                        {list.length > 1 && (
                          <ThumbStrip>
                            {list.map((img, i) => (
                              <button
                                key={img}
                                type="button"
                                onClick={() => {
                                  setIdx(i)
                                  setZoom(true)
                                }}
                                aria-label={`Open screenshot ${i + 1} full size`}
                                className={cn(
                                  "relative shrink-0 cursor-zoom-in overflow-hidden rounded-md border opacity-70 transition hover:border-signal hover:opacity-100",
                                  portrait ? "aspect-[671/1440] w-10" : "aspect-video w-20 sm:w-24"
                                )}
                              >
                                <Image src={img} alt="" fill sizes="96px" className="object-cover object-top" />
                              </button>
                            ))}
                          </ThumbStrip>
                        )}
                      </div>
                      <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0, transition: { delay: 0.15 } }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        className="min-w-0"
                      >
                        {details}
                      </motion.div>
                      <button
                        type="button"
                        autoFocus
                        onClick={() => setOpen(false)}
                        aria-label="Close preview"
                        className="absolute top-3 right-3 grid size-8 place-items-center rounded-full border bg-background transition-colors hover:border-signal hover:text-signal"
                      >
                        <X className="size-4" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      layoutId={id}
                      role="dialog"
                      aria-modal
                      aria-label={alt}
                      onClick={() => setOpen(false)}
                      className="pointer-events-auto relative aspect-video w-full max-w-5xl cursor-zoom-out overflow-hidden border bg-muted shadow-2xl"
                      style={{ borderRadius: 16 }}
                    >
                      {shot("(min-width: 1024px) 1024px, 100vw")}
                      <button
                        type="button"
                        autoFocus
                        aria-label="Close preview"
                        className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-black/60 text-white"
                      >
                        <X className="size-4" />
                      </button>
                    </motion.div>
                  )}
                </div>
                <AnimatePresence>
                  {zoom && (
                    <motion.div
                      key="zoom"
                      role="dialog"
                      aria-modal
                      aria-label={`${alt}, full size`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      onClick={() => setZoom(false)}
                      className="fixed inset-0 z-[90] cursor-zoom-out bg-black/90 p-4 sm:p-8"
                    >
                      <div className="relative size-full">
                        <Image src={list[idx]} alt={alt} fill sizes="100vw" className="object-contain" />
                      </div>
                      <button
                        type="button"
                        autoFocus
                        aria-label="Close full-size image"
                        className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/15 text-white"
                      >
                        <X className="size-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}

// One row of thumbnails; arrows page through it instead of wrapping to a second row. Arrows show only when it overflows.
function ThumbStrip({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ left: false, right: false })
  const update = () => {
    const el = ref.current
    if (el) setEdges({ left: el.scrollLeft > 1, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 })
  }
  useEffect(update, [])
  const page = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" })
  const arrow =
    "grid size-7 shrink-0 place-items-center rounded-full border bg-card transition hover:border-signal disabled:opacity-30"
  const overflow = edges.left || edges.right
  return (
    <div className="flex items-center gap-2">
      {overflow && (
        <button
          type="button"
          aria-label="Previous screenshots"
          disabled={!edges.left}
          onClick={() => page(-1)}
          className={arrow}
        >
          <ChevronLeft className="size-4" />
        </button>
      )}
      <div ref={ref} onScroll={update} className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none]">
        {children}
      </div>
      {overflow && (
        <button
          type="button"
          aria-label="Next screenshots"
          disabled={!edges.right}
          onClick={() => page(1)}
          className={arrow}
        >
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  )
}
