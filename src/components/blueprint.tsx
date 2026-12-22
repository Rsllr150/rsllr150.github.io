import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

/** A "+" registration mark, centred on the point it sits on. */
function Cross({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute top-16 z-20 -mt-[6px] -ml-[6px] size-[13px]", className)}
      style={style}
    >
      <span className="absolute top-0 left-[6px] h-full w-px bg-foreground/70" />
      <span className="absolute top-[6px] left-0 h-px w-full bg-foreground/70" />
    </span>
  )
}

/**
 * Drawing marks for the framed column: a graduated ruler under the top hairline,
 * "+" marks where it crosses the column rails, and optionally the inner divider.
 * The parent must be `relative` and carry `bg-column`.
 */
export function BlueprintMarks({ railsFrom, divider }: { railsFrom: "md" | "lg" | "xl"; divider?: string }) {
  const rails = { md: "hidden md:block", lg: "hidden lg:block", xl: "hidden xl:block" }[railsFrom]
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-16 z-10 h-2.5 bg-[repeating-linear-gradient(90deg,rgba(26,26,26,0.22)_0_1px,transparent_1px_8px)] [mask-image:linear-gradient(#000,transparent)]"
      />
      <Cross className={rails} style={{ left: 0 }} />
      <Cross className={rails} style={{ left: "100%" }} />
      {divider ? <Cross className="hidden lg:block" style={{ left: divider }} /> : null}
    </>
  )
}
