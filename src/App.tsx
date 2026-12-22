import { Fragment, type ReactNode } from "react"
import { experienceDetails } from "@/data/experience-detail"
import { projectDetails, resolveProjectAssetHref } from "@/data/project-detail"
import { site } from "@/data/site"
import { ProjectBanner } from "@/components/project-art"
import { SiteFooter } from "@/components/site-footer"
import { CirklesCard, CmCicCard, GesteCard, OddoCard } from "@/components/brand-cards"
import type { ExperienceDetail } from "@/data/experience-detail"

/** Each job wears its company's dress: geste.dev, cirkles.ai, CM-CIC blues, ODDO BHF greens. */
const BRAND_CARDS: Record<string, (props: { exp: ExperienceDetail }) => ReactNode> = {
  geste: GesteCard,
  cirkles: CirklesCard,
  "cm-cic": CmCicCard,
  "oddo-bhf": OddoCard,
}

/*
 * Read in the order a recruiter reads: who, what was delivered, where, then the rest.
 * White page, one accent, a terminal and pixel charts. Monospace for anything a machine would print.
 */

const base = import.meta.env.BASE_URL
const container = "mx-auto w-full max-w-6xl px-6"
const link = "text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
const pillDark =
  "inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-white no-underline transition-opacity hover:opacity-85"
/** Every card on the page shares this: hairline ring, soft shadow, a small lift on hover. */
const card =
  "rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgba(20,20,20,0.04),0_8px_24px_-12px_rgba(20,20,20,0.08)]"
const cardHover =
  "transition-[transform,box-shadow] duration-300 ease-out motion-safe:hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(20,20,20,0.04),0_20px_40px_-16px_rgba(20,20,20,0.18)]"
const pillLight =
  "inline-flex h-11 items-center rounded-full border border-foreground/15 px-5 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground/40"

const nav = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
]

/** What the terminal prints: one line per job, then the results. All from the resume. */
const ls = [
  { dir: "geste/", role: "Cofounder & Engineering Lead", short: "Cofounder", when: "2026–now", slug: "geste", what: "Data quality for robot learning" },
  { dir: "cirkles/", role: "Founding Engineer, 1.5 yrs", short: "Founding Engineer", when: "2025–2026", slug: "cirkles", what: "ML SaaS for fraud detection" },
  { dir: "cm-cic/", role: "Junior Data Scientist", short: "Data Scientist", when: "2025", slug: "cm-cic", what: "Bayesian market-impact model" },
  { dir: "oddo-bhf/", role: "Data & Execution Analyst", short: "Execution Analyst", when: "2024", slug: "oddo-bhf", what: "Front-office trading data" },
]
/** Numbers in **bold** print bright; the rest prints dim, so the eye lands on the data. */
const grep = [
  { file: "cirkles", text: "prod ML SaaS for fraud detection, built **0 → 1**" },
  { file: "cirkles", text: "**paying bank clients**, seed round raised" },
  { file: "cirkles", text: "**500,000+** companies scored, **35%** more accurate" },
  { file: "geste", text: "**87,755** Hub datasets indexed, **~18M** files hashed" },
  { file: "geste", text: "**5 of 5** findings confirmed by a marketplace" },
  { file: "cm-cic", text: "**1.8 bps** less shortfall, run daily by the desk" },
]

/**
 * The seam between two sections: a thin copper rail with a lit top edge and a soft shadow under it,
 * so each section reads as its own band. Static, so the prerendered HTML is the final picture.
 */
function Rail() {
  return (
    <div aria-hidden className="rail relative z-10">
      <div className="rail-bar relative h-[3px] overflow-hidden bg-[linear-gradient(90deg,transparent,#18181B_18%,#18181B_82%,transparent)]">
        <div className="rail-sheen absolute inset-y-0 -left-1/3 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)]" />
      </div>
      <div className="absolute inset-x-0 top-full h-3 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),transparent)]" />
    </div>
  )
}

/** The hero's terminal: experience as a directory listing, results as a grep. Commands type, output fades in (CSS only). */
function Terminal() {
  // One clock for the whole session, so the sequence reads like someone typing.
  const ease = "cubic-bezier(0.2,0.7,0.2,1)"
  const lineIn = (delay: number) => ({
    className: "motion-safe:animate-[line-in_0.5s_var(--ease)_both]",
    style: { animationDelay: `${delay}s`, ["--ease" as string]: ease },
  })
  const typed = (cmd: string, delay: number) => (
    <span
      className="inline-block max-w-full overflow-hidden align-bottom whitespace-nowrap motion-safe:animate-[type_var(--dur)_steps(var(--n))_both]"
      style={{
        width: `${cmd.length}ch`,
        animationDelay: `${delay}s`,
        ["--n" as string]: cmd.length,
        ["--dur" as string]: `${cmd.length * 0.035}s`,
      }}
    >
      {cmd}
    </span>
  )
  const prompt = (
    <>
      <span className="text-[#8BD5A8]">romain</span>
      <span className="text-white/50">@berkeley</span> <span className="text-[#8FD3FF]">~</span>{" "}
      <span className="text-white/50">❯</span>{" "}
    </>
  )
  const row = "block rounded-md px-2 -mx-2 py-px no-underline transition-colors duration-200 hover:bg-white/[0.06]"
  const bright = (text: string) =>
    text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
      part.startsWith("**") ? (
        <span key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </span>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    )
  const cmd1 = "ls experience/"
  const cmd2 = "grep -h impact */README.md"
  const t2 = 0.35 + cmd1.length * 0.035 + 0.2 + ls.length * 0.08 + 0.35
  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-px rounded-[20px] bg-gradient-to-b from-white/60 to-transparent opacity-60" />
      <div className="relative overflow-hidden rounded-[20px] bg-[#0F100E] font-mono text-[13px] leading-6 text-white/65 shadow-[0_1px_0_rgba(255,255,255,0.06)_inset,0_30px_80px_-20px_rgba(60,30,10,0.45),0_10px_24px_-12px_rgba(0,0,0,0.4)] ring-1 ring-black/10">
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="size-3 rounded-full bg-[#FF5F57]/90" />
          <span className="size-3 rounded-full bg-[#FEBC2E]/90" />
          <span className="size-3 rounded-full bg-[#28C840]/90" />
          <span className="flex-1 text-center text-xs text-white/50">zsh · romain</span>
          <span className="w-12" />
        </div>
        <div className="overflow-x-auto px-5 pt-2 pb-5">
          <p className="text-white/85">
            {prompt}
            {typed(cmd1, 0.35)}
          </p>
          <ul className="mt-1 mb-4">
            {ls.map((l, i) => (
              <li key={l.dir} {...lineIn(0.35 + cmd1.length * 0.035 + 0.2 + i * 0.08)}>
                <a
                  href={`${base}experience/${l.slug}/`}
                  className={`${row} grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-center gap-3 text-white/85`}
                >
                  <span className="text-[#8FD3FF]">{l.dir}</span>
                  <span className="truncate">{l.role}</span>
                  <span className="text-white/45 tabular-nums">{l.when}</span>
                </a>
              </li>
            ))}
          </ul>
          <p {...lineIn(t2 - 0.1)} className={`${lineIn(t2 - 0.1).className} text-white/85`}>
            {prompt}
            {typed(cmd2, t2)}
          </p>
          <ul className="mt-1 mb-4">
            {grep.map((g, i) => (
              <li key={g.text} {...lineIn(t2 + cmd2.length * 0.035 + 0.2 + i * 0.09)}>
                <a href={`${base}experience/${g.file}/`} className={row}>
                  <span className="text-[#B8E986]">{g.file}</span>
                  <span className="text-white/35">:</span> {bright(g.text)}
                </a>
              </li>
            ))}
          </ul>
          <p {...lineIn(t2 + cmd2.length * 0.035 + 0.4 + grep.length * 0.09)}>
            {prompt}
            <span
              aria-hidden
              className="inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-white/80 motion-safe:animate-[cursor-blink_1.1s_steps(1)_infinite]"
            />
          </p>
        </div>
        {/* tmux-style status line */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#1F1F23] px-3 py-1 text-[11px] text-white/55">
          <span>
            [romain] <span className="font-semibold text-white/90">0:experience*</span> 1:impact 2:projects
          </span>
          <span className="hidden sm:inline">berkeley, ca</span>
        </div>
      </div>
    </div>
  )
}

/** How I work: a real project (a harness for coding agents) and the method behind every other one. */
const METHOD = [
  { n: "01", t: "Plan", d: "A planner session writes the brief, anchored to file:line. It never touches the code." },
  { n: "02", t: "Build", d: "Coding agents implement it in parallel, in a tmux mosaic I can watch." },
  { n: "03", t: "Gate", d: "A pass/fail command runs the slice's own checks. An edit outside the declared files fails it." },
  { n: "04", t: "Route", d: "Failures go back by type: a red test to the coder, a perimeter breach to the planner." },
]

function HowIWork({ project }: { project: (typeof projectDetails)[number] }) {
  return (
    <a
      href={`${base}projects/${project.slug}/`}
      className={`reveal group block overflow-hidden text-inherit no-underline ${card} ${cardHover}`}
    >
      <ProjectBanner slug={project.slug} title={project.title} />
      <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <p className="font-mono text-xs text-muted-foreground">agentic-wave · a project and a method</p>
          <p className="mt-3 font-heading text-[26px] leading-[1.12] font-medium tracking-[-0.02em]">
            The rules live in the machine, not in the prompt.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/75">
            A harness for Claude Code and Cursor, built with Nael Ghoundale and used on real lots, MaskON among them. Agents
            spend <strong className="font-semibold text-foreground">63%</strong> of their time exploring and{" "}
            <strong className="font-semibold text-foreground">3.7%</strong> writing, so the code is cheap. The
            coordination around it is what I engineer.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Tags tags={project.tags} />
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
              How it works
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {METHOD.map((m) => (
            <li key={m.n} className="relative border border-border bg-[#F6F6F7] p-4">
              <p className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>{m.n}</span>
                {m.t === "Gate" ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                    <span className="text-[#2F9E44]">pass</span>/<span className="text-brand">fail</span>
                  </span>
                ) : null}
              </p>
              <p className="mt-1.5 font-heading text-[17px] font-medium">{m.t}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-foreground/70">{m.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </a>
  )
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="reveal mb-10 scroll-mt-24 font-heading text-4xl font-medium tracking-tight md:text-5xl">
      {children}
    </h2>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Stack">
      {tags.slice(0, 4).map((tag) => (
        <li key={tag} className="rounded-full bg-foreground/5 px-2.5 py-1 font-mono text-xs text-foreground/75">
          {tag}
        </li>
      ))}
    </ul>
  )
}

function App() {
  const listed = projectDetails.filter((p) => p.listed !== false)
  const order = ["agentic-wave", "maskon", "botbot", "enedis-data-challenge", "high-order-acoustics"]
  const projects = [...listed].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-foreground">
      {/* Top bar */}
      <div className="sticky top-0 z-30 border-b border-border/70 bg-white/85 backdrop-blur">
        <div className={`${container} flex h-16 items-center justify-between gap-6`}>
          <a href={base} className="font-heading text-lg font-medium text-foreground no-underline">
            Romain Seiller
            <span
              aria-hidden
              className="ml-[0.1em] inline-block h-[0.13em] w-[0.5em] bg-brand align-baseline motion-safe:animate-[cursor-blink_1.1s_steps(1)_infinite]"
            />
          </a>
          <nav aria-label="Sections" className="flex items-center gap-6">
            <ul className="hidden gap-6 text-sm sm:flex">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-foreground/70 no-underline hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={resolveProjectAssetHref(site.resume)} target="_blank" rel="noopener noreferrer" className={pillDark}>
              Resume
            </a>
          </nav>
        </div>
      </div>

      {/* Intro: the quote, then what it meant in practice */}
      <header className="relative isolate overflow-hidden pt-10 md:pt-14">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(20,22,43,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_35%,#000,transparent)]"
        />

        <div className={`${container} hero-out grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-16`}>
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="relative inline-flex size-2 rounded-full bg-[#22A05B]" />
              Building geste · MEng, UC Berkeley
            </p>
            <h1 className="mt-5 font-heading text-[clamp(2.75rem,5.5vw,4.25rem)] leading-[1] font-medium tracking-[-0.04em] text-foreground">
              Romain Seiller
            </h1>
            <p className="mt-4 text-[clamp(1.2rem,1.8vw,1.45rem)] leading-snug font-medium tracking-[-0.01em] text-foreground/85">
              Software and ML engineer. I put ML into production.
            </p>
            <dl className="mt-8 max-w-[36rem] divide-y divide-border border-y border-border">
              {[
                { co: "Cirkles", href: "experience/cirkles/", role: "Founding engineer · 1.5 yrs", text: <>A <strong className="font-medium text-foreground">fraud-detection ML SaaS</strong>, from zero to <strong className="font-medium text-foreground">paying bank clients</strong> and a seed round. 500,000+ companies scored.</> },
                { co: "geste", href: "experience/geste/", role: "Cofounder · now", text: <>Independent checks of robot training data, <strong className="font-medium text-foreground">in production</strong> with a robot-data marketplace.</> },
              ].map((r) => (
                <div key={r.co} className="grid gap-1 py-4 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-5">
                  <dt>
                    <a href={`${base}${r.href}`} className="font-medium text-foreground no-underline hover:underline">{r.co}</a>
                    <span className="block font-mono text-[11px] text-muted-foreground">{r.role}</span>
                  </dt>
                  <dd className="text-[15.5px] leading-relaxed text-foreground/65">{r.text}</dd>
                </div>
              ))}
            </dl>
            <figure className="mt-7">
              <blockquote className="font-heading text-[17px] leading-snug font-medium tracking-[-0.01em] text-foreground/80">
                &ldquo;Truth is lived, not taught.&rdquo;
              </blockquote>
              <figcaption className="mt-1 text-[12.5px] text-muted-foreground">
                Hermann Hesse, <cite>The Glass Bead Game</cite>
              </figcaption>
            </figure>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={resolveProjectAssetHref(site.resume)} target="_blank" rel="noopener noreferrer" className={`${pillDark} gap-2 shadow-[0_8px_20px_-8px_rgba(20,20,20,0.5)]`}>
                Resume (PDF) <span aria-hidden>↓</span>
              </a>
              <a href={`mailto:${site.email}`} className={pillLight}>
                Email
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={`${pillLight} gap-1.5`}>
                LinkedIn <span aria-hidden className="text-foreground/40">↗</span>
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className={`${pillLight} gap-1.5`}>
                GitHub <span aria-hidden className="text-foreground/40">↗</span>
              </a>
            </div>
          </div>
          <Terminal />
        </div>

        {/* The four jobs, each in its own art */}
        <div className={`${container} mt-16 md:mt-20`}>
          <p className="mb-4 font-mono text-xs text-muted-foreground">Where I&rsquo;ve shipped</p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4" aria-label="Experience at a glance">
            {experienceDetails.map((exp) => (
              <li key={exp.slug}>
                <a
                  href={`${base}experience/${exp.slug}/`}
                  className={`group block overflow-hidden text-inherit no-underline ${card} ${cardHover}`}
                >
                  <div className="h-24 md:h-28">
                    <ProjectBanner slug={`exp:${exp.slug}`} title={exp.org} size="tile" as="p" />
                  </div>
                  <div className="px-3.5 py-3">
                    <p className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">{ls.find((l) => l.slug === exp.slug)?.short}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                        {ls.find((l) => l.slug === exp.slug)?.when}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">
                      {ls.find((l) => l.slug === exp.slug)?.what}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="h-20 md:h-24" />
      </header>
      <Rail />

      <main>
        {/* Experience: context, results, one chart */}
        <section aria-labelledby="experience" className="bg-[#F6F6F7] py-24 md:py-32">
          <div className={container}>
            <SectionTitle id="experience">Experience</SectionTitle>
            <div className="space-y-8">
              {experienceDetails.map((exp) => {
                const Card = BRAND_CARDS[exp.slug]
                return Card ? (
                  <div key={exp.slug} className="reveal">
                    <Card exp={exp} />
                  </div>
                ) : null
              })}
            </div>
          </div>
        </section>
        <Rail />

        {/* Projects */}
        <section aria-labelledby="projects" className="py-24 md:py-32">
          <div className={container}>
            <SectionTitle id="projects">Projects</SectionTitle>
            <p className="-mt-4 mb-10 max-w-[40rem] text-[17px] leading-relaxed text-foreground/65">
              First the way I build, because it shapes everything else. Then the projects it built.
            </p>
            <HowIWork project={projects[0]} />
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {projects.slice(1).map((project) => (
                <a
                  key={project.slug}
                  href={`${base}projects/${project.slug}/`}
                  className={`reveal group flex flex-col overflow-hidden text-inherit no-underline ${card} ${cardHover}`}
                >
                  <ProjectBanner slug={project.slug} title={project.title} />
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <p className="text-base leading-relaxed text-foreground/80">{project.summary}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                      <Tags tags={project.tags} />
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                        Read more
                        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <Rail />

        {/* About, education, awards */}
        <section aria-labelledby="about" className="bg-[#F6F6F7] py-24 md:py-32">
          <div className={`${container} grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}>
            <h2 id="about" className="scroll-mt-24 font-heading text-4xl font-medium tracking-tight md:text-5xl">
              About
            </h2>
            <div>
              <p className="max-w-prose text-lg leading-relaxed text-foreground/85">{site.about}</p>
              <h3 className="mt-10 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">Education</h3>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {site.education.map((e) => (
                  <li key={e.school} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                    <span>
                      <span className="font-medium">{e.school}</span>
                      <span className="text-muted-foreground">, {e.degree}</span>
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{e.when}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">Awards</h3>
              <div className="mt-2">
                {site.awards.map((award) => (
                  <a
                    key={award.projectSlug}
                    href={`${base}projects/${award.projectSlug}/`}
                    className={`${link} block w-fit py-1.5 text-base`}
                  >
                    {award.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <Rail />

        {/* Contact */}
        <section aria-labelledby="contact" className="bg-foreground py-20 text-white md:py-24">
          <div className={`${container} flex flex-wrap items-end justify-between gap-8`}>
            <div>
              <h2 id="contact" className="font-heading text-4xl font-medium tracking-tight md:text-5xl">
                Get in touch
              </h2>
              <p className="mt-3 text-lg text-white/75">Email is the fastest way to reach me.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-foreground no-underline"
              >
                {site.email}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-full border border-white/30 px-5 text-sm font-medium text-white no-underline hover:border-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <div className={`${container} pb-12`}>
          <SiteFooter />
        </div>
      </main>
    </div>
  )
}

export default App
