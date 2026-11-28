import type { Metadata } from "next"
import Image from "next/image"
import { profile } from "@/lib/data"

export const metadata: Metadata = { title: `About — ${profile.name}` }

function Chips({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <h2 className="text-sm font-semibold text-muted-foreground">{title}</h2>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {items.map((i) => (
          <li key={i} className="rounded-full border bg-background px-3 py-1 text-sm font-semibold">
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function AboutPage() {
  return (
    <section className="space-y-6 pt-2 lg:pt-6">
      {/* photo sits beside the heading and text, top-aligned with the badge */}
      <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-semibold">
            <span className="size-2 rounded-full bg-signal" />
            {profile.experience}
          </p>
          <h1 className="mt-5 font-heading text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
            About me
          </h1>
          <p className="mt-4 font-heading text-xl font-bold sm:text-2xl">{profile.title}</p>
          <div className="mt-6 space-y-4 text-base leading-relaxed">
            {profile.about.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-amber-300 dark:border-amber-200/70 bg-muted shadow-[0_0_28px_-6px_rgb(253_230_138/0.35)] lg:h-full lg:aspect-auto">
          <Image
            src="/about/prince.jpg"
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 400px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Chips title="Focused on" items={profile.focus} />
        <Chips title="Currently exploring" items={profile.exploring} />
        <Chips title="Quick facts" items={profile.facts} />
      </div>
    </section>
  )
}
