// PN_ monogram: rounded geometric P and N with a terminal cursor underneath.
export const LOGO_P = "M8 46V10h12a9 9 0 0 1 0 18H8"
export const LOGO_N = "M36 46V10l20 36V10"
export const LOGO_CURSOR = { x: 5, y: 52, width: 22, height: 6, rx: 2 }

export function Logo({ className, accent = "currentColor" }: { className?: string; accent?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={LOGO_P} />
      <path d={LOGO_N} />
      <rect {...LOGO_CURSOR} fill={accent} stroke="none" />
    </svg>
  )
}
