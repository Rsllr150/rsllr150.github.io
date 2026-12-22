import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * One art direction per project: a 2–3 colour palette, one static SVG motif, one accent typeface
 * (title only: body stays Geist, figures stay mono). Same banner template for every project;
 * only the art direction changes.
 */
export type ProjectTheme = {
  bg: string
  /** Title colour, ≥ 3:1 on `bg` (titles are large text). */
  title: string
  /** Accent font stack, title only. */
  font: string
  titleStyle?: CSSProperties
  /** Label chip, ≥ 4.5:1. */
  labelBg: string
  labelInk: string
  label: string
  /** Fades the motif under the title so it stays readable. */
  scrim: string
  /** Poster page: small headings and rules. */
  accent: string
  /** Optional square point after the title, as in the geste wordmark. */
  titleMark?: string
  /** Terminal cursor after the title; defaults to the title colour. */
  cursor?: string
  /** "meet": show the whole motif instead of cropping it (wide cards). */
  fit?: "meet"
}

const W = 800
const H = 300

/* Deterministic pseudo-random, so the motifs never change between builds. */
function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

const r1 = (v: number) => Math.round(v * 10) / 10

function pathOf(points: [number, number][]) {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join(" ")
}

/* ------------------------------------------------------------------ */
/* geste: lab instrument: joint trajectories, dead signal in orange   */
/* ------------------------------------------------------------------ */

const GESTE_DEAD: Record<number, [number, number]> = { 1: [470, 600], 3: [610, 750] }
const GESTE_TRACKS = [0, 1, 2, 3, 4].map((i) => {
  const base = 120 + i * 34
  const f = 0.011 + i * 0.0023
  const fn = (x: number) => base + 16 * Math.sin(x * f + i * 1.7) + 7 * Math.sin(x * f * 2.6 + i)
  const dead = GESTE_DEAD[i]
  const live: [number, number][][] = [[]]
  let flat: { y: number; x0: number; x1: number } | null = null
  for (let x = 0; x <= W; x += 4) {
    if (dead && x >= dead[0] && x <= dead[1]) {
      if (!flat) {
        flat = { y: fn(dead[0]), x0: dead[0], x1: dead[1] }
        live[live.length - 1].push([dead[0], flat.y])
        live.push([])
      }
      continue
    }
    if (flat && live[live.length - 1].length === 0) live[live.length - 1].push([flat.x1, flat.y])
    live[live.length - 1].push([x, fn(x)])
  }
  return { live: live.filter((s) => s.length > 1).map(pathOf), flat }
})

function GesteMotif() {
  return (
    <>
      <rect width={W} height={H} fill="#F3F5F6" />
      <g stroke="#2B2F33" strokeOpacity="0.07" strokeWidth="1">
        {Array.from({ length: 33 }, (_, i) => (
          <line key={`v${i}`} x1={i * 25} y1="0" x2={i * 25} y2={H} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 25} x2={W} y2={i * 25} />
        ))}
      </g>
      {GESTE_TRACKS.map((t, i) => (
        <g key={i}>
          {t.live.map((d, j) => (
            <path key={j} d={d} fill="none" stroke="#2B2F33" strokeWidth="1.4" strokeOpacity={0.35 + i * 0.12} />
          ))}
          {t.flat ? (
            <>
              <line x1={t.flat.x0} y1={t.flat.y} x2={t.flat.x1} y2={t.flat.y} stroke="#E8590C" strokeWidth="1.6" strokeDasharray="5 4" />
              {Array.from({ length: Math.floor((t.flat.x1 - t.flat.x0) / 26) + 1 }, (_, k) => (
                <circle key={k} cx={t.flat!.x0 + k * 26} cy={t.flat!.y} r="3.6" fill="#E8590C" />
              ))}
            </>
          ) : null}
        </g>
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Enedis: meter chart on graph paper, gaps hatched                   */
/* ------------------------------------------------------------------ */

const GESTE_INK = "#14130B"

/** geste's own palette (logo, December 2026): near-black ground, cream, one lime point. */

const ENEDIS_GAPS: [number, number][] = [
  [250, 300],
  [520, 610],
]
const ENEDIS_SEGMENTS = (() => {
  const rand = rng(7)
  const segs: [number, number][][] = [[]]
  for (let x = 0; x <= W; x += 800 / 240) {
    const inGap = ENEDIS_GAPS.some(([a, b]) => x > a && x < b)
    if (inGap) {
      if (segs[segs.length - 1].length) segs.push([])
      continue
    }
    const h = ((x % 160) / 160) * 24 // hour of day
    const load =
      0.25 +
      0.55 * Math.exp(-((h - 8) ** 2) / 3) +
      0.85 * Math.exp(-((h - 19.5) ** 2) / 4) +
      0.08 * rand()
    segs[segs.length - 1].push([x, 268 - load * 120])
  }
  return segs.filter((s) => s.length > 1).map(pathOf)
})()

function EnedisMotif() {
  return (
    <>
      <defs>
        <pattern id="enedis-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#1D4ED8" strokeWidth="2" strokeOpacity="0.35" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="#FBFAF2" />
      <g stroke="#93C5FD" strokeWidth="0.6" strokeOpacity="0.5">
        {Array.from({ length: 81 }, (_, i) => (
          <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2={H} />
        ))}
        {Array.from({ length: 31 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 10} x2={W} y2={i * 10} />
        ))}
      </g>
      <g stroke="#60A5FA" strokeWidth="1" strokeOpacity="0.6">
        {Array.from({ length: 17 }, (_, i) => (
          <line key={`V${i}`} x1={i * 50} y1="0" x2={i * 50} y2={H} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`H${i}`} x1="0" y1={i * 50} x2={W} y2={i * 50} />
        ))}
      </g>
      {ENEDIS_GAPS.map(([a, b]) => (
        <rect key={a} x={a} y="110" width={b - a} height="170" fill="url(#enedis-hatch)" stroke="#1D4ED8" strokeOpacity="0.5" strokeDasharray="4 3" />
      ))}
      {ENEDIS_SEGMENTS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#1D4ED8" strokeWidth="2.2" strokeLinejoin="round" />
      ))}
      <rect x="0" y={H - 6} width={W} height="6" fill="#FACC15" />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* maskON: confidential document, redaction bars, red stamp           */
/* ------------------------------------------------------------------ */

const MASK_ROWS = (() => {
  const rand = rng(42)
  const rows: { x: number; y: number; w: number; redacted: boolean }[] = []
  for (let y = 40; y < H - 20; y += 24) {
    let x = 40
    while (x < W - 60) {
      const w = 18 + rand() * 70
      rows.push({ x, y, w: Math.min(w, W - 40 - x), redacted: rand() < 0.16 })
      x += w + 9
    }
  }
  return rows
})()

function MaskonMotif() {
  return (
    <>
      <rect width={W} height={H} fill="#F2EDE3" />
      {MASK_ROWS.map((r, i) =>
        r.redacted ? (
          <rect key={i} x={r.x - 2} y={r.y - 7} width={r.w + 4} height="15" fill="#111111" />
        ) : (
          <rect key={i} x={r.x} y={r.y - 2} width={r.w} height="5" fill="#111111" fillOpacity="0.22" />
        ),
      )}
      <g transform="translate(600 196) rotate(-9)" fill="none">
        <rect x="-118" y="-36" width="236" height="72" stroke="#B91C1C" strokeWidth="4" fill="#F2EDE3" fillOpacity="0.85" />
        <rect x="-110" y="-28" width="220" height="56" stroke="#B91C1C" strokeWidth="1.5" />
        <text
          x="0"
          y="14"
          textAnchor="middle"
          fill="#B91C1C"
          fontFamily="'Courier Prime', 'Courier New', monospace"
          fontWeight="700"
          fontSize="40"
          letterSpacing="6"
        >
          MASKED
        </text>
      </g>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* High-order acoustics: wavefronts of a moving source (Doppler)      */
/* ------------------------------------------------------------------ */

const WAVE_RINGS = Array.from({ length: 16 }, (_, k) => {
  const age = k + 1
  return { cx: 610 - 15 * age, r: 31 * age, o: Math.max(0.18, 1 - age * 0.05) }
})

function AcousticsMotif() {
  return (
    <>
      <defs>
        <linearGradient id="acoustics-doppler" x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E879F9" />
          <stop offset="0.55" stopColor="#A78BFA" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#0B1426" />
      {WAVE_RINGS.map((w, i) => (
        <circle key={i} cx={w.cx} cy="170" r={w.r} fill="none" stroke="url(#acoustics-doppler)" strokeWidth="1.4" strokeOpacity={w.o} />
      ))}
      <circle cx="610" cy="170" r="4.5" fill="#FFFFFF" />
      <line x1="622" y1="170" x2="680" y2="170" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.8" />
      <path d="M680 165 L690 170 L680 175 Z" fill="#FFFFFF" fillOpacity="0.8" />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* BotBot: monitoring wall, one tile per session                      */
/* ------------------------------------------------------------------ */

const BOT_TILES = (() => {
  const rand = rng(11)
  const tiles: { x: number; y: number; c: string; o: number }[] = []
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 36; col++) {
      const p = rand()
      const [c, o] =
        p < 0.13 ? ["#1C2620", 1] : p < 0.85 ? ["#22C55E", 0.55 + rand() * 0.4] : p < 0.95 ? ["#F59E0B", 0.9] : ["#EF4444", 0.95]
      tiles.push({ x: 6 + col * 22, y: 6 + row * 22.5, c, o })
    }
  }
  return tiles
})()

function BotbotMotif() {
  return (
    <>
      <rect width={W} height={H} fill="#0A0F0D" />
      {BOT_TILES.map((t, i) => (
        <rect key={i} x={t.x} y={t.y} width="16" height="16" rx="2" fill={t.c} fillOpacity={t.o} />
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* agentic-wave: blueprint of the workflow, thin white lines          */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Experiences                                                         */
/* ------------------------------------------------------------------ */

/* Cirkles: brand blue, the interlaced ellipses in a corner, a decision trace */
const MOSAIC_PANES = (() => {
  const rand = rng(41)
  const panes: { x: number; y: number; w: number; h: number; label: string; state?: "pass" | "run" }[] = [
    { x: 380, y: 14, w: 160, h: 272, label: "planner" },
  ]
  const states: ("pass" | "run" | undefined)[] = ["pass", "run", undefined, "pass", "run", undefined]
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const i = row * 2 + col
      panes.push({ x: 548 + col * 125, y: 14 + row * 93, w: 117, h: 85, label: `coder ${i + 1}`, state: states[i] })
    }
  }
  return panes.map((p) => ({
    ...p,
    lines: Array.from({ length: Math.floor((p.h - 26) / 9) }, () => ({
      indent: Math.floor(rand() * 3) * 8,
      len: 0.25 + rand() * 0.6,
    })),
  }))
})()

/** A tmux mosaic: one planner pane and the coder panes, each with its gate light. */
function MosaicMotif() {
  return (
    <>
      <rect width={W} height={H} fill="#1F4E89" />
      {MOSAIC_PANES.map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="#163B6A" stroke="#FFFFFF" strokeOpacity="0.25" />
          <text x={p.x + 8} y={p.y + 14} fill="#FFFFFF" fillOpacity="0.75" fontSize="10" fontFamily="'JetBrains Mono Variable', ui-monospace, monospace">
            {p.label}
          </text>
          {p.lines.map((l, j) => (
            <rect
              key={j}
              x={p.x + 8 + l.indent}
              y={p.y + 24 + j * 9}
              width={Math.max(10, (p.w - 24 - l.indent) * l.len)}
              height="3"
              fill="#FFFFFF"
              fillOpacity={p.label === "planner" ? 0.35 : 0.22}
            />
          ))}
          {p.state ? (
            <rect
              x={p.x + p.w - 14}
              y={p.y + 7}
              width="7"
              height="7"
              fill={p.state === "pass" ? "#7EE2A8" : "#F5C451"}
            />
          ) : null}
        </g>
      ))}
    </>
  )
}


const CIRKLES_BLUE = "#0058FB"

/** cirkles.ai palette: the site's blue, white interlaced ellipses, a decision trace. */


/* geste.dev: warm paper, a faint dot field, ink joint tracks, lime squares where the signal dies */
const GESTE_PAPER = "#F4F0E8"
function GestePaperMotif() {
  return (
    <>
      <rect width={W} height={H} fill={GESTE_PAPER} />
      <g fill={GESTE_INK} fillOpacity="0.12">
        {Array.from({ length: 36 * 14 }, (_, k) => (
          <circle key={k} cx={(k % 36) * 23 + 6} cy={Math.floor(k / 36) * 23 + 6} r="1.1" />
        ))}
      </g>
      {GESTE_TRACKS.map((t, i) => (
        <g key={i}>
          {t.live.map((d, j) => (
            <path key={j} d={d} fill="none" stroke={GESTE_INK} strokeWidth="1.5" strokeOpacity={0.3 + i * 0.1} />
          ))}
          {t.flat ? (
            <>
              <line x1={t.flat.x0} y1={t.flat.y} x2={t.flat.x1} y2={t.flat.y} stroke={GESTE_INK} strokeWidth="1.2" strokeDasharray="4 4" />
              {Array.from({ length: Math.floor((t.flat.x1 - t.flat.x0) / 26) + 1 }, (_, k) => (
                <rect key={k} x={t.flat!.x0 + k * 26 - 4} y={t.flat!.y - 4} width="8" height="8" fill="#C7EF30" stroke={GESTE_INK} strokeWidth="1.2" />
              ))}
            </>
          ) : null}
        </g>
      ))}
    </>
  )
}

/* cirkles.ai: near-white, a dotted globe rising from the bottom, the interlaced ellipses in blue */
const CIRKLES_GLOBE = (() => {
  const dots: { x: number; y: number; o: number }[] = []
  for (let ring = 0; ring < 8; ring++) {
    const r = 110 + ring * 30
    const n = 34 + ring * 8
    for (let k = 0; k <= n; k++) {
      const a = Math.PI + (Math.PI * k) / n
      dots.push({ x: 560 + r * Math.cos(a), y: 330 + r * Math.sin(a) * 0.9, o: 0.2 + ring * 0.06 })
    }
  }
  return dots
})()
function CirklesGlobeMotif() {
  return (
    <>
      <rect width={W} height={H} fill="#F5F5F7" />
      <radialGradient id="cirkles-tile-glow" cx="70%" cy="100%" r="70%">
        <stop offset="0%" stopColor={CIRKLES_BLUE} stopOpacity="0.16" />
        <stop offset="100%" stopColor={CIRKLES_BLUE} stopOpacity="0" />
      </radialGradient>
      <rect width={W} height={H} fill="url(#cirkles-tile-glow)" />
      {CIRKLES_GLOBE.map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="1.8" fill="#5B7FD6" fillOpacity={d.o} />
      ))}
      <g fill="none" stroke={CIRKLES_BLUE} strokeWidth="9">
        <ellipse cx="640" cy="120" rx="62" ry="34" transform="rotate(35 640 120)" />
        <ellipse cx="640" cy="120" rx="62" ry="34" transform="rotate(-35 640 120)" strokeOpacity="0.45" />
      </g>
    </>
  )
}

/* CM-CIC: navy, market impact with its credible band */
const CMCIC_POINTS = Array.from({ length: 41 }, (_, i) => {
  const x = 300 + i * 12.5
  const t = i / 40
  const y = 262 - 150 * Math.sqrt(t)
  const band = 10 + 34 * t
  return { x, y, band }
})

function CmCicMotif() {
  const upper = CMCIC_POINTS.map((p) => [p.x, p.y - p.band] as [number, number])
  const lower = CMCIC_POINTS.map((p) => [p.x, p.y + p.band] as [number, number]).reverse()
  return (
    <>
      <rect width={W} height={H} fill="#1E2C70" />
      <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="300" y1={70 + i * 25} x2="800" y2={70 + i * 25} />
        ))}
      </g>
      <path d={`${pathOf(upper)} ${pathOf(lower).replace("M", "L")} Z`} fill="#476BAC" fillOpacity="0.55" />
      <path d={pathOf(CMCIC_POINTS.map((p) => [p.x, p.y]))} fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
      <path d={pathOf(CMCIC_POINTS.map((p) => [p.x, 262 - 58 * (p.x - 300) / 500]))} fill="none" stroke="#9DB4E0" strokeWidth="1.6" strokeDasharray="6 5" />
      <circle cx="800" cy={262 - 150} r="5" fill="#D4041C" />
    </>
  )
}

/* ODDO BHF: fir green and cream, fill to P&L to TCA and back */
function OddoMotif() {
  const box = (x: number, label: string) => (
    <g key={label}>
      <rect x={x} y="110" width="104" height="52" fill="none" stroke="#F7F4F2" strokeOpacity="0.85" strokeWidth="1.4" />
      <text x={x + 52} y="143" textAnchor="middle" fill="#F7F4F2" fontSize="19" fontFamily="'Space Grotesk Variable', sans-serif" fontWeight="600">
        {label}
      </text>
    </g>
  )
  return (
    <>
      <defs>
        <marker id="oddo-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1 1 L9 5 L1 9 Z" fill="#B9D3B9" />
        </marker>
      </defs>
      <rect width={W} height={H} fill="#003D39" />
      {box(400, "Fill")}
      {box(536, "P&L")}
      {box(672, "TCA")}
      <g stroke="#B9D3B9" strokeWidth="1.4" markerEnd="url(#oddo-arrow)">
        <line x1="506" y1="136" x2="532" y2="136" />
        <line x1="642" y1="136" x2="668" y2="136" />
      </g>
      <path d="M724 164 L724 200 L452 200 L452 168" fill="none" stroke="#B9D3B9" strokeWidth="1.4" strokeDasharray="5 4" markerEnd="url(#oddo-arrow)" />
      <circle cx="400" cy="110" r="5" fill="#CF2014" />
    </>
  )
}

/* ------------------------------------------------------------------ */

type Art = { theme: ProjectTheme; Motif: () => ReactNode }

const GROTESK = "'Space Grotesk Variable', 'Geist Variable', sans-serif"

export const projectArt: Record<string, Art> = {
  geste: {
    Motif: GesteMotif,
    theme: {
      bg: "#F3F5F6",
      title: "#C2410C",
      font: GROTESK,
      titleStyle: { fontWeight: 700, letterSpacing: "-0.03em" },
      labelBg: "#2B2F33",
      labelInk: "#F3F5F6",
      label: "joint trajectories · dead signal ●",
      scrim: "linear-gradient(100deg, #F3F5F6 30%, rgba(243,245,246,0.6) 55%, rgba(243,245,246,0) 75%)",
      accent: "#C2410C",
    },
  },
  "enedis-data-challenge": {
    Motif: EnedisMotif,
    theme: {
      bg: "#FBFAF2",
      title: "#1D4ED8",
      font: "'Barlow Condensed', 'Geist Variable', sans-serif",
      titleStyle: { fontWeight: 600, letterSpacing: "0.005em" },
      labelBg: "#FACC15",
      labelInk: "#1A1A1A",
      label: "load curve, gaps hatched",
      scrim: "linear-gradient(100deg, #FBFAF2 35%, rgba(251,250,242,0.75) 55%, rgba(251,250,242,0) 75%)",
      accent: "#1D4ED8",
    },
  },
  maskon: {
    Motif: MaskonMotif,
    theme: {
      bg: "#F2EDE3",
      title: "#111111",
      font: "'Courier Prime', 'Courier New', monospace",
      titleStyle: { fontWeight: 700, letterSpacing: "0.02em" },
      labelBg: "#111111",
      labelInk: "#F2EDE3",
      cursor: "#B91C1C",
      label: "redacted · checksum-validated",
      scrim: "linear-gradient(100deg, #F2EDE3 36%, rgba(242,237,227,0) 44%)",
      accent: "#B91C1C",
    },
  },
  "high-order-acoustics": {
    Motif: AcousticsMotif,
    theme: {
      bg: "#0B1426",
      title: "#FFFFFF",
      font: "'Source Serif 4 Variable', Georgia, serif",
      titleStyle: { fontStyle: "italic", fontWeight: 500, letterSpacing: "-0.01em" },
      labelBg: "#1B2740",
      labelInk: "#FFFFFF",
      cursor: "#67E8F9",
      label: "moving source · Doppler",
      scrim: "linear-gradient(100deg, #0B1426 30%, rgba(11,20,38,0.7) 50%, rgba(11,20,38,0) 70%)",
      accent: "#7C3AED",
    },
  },
  botbot: {
    Motif: BotbotMotif,
    theme: {
      bg: "#0A0F0D",
      title: "#4ADE80",
      font: "'JetBrains Mono Variable', ui-monospace, monospace",
      titleStyle: { fontWeight: 700, textShadow: "0 0 12px rgba(74,222,128,0.35)" },
      labelBg: "#0A0F0D",
      labelInk: "#4ADE80",
      label: "ok / retry / failed",
      scrim: "linear-gradient(100deg, #0A0F0D 30%, rgba(10,15,13,0.8) 50%, rgba(10,15,13,0) 72%)",
      accent: "#15803D",
    },
  },
  "agentic-wave": {
    Motif: MosaicMotif,
    theme: {
      bg: "#1F4E89",
      title: "#FFFFFF",
      font: "'JetBrains Mono Variable', ui-monospace, monospace",
      titleStyle: { fontWeight: 500, letterSpacing: "-0.01em" },
      labelBg: "#0F2C52",
      labelInk: "#FFFFFF",
      cursor: "#F5C451",
      label: "agentic-wave, my own harness",
      fit: "meet",
      scrim: "linear-gradient(100deg, #1F4E89 30%, rgba(31,78,137,0.55) 52%, rgba(31,78,137,0) 70%)",
      accent: "#1F4E89",
    },
  },

  "exp:geste": {
    Motif: GestePaperMotif,
    theme: {
      bg: GESTE_PAPER,
      title: GESTE_INK,
      font: "'Instrument Sans Variable', 'Geist Variable', sans-serif",
      titleStyle: { fontWeight: 650, letterSpacing: "-0.035em" },
      titleMark: "#C7EF30",
      labelBg: GESTE_INK,
      labelInk: "#FBFAF5",
      label: "independent checks of robot training data",
      scrim: "linear-gradient(100deg, #F4F0E8 30%, rgba(244,240,232,0.7) 55%, rgba(244,240,232,0) 75%)",
      accent: GESTE_INK,
    },
  },
  "exp:cirkles": {
    Motif: CirklesGlobeMotif,
    theme: {
      bg: "#F5F5F7",
      title: "#000000",
      font: "'Clash Display', 'Inter Tight Variable', sans-serif",
      titleStyle: { fontWeight: 600, letterSpacing: "-0.03em" },
      cursor: CIRKLES_BLUE,
      labelBg: CIRKLES_BLUE,
      labelInk: "#FFFFFF",
      label: "ML against financing fraud",
      scrim: "linear-gradient(100deg, #F5F5F7 28%, rgba(245,245,247,0.6) 50%, rgba(245,245,247,0) 68%)",
      accent: CIRKLES_BLUE,
    },
  },
  "exp:cm-cic": {
    Motif: CmCicMotif,
    theme: {
      bg: "#1E2C70",
      title: "#FFFFFF",
      font: GROTESK,
      titleStyle: { fontWeight: 600, letterSpacing: "-0.02em" },
      labelBg: "#16215A",
      labelInk: "#FFFFFF",
      cursor: "#FF4D5E",
      label: "market impact, with its credible band",
      scrim: "linear-gradient(100deg, #1E2C70 30%, rgba(30,44,112,0.6) 48%, rgba(30,44,112,0) 64%)",
      accent: "#25378D",
    },
  },
  "exp:oddo-bhf": {
    Motif: OddoMotif,
    theme: {
      bg: "#003D39",
      title: "#F7F4F2",
      font: GROTESK,
      titleStyle: { fontWeight: 600, letterSpacing: "-0.02em" },
      labelBg: "#002B28",
      labelInk: "#B9D3B9",
      label: "fill to P&L and TCA, the same day",
      scrim: "linear-gradient(100deg, #003D39 30%, rgba(0,61,57,0.6) 46%, rgba(0,61,57,0) 60%)",
      accent: "#003D39",
    },
  },
}

export function getProjectTheme(slug: string): ProjectTheme | undefined {
  return projectArt[slug]?.theme
}

/**
 * The visual band at the top of a project card and of its poster page.
 * The title sits inside it, in the project's accent face; the motif is decorative.
 */
/** The recurring element of the site: a terminal cursor. Blinks on hover of its card. */
function Cursor({ color, square }: { color: string; square?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "ml-[0.08em] inline-block align-baseline motion-safe:group-hover:animate-[cursor-blink_1.1s_steps(1)_infinite]",
        square ? "size-[0.2em]" : "h-[0.14em] w-[0.5em]",
      )}
      style={{ backgroundColor: color }}
    />
  )
}

export function ProjectBanner({
  slug,
  title,
  as: Heading = "h3",
  size = "card",
  className,
}: {
  slug: string
  title: string
  as?: "h1" | "h2" | "h3" | "p"
  size?: "card" | "poster" | "tile"
  className?: string
}) {
  const art = projectArt[slug]
  if (!art) return null
  const { theme, Motif } = art
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        size === "poster" ? "h-56 md:h-72" : size === "tile" ? "h-full" : "h-44",
        className,
      )}
      style={{ backgroundColor: theme.bg }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio={theme.fit === "meet" ? "xMaxYMid meet" : "xMaxYMid slice"}
        className="absolute inset-0 -z-10 h-full w-full"
        aria-hidden
        focusable="false"
      >
        <Motif />
      </svg>
      <div className="absolute inset-0 -z-10" style={{ background: theme.scrim }} aria-hidden />
      <div data-banner-text className={cn("flex h-full flex-col justify-between gap-3", size === "tile" ? "p-3" : "p-4 md:p-6")}>
        <Heading
          className={cn(
            "max-w-[16ch] text-balance leading-[1.05]",
            size === "poster" ? "text-4xl md:text-6xl" : size === "tile" ? "text-lg" : "text-3xl",
          )}
          style={{ color: theme.title, fontFamily: theme.font, ...theme.titleStyle }}
        >
          {title}
          {theme.titleMark ? (
            <Cursor color={theme.titleMark} square />
          ) : (
            <Cursor color={theme.cursor ?? theme.title} />
          )}
        </Heading>
        {size === "tile" ? null : (
        <p className="max-w-full self-end">
          <span
            className="inline-block max-w-full truncate px-2 py-1 align-bottom font-mono text-xs leading-none whitespace-nowrap"
            style={{ backgroundColor: theme.labelBg, color: theme.labelInk }}
          >
            <span className="opacity-70">{"> "}</span>
            {theme.label}
          </span>
        </p>
        )}
      </div>
    </div>
  )
}
