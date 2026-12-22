import { resolveProjectAssetHref } from "@/data/project-detail"
import { site } from "@/data/site"

const link = "text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"

/** Plain footer: when the page was last touched, and how to reach me. */
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">
      <p className="flex flex-wrap gap-x-3 gap-y-1">
        <span>Last updated {site.lastUpdated}</span>
        <span aria-hidden>·</span>
        <a className={link} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <span aria-hidden>·</span>
        <a className={link} href={site.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span aria-hidden>·</span>
        <a className={link} href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <span aria-hidden>·</span>
        <a className={link} href={resolveProjectAssetHref(site.resume)} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </p>
    </footer>
  )
}
