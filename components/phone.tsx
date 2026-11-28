import Image from "next/image"
import { cn } from "@/lib/utils"

// Portrait screenshot in an iPhone-style frame: thin titanium edge, slim black bezel, Dynamic Island, side buttons.
// Radii and parts are in % so the frame scales with whatever width the caller sets. The bezel is the screen's
// margin, not the frame's padding: % padding resolves against the parent's width, % margin on a child against the frame.
// object-cover fills the screen edge to edge; screenshots wider than the screen lose a sliver at each side.
export function Phone({
  src,
  alt,
  className,
  sizes = "176px",
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
}) {
  return (
    <span
      className={cn(
        "relative flex shrink-0 flex-col rounded-[16%/7.4%] bg-neutral-950 shadow-[0_0_0_1.5px_#a3a3a3,0_0_0_3px_#404040,0_24px_48px_-20px_rgb(0_0_0/0.6)] transition-transform duration-500",
        className
      )}
    >
      {/* side buttons: action + volume on the left, power on the right */}
      <span aria-hidden className="absolute top-[16%] -left-[3px] h-[4%] w-[3px] rounded-l-sm bg-neutral-500" />
      <span aria-hidden className="absolute top-[23%] -left-[3px] h-[8%] w-[3px] rounded-l-sm bg-neutral-500" />
      <span aria-hidden className="absolute top-[33%] -left-[3px] h-[8%] w-[3px] rounded-l-sm bg-neutral-500" />
      <span aria-hidden className="absolute top-[26%] -right-[3px] h-[12%] w-[3px] rounded-r-sm bg-neutral-500" />
      <span className="relative m-[3.5%] block aspect-[671/1440] overflow-hidden rounded-[13%/6%] bg-black ring-1 ring-white/15">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        <span
          aria-hidden
          className="absolute top-[2.2%] left-1/2 h-[3.6%] w-[33%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
        />
      </span>
    </span>
  )
}
