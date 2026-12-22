import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExperienceImageCard } from "@/components/experience-image-card"
import { ProjectDownloadLinks } from "@/components/project-download-links"
import { AwardBadge } from "@/components/award-badge"
import { getProjectBySlug, projectDetails, resolveProjectAssetHref } from "@/data/project-detail"
import { ProjectBanner, getProjectTheme } from "@/components/project-art"
import { site } from "@/data/site"
import { BlueprintMarks } from "@/components/blueprint"
import { SiteFooter } from "@/components/site-footer"
import { isGalleryImageFileAvailable } from "@/lib/gallery-image-available"

type Props = {
  slug: string
}

export default function ProjectPosterPage({ slug }: Props) {
  const project = getProjectBySlug(slug)
  const baseUrl = import.meta.env.BASE_URL
  const homeUrl = `${baseUrl}`
  const listed = projectDetails.filter((p) => p.listed !== false)
  const others = listed.filter((p) => p.slug !== slug)
  const index = listed.findIndex((p) => p.slug === slug)
  const next = listed[(index + 1) % listed.length]

  const galleryItemsOnDisk = project
    ? project.gallery.filter(
        (item) => item.imageHref && isGalleryImageFileAvailable(item.imageHref),
      )
    : []

  const theme = getProjectTheme(slug)
  const accent = theme?.accent
  const headingStyle = accent ? { color: accent } : undefined

  if (!project) {
    return (
      <div className="relative min-h-screen px-6 py-24">
        <p className="text-sm text-muted-foreground">Project not found.</p>
        <Button className="mt-4 rounded-none" nativeButton={false} render={<a href={homeUrl} />}>
          Back home
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-hatch relative min-h-screen overflow-x-clip">
      <div className="bg-column relative z-10 mx-auto min-h-screen max-w-5xl px-4 pt-24 pb-36 md:px-6 lg:border-x lg:border-border">
        <BlueprintMarks railsFrom="lg" />
        {/* Nav links above poster */}
        <p className="mb-8 font-mono text-xs font-bold text-muted-foreground">
          <a href={homeUrl} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            ← Home
          </a>
          {others.map((other) => (
            <span key={other.slug} className="hidden md:inline">
              <span className="mx-2 text-border">/</span>
              <a
                href={`${baseUrl}projects/${other.slug}/`}
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {other.title}
              </a>
            </span>
          ))}
        </p>

        {/* Poster frame */}
        <div
          className="border-4 border-foreground/15 bg-card p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.05)] md:p-2"
          style={accent ? { borderColor: `${accent}33` } : undefined}
        >
          <div className="border border-border bg-card p-6 md:p-10 lg:p-12">
            <ProjectBanner
              slug={project.slug}
              title={project.title}
              as="h1"
              size="poster"
              className="-mx-6 -mt-6 mb-8 md:-mx-10 md:-mt-10 lg:-mx-12 lg:-mt-12"
            />
            {/* Top banner */}
            <div className="mb-8 flex flex-col gap-2 border-b-2 border-border pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-bold text-muted-foreground">
                  Poster session
                </p>
                <p className="mt-1 font-mono text-xs text-foreground/60">{project.venue}</p>
              </div>
              <div className="text-left font-mono text-sm text-muted-foreground md:text-right">
                <span className="text-foreground">{project.year}</span>
              </div>
            </div>

            {/* Title block */}
            <header className="mb-10 text-center">
              {project.followUp ? (
                <p className="mb-5">
                  <a
                    href={resolveProjectAssetHref(project.followUp.href)}
                    className="font-mono text-xs font-bold text-foreground underline underline-offset-4 hover:no-underline"
                  >
                    {project.followUp.label}
                  </a>
                </p>
              ) : null}
              {theme ? null : (
                <h1 className="text-balance font-mono text-2xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl">
                  {project.title}
                </h1>
              )}
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-[1.6] text-muted-foreground md:text-[17px]">
                {project.subtitle}
              </p>
              {project.award ? (
                <div className="mt-5 flex justify-center">
                  <AwardBadge award={project.award} className="text-sm" />
                </div>
              ) : null}
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-none text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <ProjectDownloadLinks
                paperHref={project.paperHref}
                posterHref={project.posterHref}
                repoHref={project.repoHref}
                className="mt-8 justify-center"
                buttonSize="default"
              />
            </header>

            {/* Abstract: full width band */}
            <section className="mb-8 border border-border bg-secondary/30 p-5 md:p-6">
              <h2 className="mb-3 font-mono text-[11px] font-bold text-foreground/65" style={headingStyle}>
                Abstract
              </h2>
              <p className="max-w-prose text-pretty text-base leading-[1.6] text-foreground/80 md:text-[17px]">{project.abstract}</p>
            </section>

            {/* Two-column panels */}
            <div className="mb-8 grid gap-4 md:grid-cols-2 md:gap-6">
              <Card className="border-border bg-card/80">
                <CardHeader className="border-b border-border pb-3">
                  <CardTitle className="font-mono text-[11px] font-bold text-foreground/70" style={headingStyle}>
                    Problem
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-base leading-[1.6] text-foreground/80">{project.problem}</p>
                </CardContent>
              </Card>
              <Card className="border-border bg-card/80">
                <CardHeader className="border-b border-border pb-3">
                  <CardTitle className="font-mono text-[11px] font-bold text-foreground/70" style={headingStyle}>
                    Approach
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-base leading-[1.6] text-foreground/80">{project.approach}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-10 border-border bg-muted/20">
              <CardHeader className="border-b border-border pb-3">
                <CardTitle className="font-mono text-[11px] font-bold text-foreground/70" style={headingStyle}>
                  Results & outlook
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-base leading-[1.6] text-foreground/80">{project.outcome}</p>
              </CardContent>
            </Card>

            {/* Figures: only slots with a real file under public/images/ at build time */}
            {galleryItemsOnDisk.length > 0 ? (
              <section>
                <h2 className="mb-4 text-center font-mono text-xs font-bold text-muted-foreground">
                  Figures
                </h2>
                <div className={`grid gap-4 sm:grid-cols-1 ${galleryItemsOnDisk.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
                  {galleryItemsOnDisk.map((item) => (
                    <ExperienceImageCard
                      key={item.id}
                      caption={item.caption}
                      src={resolveProjectAssetHref(item.imageHref!)}
                    />
                  ))}
                </div>
              </section>
            ) : null}

            {/* Footer strip on poster */}
            <div className="mt-12 border-t-2 border-border pt-6 text-center">
              <p className="font-mono text-xs text-muted-foreground">
                {site.posterCredit}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" className="rounded-none" nativeButton={false} render={<a href={homeUrl} />}>
            Back to portfolio
          </Button>
          <Button variant="outline" className="rounded-none" nativeButton={false} render={<a href={`${baseUrl}projects/${next.slug}/`} />}>
            Next: {next.title} →
          </Button>
        </div>
        <SiteFooter />
      </div>

    </div>
  )
}
