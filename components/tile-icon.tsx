"use client"

import type { JiggiconComponent, JiggiconHandle } from "jiggicons-react"
import { useEffect, useRef } from "react"

// Jiggicon that plays when its whole card (closest `.group` ancestor) is hovered, not only the icon itself.
export function TileIcon({ icon: Icon, className }: { icon: JiggiconComponent; className?: string }) {
  const ref = useRef<JiggiconHandle>(null)
  useEffect(() => {
    const card = ref.current?.element?.closest(".group")
    if (!card) return
    const play = () => ref.current?.play()
    card.addEventListener("mouseenter", play)
    return () => card.removeEventListener("mouseenter", play)
  }, [])
  return <Icon ref={ref} animate="none" className={className} />
}
