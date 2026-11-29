import { cn } from "@/lib/utils"

// macOS-style close / minimise / zoom dots for window chrome.
export function WindowDots({ className = "size-2.5" }: { className?: string }) {
  return (
    <>
      {["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"].map((bg) => (
        <span key={bg} aria-hidden className={cn("rounded-full", bg, className)} />
      ))}
    </>
  )
}
