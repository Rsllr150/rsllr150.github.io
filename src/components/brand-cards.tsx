import { Fragment, type ReactNode } from "react"
import type { ExperienceDetail } from "@/data/experience-detail"

/*
 * Two experience cards dressed in their company's own art direction, borrowed from geste.dev and cirkles.ai.
 * Same facts as the rest of the site, only the dress changes.
 */

const base = import.meta.env.BASE_URL

/** `**bold**` spans, in the brand's strong colour. */
function Rich({ text, strong }: { text: string; strong: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className={`font-semibold ${strong}`}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* geste: paper, ink, a lime signal. Live cards and square markers.    */
/* ------------------------------------------------------------------ */

const G = {
  paper: "#F4F0E8",
  card: "#FBFAF5",
  line: "#E4DFD0",
  ink: "#14130C",
  muted: "#62615A",
  lime: "#C7EF30",
}

function LimeSquare({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`inline-block size-2 shrink-0 border border-[#14130C] bg-[#C7EF30] ${className}`} />
}

/** The card geste publishes next to a listing, filled with geste's own figures. */
function GesteLiveCard() {
  const rows = [
    { label: "Hub datasets indexed", value: "87,755" },
    { label: "Files fingerprinted", value: "~18M" },
    { label: "Pilot findings confirmed", value: "5 of 5" },
    { label: "Missed by the existing tool", value: "2 of 5" },
  ]
  return (
    <figure
      className="rounded-[14px] p-5 shadow-[0_1px_2px_rgba(20,19,12,0.05),0_24px_48px_-24px_rgba(20,19,12,0.25)] ring-1"
      style={{ backgroundColor: G.card, ["--tw-ring-color" as string]: G.line }}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[14px] font-medium">
          <span
            aria-hidden
            className="grid size-6 place-items-center rounded-full border font-mono text-[10px] font-bold"
            style={{ borderColor: G.ink }}
          >
            g.
          </span>
          geste live card
        </p>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em]"
          style={{ borderColor: G.line }}
        >
          <span aria-hidden className="size-1.5 rounded-full border border-[#14130C] bg-[#C7EF30]" />
          LIVE
        </span>
      </div>
      <p className="mt-4 text-[16px] font-medium">One public dataset</p>
      <p className="font-mono text-[11px]" style={{ color: G.muted }}>
        Pinned to one revision
      </p>
      <div className="mt-4 border-t pt-4" style={{ borderColor: G.line }}>
        <p className="flex items-baseline justify-between text-[13px]">
          <span style={{ color: G.muted }}>Usable minutes</span>
          <span className="font-mono text-[13px] font-bold">156 of 479</span>
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ backgroundColor: "#EBE7DA" }}>
          <div
            className="h-full rounded-full border border-[#14130C] bg-[#C7EF30] motion-safe:animate-[grow_1.2s_cubic-bezier(0.2,0.7,0.2,1)_0.3s_both]"
            style={{ width: `${(156 / 479) * 100}%` }}
          />
        </div>
      </div>
      <dl className="mt-4 space-y-2 border-t pt-4 text-[13px]" style={{ borderColor: G.line }}>
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-3">
            <dt style={{ color: G.muted }}>{r.label}</dt>
            <dd className="font-mono font-bold">{r.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 border-t pt-3 font-mono text-[10.5px]" style={{ borderColor: G.line, color: G.muted }}>
        Neutral third party · void if the files change
      </figcaption>
    </figure>
  )
}

export function GesteCard({ exp }: { exp: ExperienceDetail }) {
  const [hook, ...rest] = exp.context.split(": ")
  return (
    <article
      className="relative isolate grid gap-10 overflow-hidden rounded-[20px] p-6 ring-1 md:p-10 lg:grid-cols-[minmax(0,1fr)_300px]"
      style={{ backgroundColor: G.paper, color: G.ink, fontFamily: "var(--font-geste)", ["--tw-ring-color" as string]: G.line }}
    >
      {/* geste.dev's dotted field, faded toward the text */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(20,19,12,0.09)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(60%_80%_at_85%_40%,#000,transparent)]"
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="font-mono text-[20px] font-bold tracking-[-0.02em]">
            geste
            <LimeSquare className="ml-0.5 size-[7px]" />
          </p>
          <p className="font-mono text-[11px]" style={{ color: G.muted }}>
            Oct 2026 – now · {exp.location}
          </p>
        </div>
        <p
          className="mt-5 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px]"
          style={{ borderColor: G.line, backgroundColor: G.card }}
        >
          <span aria-hidden className="grid size-4 place-items-center rounded-full bg-[#14130C] text-[8px] font-bold text-[#FBFAF5]">
            g
          </span>
          {exp.title}
        </p>
        <h3 className="mt-5 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
          {hook}.
        </h3>
        <p className="mt-3 max-w-[38rem] text-[16px] leading-relaxed" style={{ color: G.muted }}>
          {rest.join(": ").replace(/^./, (c) => c.toUpperCase())} In production with a robot-data marketplace, through an API.
        </p>
        <ul className="mt-6 space-y-3">
          {exp.impact.map((line) => (
            <li key={line} className="flex gap-3 text-[15px] leading-relaxed" style={{ color: "#3B3A33" }}>
              <LimeSquare className="mt-[0.5em]" />
              <span>
                <Rich text={line} strong="text-[#14130C]" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {exp.tags.slice(0, 4).map((t) => (
              <li
                key={t}
                className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                style={{ borderColor: G.line, backgroundColor: G.card, color: G.muted }}
              >
                {t}
              </li>
            ))}
          </ul>
          <a
            href={`${base}experience/geste/`}
            className="group/cta inline-flex h-10 items-center gap-2 rounded-full bg-[#14130C] px-5 text-[14px] font-medium text-[#FBFAF5] no-underline transition-opacity hover:opacity-90"
          >
            The full story
            <span aria-hidden className="transition-transform duration-200 group-hover/cta:translate-x-0.5">
              →
            </span>
          </a>
        </div>
      </div>
      <div className="lg:pt-10">
        <GesteLiveCard />
        <p className="mt-3 font-mono text-[10.5px]" style={{ color: G.muted }}>
          Figures from geste&rsquo;s own checks, on public data and one pilot.
        </p>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* Cirkles: white, electric blue, a dotted globe. Pills and soft glass. */
/* ------------------------------------------------------------------ */

const C = {
  blue: "#0058FB",
  soft: "#F2F2F2",
}

/** The signature pair of interlaced ellipses, as a small app icon. */
function CirklesIcon({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid place-items-center rounded-[7px] bg-[#0058FB] ${className}`}>
      <svg viewBox="0 0 24 24" className="size-[70%]" fill="none" stroke="#fff" strokeWidth="2.2">
        <ellipse cx="12" cy="12" rx="9" ry="5" transform="rotate(35 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="5" transform="rotate(-35 12 12)" strokeOpacity="0.55" />
      </svg>
    </span>
  )
}

/** cirkles.ai's dotted globe: dots along nested arcs, densest at the rim. Deterministic. */
const GLOBE = (() => {
  const dots: { x: number; y: number; o: number }[] = []
  for (let ring = 0; ring < 9; ring++) {
    const r = 120 + ring * 26
    const n = 40 + ring * 9
    for (let k = 0; k <= n; k++) {
      const a = Math.PI + (Math.PI * k) / n
      dots.push({ x: 330 + r * Math.cos(a), y: 360 + r * Math.sin(a) * 0.92, o: 0.18 + ring * 0.05 })
    }
  }
  return dots
})()

function Globe() {
  return (
    <svg aria-hidden viewBox="0 0 660 380" className="absolute right-[-12%] bottom-[-18%] -z-10 w-[85%] max-w-[720px]">
      <defs>
        <radialGradient id="cirkles-glow" cx="50%" cy="85%" r="60%">
          <stop offset="0%" stopColor="#0058FB" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0058FB" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="660" height="380" fill="url(#cirkles-glow)" />
      {GLOBE.map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="1.3" fill="#5B7FD6" fillOpacity={d.o} />
      ))}
      <path d="M 70 360 A 260 240 0 0 1 590 360" fill="none" stroke="#0058FB" strokeOpacity="0.18" />
    </svg>
  )
}

/** A case as the Cirkles analyst sees it, filled with the job's own figures. */
function CirklesPanel() {
  const rows = [
    { label: "Companies scored", value: "500,000+" },
    { label: "Accuracy vs incumbent", value: "+35%" },
    { label: "Tenants in production", value: "20+" },
  ]
  const squares = [
    ...Array.from({ length: 5 }, () => "bg-[#0058FB]"),
    ...Array.from({ length: 2 }, () => "border-[1.5px] border-[#0058FB] bg-white"),
    ...Array.from({ length: 50 }, () => "bg-black/[0.07]"),
  ]
  return (
    <figure className="rounded-[18px] bg-white/85 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-24px_rgba(0,88,251,0.35)] ring-1 ring-black/[0.06] backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2.5">
          <CirklesIcon className="size-7" />
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-black">Agent Cirkles</span>
            <span className="block text-[11px] text-black/50">Equipment financing</span>
          </span>
        </p>
        <span className="rounded-full bg-[#F2F2F2] px-2 py-0.5 text-[9.5px] font-medium tracking-[0.08em] text-black/50">
          ILLUSTRATION
        </span>
      </div>
      <dl className="mt-4 space-y-1.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 rounded-[10px] bg-[#F7F7F8] px-3 py-2 text-[13px]">
            <dt className="text-black/60">{r.label}</dt>
            <dd className="font-semibold text-black tabular-nums">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 rounded-[12px] ring-1 ring-black/[0.06] p-3">
        <p className="flex items-baseline justify-between gap-2">
          <span className="text-[12px] text-black/55">Forged payslips, client audit</span>
          <span className="font-[family-name:var(--font-cirkles-display)] text-[18px] font-semibold tracking-[-0.02em] text-black">
            5 of 7
          </span>
        </p>
        <div
          className="mt-2.5 grid w-fit grid-cols-[repeat(19,minmax(0,1fr))] gap-[3px]"
          role="img"
          aria-label="57 payslips: 5 forgeries caught, 2 missed, 50 genuine and none flagged"
        >
          {squares.map((c, i) => (
            <span key={i} className={`size-[9px] rounded-[2px] ${c}`} />
          ))}
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-black/55">
          <span aria-hidden className="size-1.5 rounded-full bg-[#3AEC43]" />
          Zero false positives on 50 genuine payslips
        </p>
      </div>
      <div className="mt-3 flex gap-1.5 text-[10.5px] font-medium">
        <span className="rounded-full bg-[#E5F1FE] px-2 py-0.5 text-[#0058FB]">Approve</span>
        <span className="rounded-full bg-[#0058FB] px-2 py-0.5 text-white">Review</span>
        <span className="rounded-full bg-[#F2F2F2] px-2 py-0.5 text-black/55">Reject</span>
        <span className="ml-auto self-center text-black/45">risk 0 to 100</span>
      </div>
    </figure>
  )
}

export function CirklesCard({ exp }: { exp: ExperienceDetail }) {
  return (
    <article
      className="relative isolate grid gap-10 overflow-hidden rounded-[24px] bg-white p-6 ring-1 ring-black/[0.06] md:p-10 lg:grid-cols-[minmax(0,1fr)_320px]"
      style={{ fontFamily: "var(--font-cirkles)" }}
    >
      <Globe />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <a href={exp.site} target="_blank" rel="noopener noreferrer" aria-label="cirkles.ai">
            <img src={`${base}images/brands/cirkles-logo.svg`} alt="Cirkles" width={88} height={36} className="h-7 w-auto" />
          </a>
          <p className="text-[12px] text-black/50">June 2025 to November 2026 · Paris (remote)</p>
        </div>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] p-0.5 pr-3 text-[12px] text-black/65 ring-1 ring-black/[0.06]">
          <span className="rounded-full px-2.5 py-0.5 font-medium text-white" style={{ backgroundColor: C.blue }}>
            {exp.title}
          </span>
          1.5 years, seed funded
        </p>
        <h3 className="mt-5 font-[family-name:var(--font-cirkles-display)] text-[clamp(1.85rem,3.2vw,2.5rem)] leading-[1.04] font-semibold tracking-[-0.015em] [word-spacing:0.08em] text-black">
          ML against financing fraud.
          <br />
          From zero to paying banks.
        </h3>
        <p className="mt-3 max-w-[38rem] text-[16px] leading-relaxed text-black/55">
          A fraud detection SaaS for lenders. I built the scoring engine, the backend and the infrastructure, on a team of
          three engineers.
        </p>
        <ul className="mt-6 space-y-3">
          {exp.impact.map((line) => (
            <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-black/65">
              <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ backgroundColor: C.blue }} />
              <span>
                <Rich text={line} strong="text-black" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {exp.tags.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full bg-[#F2F2F2] px-3 py-1 text-[12px] text-black/70 ring-1 ring-black/[0.04]">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={`${base}experience/cirkles/`}
            className="group/cta inline-flex h-10 items-center gap-2 rounded-[10px] bg-black px-5 text-[14px] font-medium text-white no-underline transition-opacity hover:opacity-85"
          >
            The full story
            <span aria-hidden className="text-white/70 transition-transform duration-200 group-hover/cta:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
      <div className="lg:pt-10">
        <CirklesPanel />
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* Shared frame for the two market-finance cards                       */
/* ------------------------------------------------------------------ */

type Dress = {
  bg: string
  ink: string
  muted: string
  accent: string
  soft: string
  panel: string
  line: string
}

function FinanceCard({
  exp,
  dress,
  wordmark,
  headline,
  lead,
  panel,
  backdrop,
}: {
  exp: ExperienceDetail
  dress: Dress
  wordmark: string
  headline: string
  lead: string
  panel: ReactNode
  backdrop?: ReactNode
}) {
  const [from, to] = exp.duration.split(" — ")
  return (
    <article
      className="relative isolate grid gap-10 overflow-hidden rounded-[22px] p-6 md:p-10 lg:grid-cols-[minmax(0,1fr)_320px]"
      style={{ backgroundColor: dress.bg, color: dress.ink }}
    >
      {backdrop}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="font-heading text-[20px] font-semibold tracking-[-0.02em]">
            {wordmark}
            <span aria-hidden className="ml-[0.1em] inline-block h-[0.14em] w-[0.5em] align-baseline" style={{ backgroundColor: dress.accent }} />
          </p>
          <p className="font-mono text-[11px]" style={{ color: dress.muted }}>
            {from.replace(/(\w{3})\w* /, "$1 ")} – {to.replace(/(\w{3})\w* /, "$1 ")} · {exp.location}
          </p>
        </div>
        <p
          className="mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px]"
          style={{ backgroundColor: dress.soft, color: dress.ink }}
        >
          <span aria-hidden className="size-1.5 rounded-full" style={{ backgroundColor: dress.accent }} />
          {exp.title}
        </p>
        <h3 className="mt-5 font-heading text-[clamp(1.75rem,3vw,2.3rem)] leading-[1.06] font-semibold tracking-[-0.03em]">
          {headline}
        </h3>
        <p className="mt-3 max-w-[38rem] text-[16px] leading-relaxed" style={{ color: dress.muted }}>
          {lead}
        </p>
        <ul className="mt-6 space-y-3">
          {exp.impact.map((line) => (
            <li key={line} className="flex gap-3 text-[15px] leading-relaxed" style={{ color: dress.ink, opacity: 0.86 }}>
              <span aria-hidden className="mt-[0.55em] size-2 shrink-0" style={{ backgroundColor: dress.accent }} />
              <span>
                <Rich text={line} strong="" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {exp.tags.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full px-2.5 py-0.5 font-mono text-[11px]" style={{ backgroundColor: dress.soft, color: dress.ink }}>
                {t}
              </li>
            ))}
          </ul>
          <a
            href={`${base}experience/${exp.slug}/`}
            className="group/cta inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-medium no-underline transition-opacity hover:opacity-90"
            style={{ backgroundColor: dress.ink, color: dress.bg }}
          >
            The full story
            <span aria-hidden className="transition-transform duration-200 group-hover/cta:translate-x-0.5">
              →
            </span>
          </a>
        </div>
      </div>
      <div className="lg:pt-10">{panel}</div>
    </article>
  )
}

function PanelFrame({ dress, title, children, note }: { dress: Dress; title: string; children: ReactNode; note: string }) {
  return (
    <figure
      className="rounded-[16px] p-5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)] ring-1"
      style={{ backgroundColor: dress.panel, ["--tw-ring-color" as string]: dress.line }}
    >
      <p className="font-mono text-[11px]" style={{ color: dress.muted }}>
        {title}
      </p>
      {children}
      <figcaption className="mt-4 border-t pt-3 font-mono text-[10.5px]" style={{ borderColor: dress.line, color: dress.muted }}>
        {note}
      </figcaption>
    </figure>
  )
}

function Metric({ dress, label, value }: { dress: Dress; label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-t py-2 text-[13px]" style={{ borderColor: dress.line }}>
      <dt style={{ color: dress.muted }}>{label}</dt>
      <dd className="font-mono font-bold tabular-nums">{value}</dd>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* CM-CIC: navy, a red mark, light blue for the posterior             */
/* ------------------------------------------------------------------ */

const CIC: Dress = {
  bg: "#1E2C70",
  ink: "#FFFFFF",
  muted: "rgba(214,228,250,0.72)",
  accent: "#FF4D5E",
  soft: "rgba(143,179,232,0.16)",
  panel: "#16215A",
  line: "rgba(143,179,232,0.2)",
}

/** Impact grows like a square root; the credible band widens with size. Schematic, same as the case study. */
const IMPACT = Array.from({ length: 33 }, (_, i) => {
  const t = i / 32
  return { x: 12 + t * 256, y: 118 - 92 * Math.sqrt(t), band: 4 + 26 * t }
})

function CmCicPanel() {
  const line = IMPACT.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")
  const band =
    IMPACT.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${(p.y - p.band).toFixed(1)}`).join(" ") +
    " " +
    [...IMPACT].reverse().map((p) => `L${p.x.toFixed(1)},${(p.y + p.band).toFixed(1)}`).join(" ") +
    " Z"
  const cut = IMPACT[22]
  return (
    <PanelFrame dress={CIC} title="Market impact, with its credible band" note="Schematic shape. Desk data stays inside the bank.">
      <svg viewBox="0 0 280 140" className="mt-3 w-full" role="img" aria-label="Impact rises with order size; the uncertainty band widens, and pacing slows where it is wide">
        <line x1="12" y1="122" x2="272" y2="122" stroke="rgba(143,179,232,0.35)" />
        <path d={band} fill="rgba(143,179,232,0.22)" />
        <path d={line} fill="none" stroke="#FFFFFF" strokeWidth="2" />
        <line x1={cut.x} y1="14" x2={cut.x} y2="122" stroke="#FF4D5E" strokeDasharray="3 3" />
        <rect x={cut.x + 4} y="14" width="76" height="14" fill="#FF4D5E" />
        <text x={cut.x + 8} y="24.5" fontSize="8.5" fill="#fff" fontFamily="ui-monospace, monospace">
          slow down here
        </text>
        <text x="12" y="135" fontSize="8" fill="rgba(214,228,250,0.7)" fontFamily="ui-monospace, monospace">
          order size →
        </text>
      </svg>
      <dl className="mt-3">
        <Metric dress={CIC} label="R², out of sample" value="0.68" />
        <Metric dress={CIC} label="NLL vs baselines" value="−25%" />
        <Metric dress={CIC} label="Shortfall, large orders" value="−1.8 bps" />
      </dl>
    </PanelFrame>
  )
}

export function CmCicCard({ exp }: { exp: ExperienceDetail }) {
  return (
    <FinanceCard
      exp={exp}
      dress={CIC}
      wordmark="CM-CIC"
      headline="A Bayesian market-impact model, run by the desk every day."
      lead="Buy-side, between research and execution. The model forecasts impact and how sure it is, and the pacing slows down when it isn't."
      panel={<CmCicPanel />}
      backdrop={
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_90%_10%,rgba(143,179,232,0.22),transparent_70%)]"
        />
      }
    />
  )
}

/* ------------------------------------------------------------------ */
/* ODDO BHF: forest green, cream, a red signal                         */
/* ------------------------------------------------------------------ */

const ODDO: Dress = {
  bg: "#003D39",
  ink: "#F7F4F2",
  muted: "rgba(214,230,214,0.72)",
  accent: "#E2443B",
  soft: "rgba(185,211,185,0.14)",
  panel: "#002B28",
  line: "rgba(185,211,185,0.2)",
}

function OddoPanel() {
  const steps = ["Fill", "P&L", "TCA"]
  return (
    <PanelFrame dress={ODDO} title="Fill to P&L and TCA, the same day" note="Fill quality goes back into the algo choice.">
      <div className="mt-4 flex items-center gap-1.5">
        {steps.map((s, i) => (
          <Fragment key={s}>
            <span
              className="flex-1 rounded-[8px] px-2 py-2 text-center font-mono text-[12px] font-bold ring-1"
              style={{ ["--tw-ring-color" as string]: ODDO.line, backgroundColor: i === 2 ? ODDO.accent : ODDO.soft, color: ODDO.ink }}
            >
              {s}
            </span>
            {i < steps.length - 1 ? (
              <span aria-hidden className="font-mono text-[12px]" style={{ color: ODDO.muted }}>
                →
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>
      <div className="mt-2 flex justify-end pr-6">
        <span className="font-mono text-[10.5px]" style={{ color: ODDO.muted }}>
          ↩ back into the algo choice
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["VWAP", "Dark", "Liquidity seeker"].map((a) => (
          <span key={a} className="rounded-full px-2 py-0.5 font-mono text-[10.5px]" style={{ backgroundColor: ODDO.soft }}>
            {a}
          </span>
        ))}
      </div>
      <dl className="mt-3">
        <Metric dress={ODDO} label="Parameters in the pipeline" value="400+" />
        <Metric dress={ODDO} label="Trades a day" value="20,000+" />
        <Metric dress={ODDO} label="Desk tools shipped" value="12" />
      </dl>
    </PanelFrame>
  )
}

export function OddoCard({ exp }: { exp: ExperienceDetail }) {
  return (
    <FinanceCard
      exp={exp}
      dress={ODDO}
      wordmark="ODDO BHF"
      headline="From fill to P&L and TCA, the same day."
      lead="Front office, between the traders and IT. I rebuilt the path the desk trusted, then shipped the tools on top of it."
      panel={<OddoPanel />}
      backdrop={
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(185,211,185,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(185,211,185,0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(60%_80%_at_85%_30%,#000,transparent)]"
        />
      }
    />
  )
}
