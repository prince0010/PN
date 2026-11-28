export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
      <span className="text-signal">{"//"}</span> {children}
    </p>
  )
}
