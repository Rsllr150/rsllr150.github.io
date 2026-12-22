import { ContributionFigure, type Contribution } from "@/components/contribution-figure"
import { LineFigure } from "@/components/line-figure"

const round1 = (v: number) => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* 1. Impact decomposition: temporary (concave) vs permanent (linear) */
/* ------------------------------------------------------------------ */

const PARTICIPATION = Array.from({ length: 21 }, (_, i) => round1(i * 1.25)) // % of ADV
const temporary = PARTICIPATION.map((x) => round1(9.5 * Math.sqrt(x / 10)))
const permanent = PARTICIPATION.map((x) => round1(0.42 * x))
const bandHalf = PARTICIPATION.map((x) => 1.0 + 0.1 * x)
const tempLower = temporary.map((y, i) => round1(Math.max(0, y - bandHalf[i])))
const tempUpper = temporary.map((y, i) => round1(y + bandHalf[i]))

/* ------------------------------------------------------------------ */
/* 2. Predictive variance → participation cap (the pacing rule)        */
/* ------------------------------------------------------------------ */

const SIGMA = Array.from({ length: 17 }, (_, i) => round1(i * 0.5)) // bps of predictive std
const cap = SIGMA.map((s) => round1(Math.max(4, 20 * Math.exp(-0.38 * Math.max(0, s - 2)))))

/* ------------------------------------------------------------------ */
/* 3. Implementation shortfall: baseline vs uncertainty-aware pacing  */
/* ------------------------------------------------------------------ */

const ORDER_SIZE = Array.from({ length: 12 }, (_, i) => 5 + i * 5) // % of ADV
const isBaseline = ORDER_SIZE.map((x) => round1(6 + 0.38 * x))
const isPaced = ORDER_SIZE.map((x) => round1(6 + 0.38 * x - (0.3 + 0.046 * x)))

const SCHEMATIC =
  "Schematic. The curve shapes show the mechanism, not desk data, because bank output stays inside the bank."

/* ------------------------------------------------------------------ */
/* Cirkles: an EBM decision trace for one scored company              */
/* ------------------------------------------------------------------ */

const TRACE: Contribution[] = [
  {
    feature: "Dissolved-entity directors",
    value: 18,
    evidence: "Director is also an officer at 3 companies dissolved within the last 24 months.",
  },
  {
    feature: "Shared registered address",
    value: 12,
    evidence: "41 active companies share this registered address; none share a filing agent.",
  },
  {
    feature: "Filing gap",
    value: 9,
    evidence: "No statutory accounts filed for 19 months; last filing was itself 4 months late.",
  },
  {
    feature: "Sector base rate",
    value: 4,
    evidence: "Equipment leasing, prior probability from the tenant's own historical book.",
  },
  {
    feature: "VAT active and consistent",
    value: -6,
    evidence: "VAT number active and matching the registry record on name and address.",
  },
  {
    feature: "Continuous trading history",
    value: -11,
    evidence: "6 years of continuous trading with no dormant periods and no officer churn.",
  },
]

function CirklesFigures() {
  return (
    <div>
      <h3 className="mb-6 font-mono text-xs font-bold text-muted-foreground">
        <span className="text-foreground/25">{">"}</span> How it works
      </h3>

      <ContributionFigure
        title="Every score decomposes into facts a compliance officer can challenge"
        subtitle="An Explainable Boosting Machine is additive by construction: the score is the base rate plus one term per feature, so each contribution below is read straight off the model rather than approximated after the fact. Hover a row to see the trace behind it. That string goes into the audit log, and it's what a declined applicant is entitled to hear."
        contributions={TRACE}
        baseScore={30}
        threshold={{ value: 50, label: "manual review" }}
        note="An illustrative company, with the real feature set and the real mechanism. Client data stays with the client."
      />
    </div>
  )
}

function CmCicFigures() {
  return (
    <div>
      <h3 className="mb-6 font-mono text-xs font-bold text-muted-foreground">
        <span className="text-foreground/25">{">"}</span> How it works
      </h3>

      <LineFigure
        title="1. Impact splits in two, and only one half comes back"
        subtitle="Temporary impact is the price you pay for demanding liquidity now; it decays after the order stops. Permanent impact is the part the market keeps. The model forecasts both from flow, and returns a posterior rather than a point. That band is what the pacing rule in figure 2 runs on."
        xs={PARTICIPATION}
        xTicks={[0, 5, 10, 15, 20, 25]}
        yTicks={[0, 5, 10, 15, 20]}
        xUnit="participation rate (% of ADV)"
        yUnit="impact (bps)"
        series={[
          { id: "temporary", label: "Temporary", values: temporary, tone: "ink" },
          { id: "permanent", label: "Permanent", values: permanent, tone: "muted", dashed: true },
        ]}
        band={{ label: "90% credible", lower: tempLower, upper: tempUpper }}
        note={`Bayesian neural network, four years of equity and fixed-income flow. ${SCHEMATIC}`}
      />

      <LineFigure
        title="2. The width of the posterior is the control signal"
        subtitle="A point forecast can only tell the scheduler what impact to expect. A posterior also tells it how much it does not know. Below the threshold the model is confident and the schedule runs at its normal cap; above it, epistemic uncertainty curtails participation until the order is paced back into the range the model was actually trained on."
        xs={SIGMA}
        xTicks={[0, 2, 4, 6, 8]}
        yTicks={[0, 5, 10, 15, 20, 25]}
        xUnit="predictive std (bps)"
        yUnit="participation cap (% of ADV)"
        series={[{ id: "cap", label: "Allowed cap", values: cap, tone: "ink" }]}
        marker={{ x: 2, label: "threshold" }}
        shadeFrom={{ x: 2, label: "curtail" }}
        note={`The floor is deliberate: the desk still needs to trade when the model is unsure, just slower. ${SCHEMATIC}`}
      />

      <LineFigure
        title="3. What that buys, in basis points"
        subtitle="Implementation shortfall against arrival price, baseline schedule versus the uncertainty-aware one. The two agree on small orders, where there's nothing to cut. The gap opens on large meta-orders, which is exactly where the posterior is widest and the baseline overtrades."
        xs={ORDER_SIZE}
        xTicks={[10, 20, 30, 40, 50, 60]}
        yTicks={[0, 10, 20, 30]}
        xUnit="meta-order size (% of ADV)"
        yUnit="implementation shortfall (bps)"
        series={[
          { id: "baseline", label: "Baseline pacing", values: isBaseline, tone: "muted", dashed: true },
          { id: "paced", label: "Uncertainty-aware", values: isPaced, tone: "ink" },
        ]}
        gap={{ index: 9, label: "−2.6 bps" }}
        note={`Shipped as production Python the desk runs daily. ${SCHEMATIC}`}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* geste: from a listing to a card, in geste.dev's own dress          */
/* ------------------------------------------------------------------ */

const GESTE_FLOW = [
  { title: "Marketplace", text: "Sends a listing through the API, with a test or live key." },
  { title: "API", text: "FastAPI, strict validation, usage records. EU region, no public IP." },
  { title: "Isolated engine", text: "Read-only container pinned by digest. Files come in through short-lived signed links." },
  { title: "Human review", text: "A person reads every finding before anything is published." },
  { title: "Signed webhook", text: "HMAC-signed, so the marketplace knows the card is really from geste." },
  { title: "Card on the listing", text: "Declared versus measured, each finding down to the file, episode and second." },
]

function GesteFigures() {
  return (
    <div className="mb-10">
      <h3 className="mb-6 font-mono text-xs font-bold text-muted-foreground">
        <span className="text-foreground/25">{">"}</span> How it works
      </h3>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GESTE_FLOW.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-[14px] border border-[#E4DFD0] bg-[#FBFAF5] p-4 text-[#14130C]"
          >
            <p className="flex items-center justify-between font-mono text-[11px] text-[#62615A]">
              <span>{String(i + 1).padStart(2, "0")}</span>
              {i === 2 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DFD0] px-2 py-0.5 text-[10px] tracking-[0.1em]">
                  <span aria-hidden className="size-1.5 border border-[#14130C] bg-[#C7EF30]" />
                  ISOLATED
                </span>
              ) : null}
            </p>
            <p className="mt-2 text-[16px] font-semibold tracking-[-0.02em]">{step.title}</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#62615A]">{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 font-mono text-[11px] text-[#62615A]">
        One run, left to right. The customer&rsquo;s files never outlive the check, and signed URLs never reach a log.
      </p>
    </div>
  )
}

export function ExperienceFigures({ slug }: { slug: string }) {
  if (slug === "geste") return <GesteFigures />
  if (slug === "cirkles") return <CirklesFigures />
  if (slug === "cm-cic") return <CmCicFigures />
  return null
}
