import type { Metadata } from "next"
import { Work } from "@/components/work"
import { profile } from "@/lib/data"

export const metadata: Metadata = { title: `Projects — ${profile.name}` }

export default function ProjectsPage() {
  return <Work />
}
