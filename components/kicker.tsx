// Section label: short signal-coloured bar, then the name in mono caps.
export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
      <span aria-hidden className="h-0.5 w-6 rounded-full bg-signal" />
      {children}
    </p>
  )
}
