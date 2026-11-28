import type { Metadata } from "next"
import { Stack } from "@/components/stack"
import { profile } from "@/lib/data"

export const metadata: Metadata = { title: `Stack — ${profile.name}` }

export default function StackPage() {
  return <Stack />
}
