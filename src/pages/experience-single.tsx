import type { CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExperienceImageCard } from "@/components/experience-image-card"
import { ExperienceFigures } from "@/components/experience-figures"
import { ResumeChip } from "@/components/resume-chip"
import { RichText } from "@/components/rich-text"
import { ProjectBanner } from "@/components/project-art"
import { BlueprintMarks } from "@/components/blueprint"
import { SiteFooter } from "@/components/site-footer"
import { experienceDetails, getExperienceBySlug } from "@/data/experience-detail"
import { resolveProjectAssetHref } from "@/data/project-detail"
import { site } from "@/data/site"
import { isGalleryImageFileAvailable } from "@/lib/gallery-image-available"

type Props = {
  slug: string
}

/**
 * geste and Cirkles pages wear their company's own art direction (geste.dev, cirkles.ai):
 * the page's colour tokens and typeface are swapped on the whole tree, the layout stays the same.
 */
const BRAND: Record<string, { page: CSSProperties; outer: CSSProperties; heading: string }> = {
  geste: {
    page: {
      ["--background" as string]: "#FBFAF5",
      ["--foreground" as string]: "#14130C",
      ["--muted-foreground" as string]: "#62615A",
      ["--border" as string]: "#E4DFD0",
      ["--secondary" as string]: "#F4F0E8",
      fontFamily: "var(--font-geste)",
    },
    outer: { backgroundColor: "#F4F0E8", backgroundImage: "radial-gradient(rgba(20,19,12,0.08) 1px, transparent 1.2px)", backgroundSize: "22px 22px" },
    heading: "font-[family-name:var(--font-geste)] font-semibold tracking-[-0.035em]",
  },
  "cm-cic": {
    page: {
      ["--background" as string]: "#FFFFFF",
      ["--foreground" as string]: "#0E1A4A",
      ["--muted-foreground" as string]: "#4A5578",
      ["--border" as string]: "#DCE4F2",
      ["--secondary" as string]: "#EEF3FB",
    },
    outer: { backgroundColor: "#EEF3FB", backgroundImage: "radial-gradient(55% 45% at 50% 0%, rgba(30,44,112,0.14), transparent 70%)" },
    heading: "font-heading font-semibold tracking-[-0.03em]",
  },
  "oddo-bhf": {
    page: {
      ["--background" as string]: "#FBFAF7",
      ["--foreground" as string]: "#0F2A27",
      ["--muted-foreground" as string]: "#50615E",
      ["--border" as string]: "#DDE5DF",
      ["--secondary" as string]: "#EEF2EE",
    },
    outer: {
      backgroundColor: "#EEF2EE",
      backgroundImage:
        "linear-gradient(rgba(0,61,57,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,61,57,0.05) 1px, transparent 1px)",
      backgroundSize: "28px 28px",
    },
    heading: "font-heading font-semibold tracking-[-0.03em]",
  },
  cirkles: {
    page: {
      ["--background" as string]: "#FFFFFF",
      ["--foreground" as string]: "#0B0B0C",
      ["--muted-foreground" as string]: "#5C5C63",
      ["--border" as string]: "#EBEBEE",
      ["--secondary" as string]: "#F2F2F2",
      fontFamily: "var(--font-cirkles)",
    },
    outer: { backgroundColor: "#F5F5F7", backgroundImage: "radial-gradient(60% 50% at 50% 0%, rgba(0,88,251,0.10), transparent 70%)" },
    heading: "font-[family-name:var(--font-cirkles-display)] font-semibold tracking-[-0.01em] [word-spacing:0.08em]",
  },
}

export default function ExperienceSinglePage({ slug }: Props) {
  const exp = getExperienceBySlug(slug)
  const baseUrl = import.meta.env.BASE_URL
  const homeUrl = `${baseUrl}`
  const others = experienceDetails.filter((e) => e.slug !== slug)

  if (!exp) {
    return (
      <div className="relative min-h-screen px-6 py-24">
        <p className="text-sm text-muted-foreground">Experience not found.</p>
        <Button className="mt-4 rounded-none" nativeButton={false} render={<a href={homeUrl} />}>
          Back home
        </Button>
      </div>
    )
  }

  const brand = BRAND[exp.slug]
  const galleryItemsOnDisk = exp.gallery.filter(
    (item) => item.imageHref && isGalleryImageFileAvailable(item.imageHref),
  )

  return (
    <div className={`${brand ? "" : "bg-hatch"} relative min-h-screen overflow-x-clip`} style={brand ? { ...brand.page, ...brand.outer } : undefined}>
      <div className="bg-column relative z-10 mx-auto min-h-screen max-w-3xl px-6 pt-24 pb-32 lg:border-x lg:border-border">
        <BlueprintMarks railsFrom="lg" />
        <header className="mb-10 border-b border-border pb-8">
          <p className="mb-4 font-mono text-xs font-bold text-muted-foreground">
            <a href={homeUrl} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
              ← Home
            </a>
            {others.map((other) => (
              <span key={other.slug}>
                <span className="mx-2 text-border">/</span>
                <a
                  href={`${baseUrl}experience/${other.slug}/`}
                  className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {other.org}
                </a>
              </span>
            ))}
          </p>
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <h1 className="min-w-0 font-mono text-3xl font-bold tracking-tight text-foreground">{site.name}</h1>
            <ResumeChip className="mt-1.5" />
          </div>
        </header>

        <article>
          <ProjectBanner slug={`exp:${exp.slug}`} title={exp.org} as="h2" size="poster" className="mb-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.05)]" />
          <header className="mb-6">
            <h3 className={`${brand ? brand.heading : "font-mono font-bold tracking-tight"} text-2xl text-pretty text-foreground md:text-3xl`}>{exp.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              <span>{exp.location}</span>
              <span className="mx-2 text-border">|</span>
              <span className="font-mono text-xs tracking-wide">{exp.duration}</span>
            </p>
          </header>

          <div className="mb-6 flex flex-wrap gap-2">
            {exp.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="rounded-none text-xs">
                {tag}
              </Badge>
            ))}
          </div>


          <p className="mb-8 max-w-prose border-l-2 border-foreground/25 pl-4 text-[17px] leading-[1.6] text-foreground/85">
            {exp.constraint}
          </p>

          <div className="mb-10 max-w-prose space-y-4">
            {exp.description.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-[17px] leading-[1.6] text-foreground/80">
                <RichText text={paragraph} />
              </p>
            ))}
          </div>

          <div className="mb-10">
            <h3 className="mb-4 font-mono text-xs font-bold text-muted-foreground">
              <span className="text-foreground/25">{">"}</span> What I made
            </h3>
            <ul className="max-w-prose space-y-2">
              {exp.owned.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-[1.6] text-foreground/80">
                  <span className="mt-[0.7em] h-1 w-1 shrink-0 bg-foreground/50" aria-hidden />
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <ExperienceFigures slug={exp.slug} />

          {galleryItemsOnDisk.length > 0 ? (
            <div>
              <h3 className="mb-4 font-mono text-xs font-bold text-muted-foreground">
                <span className="text-foreground/25">{">"}</span> System
              </h3>
              <div className={galleryItemsOnDisk.length === 1 ? "max-w-3xl" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
                {galleryItemsOnDisk.map((item) => (
                  <ExperienceImageCard
                    key={item.id}
                    caption={item.caption}
                    src={resolveProjectAssetHref(item.imageHref!)}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </article>

        <SiteFooter />
      </div>

    </div>
  )
}
