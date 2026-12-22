import { cn } from "@/lib/utils"

/** Prize or ranking of a project, as one plain line of text (no pill, no icon). */
export function AwardBadge({ award, className }: { award: string; className?: string }) {
  return <p className={cn("text-sm font-medium text-foreground", className)}>{award}</p>
}
