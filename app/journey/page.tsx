import type { Metadata } from "next"
import { Journey } from "@/components/journey"
import { profile } from "@/lib/data"

export const metadata: Metadata = { title: `Journey — ${profile.name}` }

export default function JourneyPage() {
  return <Journey />
}
