import { useSyncExternalStore } from "react"

// Tiny shared flag: the page hero waits for the full-screen intro to hand off.
let done = false
const subs = new Set<() => void>()

export function markIntroDone() {
  done = true
  subs.forEach((fn) => fn())
}

export function useIntroDone() {
  return useSyncExternalStore(
    (fn) => {
      subs.add(fn)
      return () => subs.delete(fn)
    },
    () => done,
    () => false
  )
}
