// Section label: "online" dot with a slow breathing halo, then the name in mono caps.
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
      <span aria-hidden className="relative flex size-2.5">
        <span className="absolute inset-0 animate-breathe rounded-full bg-emerald-500" />
        <span className="relative size-2.5 rounded-full bg-emerald-500" />
      </span>
      {children}
    </p>
  )
}
