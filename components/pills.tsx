import { profile } from "@/lib/data"
import { cn } from "@/lib/utils"

// "6+ years building" badge above the home and About headings.
export function ExperiencePill({ className }: { className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-semibold", className)}>
      <span className="size-2 rounded-full bg-signal" />
      {profile.experience}
    </p>
  )
}

// Row of rounded text chips; `chip` sets the chip text size.
export function ChipList({ items, chip = "text-sm" }: { items: string[]; chip?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((i) => (
        <li key={i} className={cn("rounded-full border bg-background px-3 py-1 font-semibold", chip)}>
          {i}
        </li>
      ))}
    </ul>
  )
}
